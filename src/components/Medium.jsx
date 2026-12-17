import { useEffect, useState } from 'react';
import { FaMedium } from 'react-icons/fa6';
import { mediumUser } from '../data.js';

// Shown if the live feed cannot be reached.
const saved = [{
  title: 'I Had No Idea Where to Start, So I Followed My Curiosity',
  link: 'https://medium.com/@hussainramla1/i-had-no-idea-where-to-start-so-i-followed-my-curiosity-1f6e186e4702',
  date: '17 Dec 2026',
  summary: 'From AWS theory to a deployed URL shortener',
}];

export default function Medium() {
  const [posts, setPosts] = useState(saved);
  useEffect(() => {
    if (!mediumUser) return;
    fetch('/api/medium').then((r) => (r.ok ? r.json() : [])).then((live) => live.length && setPosts(live)).catch(() => {});
  }, []);

  return posts.map((p) => (
    <article className="soft" key={p.link}>
      <code><FaMedium aria-hidden="true" /> Medium, {p.date}</code>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      <a href={p.link} target="_blank" rel="noopener noreferrer">Read the article</a>
    </article>
  ));
}
