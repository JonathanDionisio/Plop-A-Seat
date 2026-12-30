import { Avatar } from '@plop-ui/react';
import Mood from './Mood.jsx';

export default function Seat({ row, column, name, isWindow, isHeld, isAway, isTarget, mood, onClick, style, seatId, onPointerDown }) {
  const className = ['seat', isWindow && 'win', isHeld && 'held', name && 'filled', isAway && 'away', isTarget && 'target', mood === 'sad' && 'sad'].filter(Boolean).join(' ');
  const label = `Row ${row + 1}, seat ${column + 1}${isWindow ? ', window' : ''}, ${name || 'empty'}${mood ? `, ${mood}` : ''}`;

  return (
    <button data-seat={seatId} onPointerDown={onPointerDown} style={style} className={className} onClick={onClick} aria-label={label}>
      {name && !isAway
        ? <><span className="who"><Avatar name={name} size="md" /><Mood mood={mood} /></span><span>{name}</span></>
        : <span className="hint">{isWindow ? 'window' : ''}</span>}
    </button>
  );
}
