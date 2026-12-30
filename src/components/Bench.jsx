// Phones only: waiting passengers stay within thumb reach, next to the snacks.
import { Avatar } from '@plop-ui/react';
import { clueText } from '../game/rules.js';
import { orderText } from '../game/items.js';

export default function Bench({ level, seating, held, orders, notice, onPick, onDragStart }) {
  const waiting = level.names.filter((name) => !seating[name]);
  const asking = level.names.includes(held);
  const hint = notice || (asking
    ? [orderText(orders[held]), ...level.clues.filter((c) => c.who === held).map(clueText)].join(' ')
    : waiting.length ? 'Tap a face to read their wishes, or drag it to a seat.' : 'Everyone has a seat.');

  return (
    <div className="bench">
      <p aria-live="polite">{asking && <strong>{held}: </strong>}{hint}</p>
      <div className="faces">
        {waiting.map((name) => (
          <button key={name} className={`face${held === name ? ' held' : ''}`} data-passenger={name}
            aria-pressed={held === name} onClick={() => onPick(name)} onPointerDown={onDragStart(name)}>
            <Avatar name={name} size="md" />
            <span>{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
