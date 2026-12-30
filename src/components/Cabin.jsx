// Draws the vehicle from the level's rows: S = seat, D = driver, _ = aisle.
// The rows are always written front-first; here they are turned to face level.facing.
import Seat from './Seat.jsx';
import { moodOf } from '../game/rules.js';
import { gridSize, screenCell, trackSizes } from '../game/layout.js';

export default function Cabin({ level, seating, held, onTapSeat, onDragStart, dragging, over, positions, gone, won, orders, given }) {
  const vehicle = /bus/i.test(level.title) ? 'bus' : /van/i.test(level.title) ? 'van' : 'car';

  return (
    <div className={`road${gone ? ` driving to-${level.facing}` : ''}`}>
    <section className={`cabin ${vehicle} front-${level.facing}${gone ? ' leaving' : ''}${won ? ' arrived' : ''}`} inert={gone} aria-label={`${level.title}, front at the ${level.facing}`}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="crayon" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </svg>
      {['a', 'b', 'c', 'd'].map((w) => <i key={w} className={`wheel ${w}`} aria-hidden="true" />)}
      {['head', 'head two', 'tail', 'tail two'].map((l) => <i key={l} className={`light ${l}`} aria-hidden="true" />)}
      <div className="windscreen">Front</div>
      <div className="floor" style={trackSizes(level.rows, level.facing)}>
        {level.rows.flatMap((row, r) => [...row].map((cell, c) => {
          const id = `${r}-${c}`;
          const place = screenCell(r, c, gridSize(level.rows), level.facing);
          if (cell === 'D') return <div className="driver" key={id} style={place}>Driver</div>;
          if (cell !== 'S') return null;

          const name = level.names.find((n) => seating[n] === id);
          return (
            <Seat key={id} mood={name ? moodOf(name, level.clues, positions, orders[name], given[name] || []) : null} seatId={id}
              onPointerDown={name ? onDragStart(name) : undefined} style={place} row={r} column={c} name={name}
              isWindow={c === 0 || c === row.length - 1}
              isHeld={Boolean(name) && name === held}
              isAway={Boolean(name) && name === dragging}
              isTarget={over === id && (dragging.startsWith('item:') ? Boolean(name) : true)}
              onClick={() => onTapSeat(id)} />
          );
        }))}
      </div>
    </section>
    </div>
  );
}
