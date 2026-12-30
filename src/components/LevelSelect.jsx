// All the rides on the left, with a preview of the selected one on the right.
import { useEffect, useRef, useState } from 'react';
import { Button, Skeleton, StampCard, Tag } from '@plop-ui/react';
import LevelDetails from './LevelDetails.jsx';

export default function LevelSelect({ levels, done, selected, onSelect, onPlay, onBack }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(t);
  }, []);

  const preview = useRef(null);
  const list = useRef(null);

  // Open the list with the selected ride already in view
  useEffect(() => {
    const row = list.current.querySelector('[aria-pressed="true"]')?.closest('li');
    if (row) list.current.scrollTop = row.offsetTop - row.offsetHeight * 2;
  }, [ready]);
  const choose = (i) => {
    onSelect(i);
    // On narrow screens the preview sits under the list, so bring it into view
    if (window.matchMedia('(max-width: 759px)').matches) {
      preview.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="levels">
      <div className="level-list">
      <Button size="sm" variant="plain" onClick={onBack}>← Main menu</Button>
      <h2>Levels</h2>
      <StampCard title="Rides completed" total={levels.length} filled={Math.min(done, levels.length)}
        columns={5} ink="mixed" showCount />
      <ul ref={list}>
        {levels.map((level, i) => (
          <li key={level.title}>
            {!ready ? <Skeleton shape="block" height="3.5rem" animated /> : (
              <>
                <Button variant={i === selected ? 'mustard' : 'plain'} aria-pressed={i === selected} className={i > done ? 'locked-level' : undefined} onClick={() => choose(i)}>
                  {i + 1}. {level.title}
                </Button>
                <span className="tags">
                  <Tag tone="periwinkle">{level.level}</Tag>
                  <Tag tone={i < done ? 'mint' : i === done ? 'mustard' : 'ink'}>
                    {i < done ? '✓ Finished' : i === done ? 'Ready' : 'Locked'}
                  </Tag>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
      </div>
      <div className="level-preview" ref={preview}>
        <LevelDetails level={levels[selected]} number={selected + 1} finished={selected < done} locked={selected > done}
          onPlay={() => onPlay(selected)} />
      </div>
    </div>
  );
}
