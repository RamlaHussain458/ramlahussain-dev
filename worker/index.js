import { email, mediumUser } from '../src/data.js';

const USER = 'RamlaHussain458';
const LEVELS = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

const QUERY = `query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { weekday contributionLevel } }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
      nodes {
        name
        description
        repositoryTopics(first: 20) { nodes { topic { name } } }
        languages(first: 3, orderBy: { field: SIZE, direction: DESC }) { nodes { name } }
      }
    }
  }
}`;

async function loadGitHub(token) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'User-Agent': 'ramlahussain.dev' },
    body: JSON.stringify({ query: QUERY, variables: { login: USER } }),
  });
  const body = await res.json();
  if (!res.ok || body.errors || !body.data?.user) {
    throw new Error(`GitHub request failed (${res.status}) ${JSON.stringify(body.errors ?? body.message)}`);
  }
  const { contributionsCollection, repositories } = body.data.user;
  const calendar = contributionsCollection.contributionCalendar;

  return {
    activity: {
      total: calendar.totalContributions,
      days: calendar.weeks.flatMap((w) => w.contributionDays)
        .map((d) => ({ weekday: d.weekday, level: LEVELS[d.contributionLevel] })),
    },
    // Only repositories tagged with the "portfolio" topic are shown on the site.
    repos: repositories.nodes
      .map((r) => ({
        repo: r.name,
        about: r.description,
        topics: r.repositoryTopics.nodes.map((n) => n.topic.name),
        languages: r.languages.nodes.map((n) => n.name),
      }))
      .filter((r) => r.topics.includes('portfolio')),
  };
}

const SECURITY_HEADERS = {
  'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Robots-Tag': 'noindex',
};

// Public fallback for the graph when the token is missing or rejected.
async function loadPublicGraph() {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
  if (!res.ok) throw new Error(`Graph fallback failed (${res.status})`);
  const { total, contributions } = await res.json();
  return {
    activity: {
      total: total.lastYear,
      days: contributions.map((d) => ({ weekday: new Date(d.date).getUTCDay(), level: d.level })),
    },
    repos: [],
  };
}

async function loadMedium() {
  const res = await fetch(`https://medium.com/feed/@${mediumUser}`, { headers: { 'User-Agent': 'ramlahussain.dev' } });
  if (!res.ok) throw new Error(`Medium request failed (${res.status})`);
  const xml = await res.text();
  const pick = (s, tag) => (s.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`))?.[1] ?? '').replace(/<!\[CDATA\[|\]\]>/g, '').trim();
  const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, '&');
  return xml.split('<item>').slice(1, 7).map((item) => ({
    title: plain(pick(item, 'title')),
    link: pick(item, 'link').split('?')[0],
    date: new Date(pick(item, 'pubDate')).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    summary: plain((pick(item, 'content:encoded') || pick(item, 'description')).match(/<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '').slice(0, 140),
  }));
}

async function contact(request, env, url) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  if (request.headers.get('Origin') !== url.origin) return json({ error: 'Forbidden' }, 403);
  const { success } = await env.LIMITER.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'local' });
  if (!success) return json({ error: 'Too many messages' }, 429);

  const data = await request.json().catch(() => null);
  if (data?.website) return json({ ok: true }, 200); // spam bot
  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const oneLine = (v, max) => clean(v, max).replace(/[\r\n]+/g, ' ');
  const name = oneLine(data?.name, 100);
  const from = oneLine(data?.email, 200);
  const subject = oneLine(data?.subject, 150);
  const message = clean(data?.message, 4000);
  if (!name || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from)) return json({ error: 'Invalid input' }, 400);

  try {
    await env.EMAIL.send({
      to: email,
      from: 'contact@ramlahussain.dev',
      replyTo: from,
      subject: `Portfolio: ${subject}`,
      text: `From: ${name} <${from}>\n\n${message}`,
    });
    return json({ ok: true }, 200);
  } catch (error) {
    console.error(error.message);
    return json({ error: 'Message could not be sent' }, 502);
  }
}

const json = (body, status, extra) =>
  Response.json(body, { status, headers: { ...SECURITY_HEADERS, ...extra } });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') return contact(request, env, url);
    const isMedium = url.pathname === '/api/medium' && mediumUser;
    if (url.pathname !== '/api/github' && !isMedium) return env.ASSETS.fetch(request);

    if (request.method !== 'GET') {
      return json({ error: 'Method not allowed' }, 405, { Allow: 'GET' });
    }

    const cacheKey = new Request(`${url.origin}${url.pathname}`);
    const cached = await caches.default.match(cacheKey);
    if (cached) return cached;

    try {
      const response = json(isMedium ? await loadMedium() : await loadGitHub(env.GITHUB_TOKEN).catch((e) => {
        console.error(e.message);
        return loadPublicGraph();
      }), 200, { 'Cache-Control': 'public, max-age=600' });
      ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      return response;
    } catch (error) {
      console.error(error.message);
      // Failures are cached briefly so repeated visits cannot hammer GitHub.
      const response = json({ error: 'Data is unavailable' }, 502, { 'Cache-Control': 'public, max-age=60' });
      ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      return response;
    }
  },
};
