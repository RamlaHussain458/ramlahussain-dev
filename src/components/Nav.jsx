import { useEffect, useState } from 'react';

const items = [
  ['do', 'What I do'], ['work', 'Projects'], ['skills', 'Skills'], ['activity', 'Activity'],
  ['writing', 'Writing'], ['education', 'Education'], ['contact', 'Contact'],
];

function savedTheme() {
  try { return localStorage.getItem('theme'); } catch { return null; }
}

export default function Nav() {
  const [theme, setTheme] = useState(savedTheme);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!theme) return;
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage blocked */ }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55%' },
    );
    document.querySelectorAll('section').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const dark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    setTheme(dark ? 'light' : 'dark');
  };

  return (
    <nav aria-label="Main" className={open ? 'open' : undefined}>
      <a className="logo" href="#home">Ramla Hussain</a>
      {items.map(([id, label]) => (
        <a key={id} href={`#${id}`} className={active === id ? 'on' : undefined} onClick={() => setOpen(false)}>{label}</a>
      ))}
      <button type="button" onClick={toggle} aria-label="Switch light or dark theme">◐</button>
      <button type="button" className="menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
        {open ? '✕' : '☰'}
      </button>
    </nav>
  );
}