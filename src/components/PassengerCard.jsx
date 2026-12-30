// A passenger's face, name and requests, marked ✓ or ✗ once they can be checked.
import { Avatar } from '@plop-ui/react';
import { Button } from '@plop-ui/react';
import ItemIcon from './ItemIcon.jsx';
import { orderMet, hasWrongItem, orderText, itemName } from '../game/items.js';
import Mood from './Mood.jsx';
import { checkClue, clueText, moodOf } from '../game/rules.js';

export default function PassengerCard({ name, clues, positions, isHeld, onPick, onPointerDown, wanted, got, onTakeBack, hands }) {
  return (
    <li className={isHeld ? 'held' : ''} data-passenger={name}
      data-mood={moodOf(name, clues, positions, wanted, got) || 'standing'}>
      <button onPointerDown={onPointerDown} onClick={onPick} aria-pressed={isHeld}>
        <span className="face who">
          <Avatar name={name} size="md" />
          <Mood mood={moodOf(name, clues, positions, wanted, got)} />
        </span>
        <strong>{name}<small>{positions[name] ? 'seated' : 'waiting'} · holding {got.length}/{hands}</small></strong>
        <span className="says">
          {clues.length === 0 && <span>Any seat is fine by me.</span>}
          <span className={orderMet(wanted, got) ? 'ok' : hasWrongItem(wanted, got) ? 'no' : ''}>
            {orderMet(wanted, got) ? '✓ ' : hasWrongItem(wanted, got) ? '✗ ' : ''}{orderText(wanted)}
          </span>
          {clues.map((clue, i) => {
            const ok = checkClue(clue, positions); // true, false or null
            return (
              <span key={i} className={ok === null ? '' : ok ? 'ok' : 'no'}>
                {ok === null ? '' : ok ? '✓ ' : '✗ '}{clueText(clue)}
              </span>
            );
          })}
        </span>
      </button>
      {got.length > 0 && (
        <div className="got">
          {got.map((id, i) => (
            <Button key={i} size="sm" onClick={() => onTakeBack(i)} aria-label={`Take back ${itemName(id)}`}
              variant={hasWrongItem(wanted, got.slice(0, i + 1)) ? 'tomato' : 'plain'}>
              <ItemIcon id={id} />{itemName(id).split(" ")[0]} ×
            </Button>
          ))}
        </div>
      )}
    </li>
  );
}
