import { useEffect, useRef, useState } from 'react';
import { FaGithub } from 'react-icons/fa6';
import { github, palette } from '../data.js';

const shade = (color) => Math.max(0, palette.indexOf(color));

export default function Projects({ projects }) {
  // The eight most used technologies become the filter buttons.
  const counts = new Map();
  projects.forEach((p) => p.tech.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  const filters = ['All', ...[...counts].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t)];

  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (open) dialog.current.showModal();
  }, [open]);

  return (
    <section id="work">
      <h2>Projects</h2>
      <p>Pick a technology to filter, or open a container for details.</p>
      <div className="row">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <p />
      <div className="grid">
        {projects.map((p) => (
          <button
            key={p.repo}
            type="button"
            className={filter === 'All' || p.tech.includes(filter) ? 'card' : 'card dim'}
            data-c={shade(p.color)}
            onClick={() => setOpen(p)}
          >
            <b>{p.name}</b>
            <code>{p.tech.join(', ')}</code>
            Open details
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Project details"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {open && (
          <div key={open.repo} style={{ '--c': open.color }}>
            <h3>{open.name}</h3>
            <p>{open.about}</p>
            <p><code>{open.tech.join(', ')}</code></p>
            <div className="row">
              <a className="btn" href={`${github}/${open.repo}`} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> View the code
              </a>
              <button type="button" onClick={() => dialog.current.close()}>Close</button>
            </div>
            <i className="door" style={{ left: 0, '--x': '-100%' }} />
            <i className="door" style={{ right: 0, '--x': '100%' }} />
          </div>
        )}
      </dialog>
    </section>
  );
}
