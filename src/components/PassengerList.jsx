import PassengerCard from './PassengerCard.jsx';

export default function PassengerList({ level, positions, held, onPick, onDragStart, orders, given, onTakeBack, hands }) {
  return (
    <ul className="people">
      {level.names.map((name) => (
        <PassengerCard key={name} hands={hands} name={name} positions={positions}
          clues={level.clues.filter((clue) => clue.who === name)}
          isHeld={held === name} wanted={orders[name]} got={given[name] || []}
          onTakeBack={(i) => onTakeBack(name, i)} onPick={() => onPick(name)} onPointerDown={onDragStart(name)} />
      ))}
    </ul>
  );
}
