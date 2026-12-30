// The preview panel for one ride: the cabin, who is coming and a Play button.
import { useLayoutEffect, useRef } from 'react';
import { Avatar, Button, Tag } from '@plop-ui/react';
import Cabin from './Cabin.jsx';

export default function LevelDetails({ level, number, finished, locked, onPlay }) {
  const panel = useRef(null);

  // Beside the list, shrink the whole panel until it fits the screen, so it never needs scrolling
  useLayoutEffect(() => {
    const fit = () => {
      const el = panel.current;
      el.style.zoom = 1;
      if (window.matchMedia('(min-width: 760px)').matches) {
        el.style.zoom = Math.min(1, (window.innerHeight - 32) / el.offsetHeight);
      }
    };
    fit();
    document.fonts.ready.then(() => panel.current && fit());
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [level]);

  return (
    <div className="details" ref={panel}>
      <h2>{number}. {level.title}</h2>
      <p className="facts">
        <Tag tone="periwinkle">{level.level}</Tag>
        <Tag tone="mustard">{Math.floor(level.seconds / 60)}:{String(level.seconds % 60).padStart(2, '0')} to seat</Tag>
        {finished && <Tag tone="mint">✓ Finished</Tag>}
      </p>

      {/* inert: the preview cabin is only for looking */}
      <div className="preview" inert>
        <Cabin level={level} seating={{}} positions={{}} orders={{}} given={{}} />
      </div>

      <h3>{level.names.length} passengers</h3>
      <ul className="riders">
        {level.names.map((name) => (
          <li key={name}>
            <Avatar name={name} size="md" />
            <span>{name}</span>
          </li>
        ))}
      </ul>

      <Button disabled={locked} onClick={onPlay}>{locked ? 'Locked' : finished ? 'Play again' : 'Play'}</Button>
      {locked && <p>Finish level {number - 1} to unlock this ride.</p>}
    </div>
  );
}
