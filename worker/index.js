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
};

const json = (body, status, extra) =>
  Response.json(body, { status, headers: { ...SECURITY_HEADERS, ...extra } });

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/github') return env.ASSETS.fetch(request);

    if (request.method !== 'GET') {
      return json({ error: 'Method not allowed' }, 405, { Allow: 'GET' });
    }

    const cacheKey = new Request(`${url.origin}/api/github`);
    const cached = await caches.default.match(cacheKey);
    if (cached) return cached;

    try {
      const response = json(await loadGitHub(env.GITHUB_TOKEN), 200, { 'Cache-Control': 'public, max-age=3600' });
      ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      return response;
    } catch (error) {
      console.error(error.message);
      // Failures are cached briefly so repeated visits cannot hammer GitHub.
      const response = json({ error: 'GitHub data is unavailable' }, 502, { 'Cache-Control': 'public, max-age=60' });
      ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      return response;
    }
  },
};
