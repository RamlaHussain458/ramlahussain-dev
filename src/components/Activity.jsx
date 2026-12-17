import { useEffect, useRef } from 'react';
import { github } from '../data.js';

export default function Activity({ total, when, days }) {
  const scroller = useRef(null);
  useEffect(() => { scroller.current.scrollLeft = 9999; }, [days]);

  return (
    <section id="activity">
      <h2>GitHub activity</h2>
      <div className="soft">
        <p className="count"><b>{total} contributions</b> {when}</p>
        <div className="scroll" ref={scroller} tabIndex={0}>
          <div className="graph" role="img" aria-label={`${total} GitHub contributions in the last year`}>
            {days.map((d, i) => (
              <i key={i} className={`l${d.level}`} style={i === 0 && d.weekday ? { gridRowStart: d.weekday + 1 } : undefined} />
            ))}
          </div>
        </div>
        <div className="foot">
          <div className="legend" aria-hidden="true">
            <span>Less</span>{[0, 1, 2, 3, 4].map((l) => <i key={l} className={`l${l}`} />)}<span>More</span>
          </div>
          <a className="btn" href={github} target="_blank" rel="noopener noreferrer" aria-label="See full profile on GitHub">See full profile</a>
        </div>
      </div>
    </section>
  );
}
