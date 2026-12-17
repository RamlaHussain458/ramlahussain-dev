import { useEffect, useRef } from 'react';
import { github } from '../data.js';

export default function Activity({ total, when, days, live }) {
  const scroller = useRef(null);
  useEffect(() => { scroller.current.scrollLeft = 9999; }, [days]);

  return (
    <section id="activity">
      <h2>GitHub activity</h2>
      <div className="soft">
        <p><b>{total} contributions</b> {when}</p>
        <div className="scroll" ref={scroller} tabIndex={0}>
          <div className="graph" role="img" aria-label={`${total} GitHub contributions in the last year`}>
            {days.map((d, i) => (
              <i key={i} className={`l${d.level}`} style={i === 0 && d.weekday ? { gridRowStart: d.weekday + 1 } : undefined} />
            ))}
          </div>
        </div>
        <a href={github} target="_blank" rel="noopener noreferrer">View on GitHub</a>
        <p><small>{live ? 'Live from GitHub' : 'Showing a saved copy'}</small></p>
      </div>
    </section>
  );
}
