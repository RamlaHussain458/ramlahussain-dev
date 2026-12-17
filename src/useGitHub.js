import { useEffect, useState } from 'react';
import { projects as savedProjects } from './data.js';
import { total, period, levels } from './activity.js';

const colors = ['#5b2bb5', '#41308f', '#8a3a9e', '#6d45c4', '#33245e', '#70327d', '#4f46a8'];

// Topic names on GitHub are lowercase, so these restore the proper spelling.
const labels = {
  aws: 'AWS', mysql: 'MySQL', javascript: 'JavaScript', typescript: 'TypeScript', nodejs: 'Node.js',
  'jakarta-ee': 'Jakarta EE', github: 'GitHub', dynamodb: 'DynamoDB', junit: 'JUnit', jmeter: 'JMeter',
};
const label = (t) => labels[t] ?? t.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

function toProject(r, i) {
  const saved = savedProjects.find((p) => p.repo.toLowerCase() === r.repo.toLowerCase());
  const topics = r.topics.filter((t) => t !== 'portfolio').map(label);
  return {
    repo: r.repo,
    name: saved?.name ?? r.repo.replace(/[-_]+/g, ' '),
    color: saved?.color ?? colors[i % colors.length],
    about: r.about || saved?.about || '',
    tech: topics.length ? topics : saved?.tech ?? r.languages,
  };
}

// Shown while loading, and kept if GitHub cannot be reached.
const fallback = {
  projects: savedProjects,
  activity: { total, when: `in the year to ${period}`, days: [...levels].map((l) => ({ level: Number(l) })) },
};

export default function useGitHub() {
  const [data, setData] = useState(fallback);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/github', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then(({ activity, repos }) => setData({
        projects: repos.length ? repos.map(toProject) : savedProjects,
        activity: { ...activity, when: 'in the last year', live: true },
      }))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return data;
}
