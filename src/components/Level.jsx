// One puzzle: remembers who sits where and handles taps.
import { useEffect, useRef, useState } from 'react';
import { Avatar, Buddy, Button, TicketCard } from '@plop-ui/react';
import { play } from '../audio/sound.js';
import useDrag from './useDrag.js';
import Bench from './Bench.jsx';
import Tray from './Tray.jsx';
import ItemIcon from './ItemIcon.jsx';
import { makeOrders, makeStock, remaining, orderMet, itemName } from '../game/items.js';
import Timer from './Timer.jsx';
import useCountdown from './useCountdown.js';
import Cabin from './Cabin.jsx';
import PassengerList from './PassengerList.jsx';
import { seatsOf, placePassenger, seatedPositions } from '../game/seats.js';
import { isSolved } from '../game/rules.js';

export default function Level({ level, isLast, onWin, onNext, onRetry }) {
  const [seating, setSeating] = useState({}); // passenger name -> seat id
  const [held, setHeld] = useState(null);     // passenger picked up

  const [started, setStarted] = useState(false);
  const [orders] = useState(() => makeOrders(level)); // name -> wanted items
  const [given, setGiven] = useState({});             // name -> received items
  const [stock] = useState(() => makeStock(orders, level.menu, level.spares));
  const [notice, setNotice] = useState('');

  const seats = seatsOf(level.rows);
  const positions = seatedPositions(seating, seats);
  const got = (name) => given[name] || [];
  const served = (all) => level.names.every((n) => orderMet(orders[n], all[n] || []));
  const won = isSolved(level, positions) && served(given);
  const item = held?.startsWith('item:') ? held.slice(5) : null;
  const left = useCountdown(level.seconds, started && !won);
  const gone = left === 0 && !won; // time ran out: the vehicle leaves
  const over = won || gone;                 // the ride has ended either way

  // Sounds for the end of the ride and the last ten seconds
  useEffect(() => {
    if (!over) return;
    play(won ? 'win' : 'lose');
    play('drive');
    const honk = setTimeout(() => play('honk'), won ? 5900 : 5200); // as the vehicle catches up
    return () => clearTimeout(honk);
  }, [over]);
  useEffect(() => {
    if (started && !over && left <= 10) play('tick');
  }, [left]);

  // Bring the result ticket into view, with the vehicle right under it
  const result = useRef(null);
  useEffect(() => {
    if (over) result.current.scrollIntoView({ behavior: 'smooth' });
  }, [over]);

  const sittingIn = (seatId) => level.names.find((name) => seating[name] === seatId);

  const seatPassenger = (name, seatId) => {
    if (gone || won) return;
    const next = placePassenger(seating, name, seatId, sittingIn(seatId));
    play('place');
    setSeating(next);
    setHeld(null);
    if (isSolved(level, seatedPositions(next, seats)) && served(given)) onWin();
  };

  const give = (name, id) => {
    if (gone || won) return;
    if (remaining(stock, given, id) < 1) return;
    if (got(name).length >= level.maxItems) {
      play('error');
      setNotice(`${name}’s hands are full. Take something back first.`);
      setHeld(null);
      return;
    }
    setNotice('');
    const next = { ...given, [name]: [...got(name), id] };
    play('give');
    setGiven(next);
    setHeld(null);
    if (isSolved(level, positions) && served(next)) onWin();
  };

  const takeBack = (name, index) => {
    if (gone || won) return;
    play('pick');
    const next = { ...given, [name]: got(name).filter((_, i) => i !== index) };
    setGiven(next);
    setNotice('');
    if (isSolved(level, positions) && served(next)) onWin();
  };

  const tapSeat = (seatId) => {
    if (item) { if (sittingIn(seatId)) give(sittingIn(seatId), item); }
    else if (held) seatPassenger(held, seatId);
    else if (sittingIn(seatId)) { play('pick'); setHeld(sittingIn(seatId)); }
  };

  const standUp = (name) => {
    if (gone || won) return;
    play('pick');
    const { [name]: _, ...rest } = seating;
    setSeating(rest);
    setHeld(null);
  };

  // Drop on a seat to sit there, or on the passenger list to stand up.
  const { drag, startDrag, swallowClick } = useDrag((name, target) => {
    const seat = target?.closest('[data-seat]');
    if (name.startsWith('item:')) {
      const who = seat ? sittingIn(seat.dataset.seat) : target?.closest('[data-passenger]')?.dataset.passenger;
      if (who) give(who, name.slice(5));
      return;
    }
    if (seat) seatPassenger(name, seat.dataset.seat);
    else if (target?.closest('.people, .bench')) standUp(name);
  });

  const emptySeats = () => {
    setSeating({});
    setGiven({});
    setNotice('');
    setHeld(null);
  };

  const pick = (name) => {
    setNotice('');
    if (!(item && !name.startsWith('item:'))) play('pick');
    if (item && !name.startsWith('item:')) give(name, item);
    else setHeld(held === name ? null : name);
  };

  return (
    <>
      {!over && (
        <>
          <p className="help" aria-live="polite">
            {notice ? notice : item ? `Now tap who gets the ${itemName(item)}.` : held ? `Now tap a seat for ${held}.` : 'Drag a passenger to a seat, or tap them and then a seat. Left and right are the passengers’ own, as they face the front.'}
          </p>
          <Timer left={left} total={level.seconds} started={started} />
        </>
      )}
      <div className="result" ref={result}>
        {over && (
          <TicketCard role={won ? 'status' : 'alert'} headingLevel={3} tilt={-1}
            meta={`${level.title} · ${level.level}`}
            title={won ? 'Everyone’s comfy!' : 'They drove off!'}
            stub={won
              ? !isLast && <Button variant="tomato" onClick={onNext}>Next ride</Button>
              : <Button variant="tomato" onClick={onRetry}>Try again</Button>}>
            {won ? (isLast ? 'You seated every ride.' : 'Every request is met.')
              : 'Time ran out. Check the seats and cards to see what was missing.'}
          </TicketCard>
        )}
      </div>
      {!over && (
        <div className="dock" onClickCapture={(e) => { setStarted(true); swallowClick(e); }}
          onPointerDownCapture={() => setStarted(true)}>
          <Bench level={level} seating={seating} held={held} orders={orders} notice={notice}
            onPick={pick} onDragStart={startDrag} />
          <Tray menu={level.menu} left={(id) => remaining(stock, given, id)} held={held} onPick={pick}
            onDragStart={startDrag} />
        </div>
      )}
      <div className="play" onClickCapture={(e) => { setStarted(true); swallowClick(e); }}
        onPointerDownCapture={() => setStarted(true)}>
        <Cabin level={level} seating={seating} held={held} onTapSeat={tapSeat} onDragStart={startDrag} dragging={drag?.name} over={drag?.over} positions={positions} gone={gone || won} won={won}
          orders={orders} given={given} />
        <PassengerList level={level} positions={positions} held={held} onPick={pick} onDragStart={startDrag}
          orders={orders} given={given} onTakeBack={takeBack} hands={level.maxItems} />
      </div>
      {drag && !over && (
        <div className="ghost" style={{ left: drag.x, top: drag.y }} aria-hidden="true">
          {drag.name.startsWith('item:')
            ? <span><ItemIcon id={drag.name.slice(5)} /></span>
            : <Avatar name={drag.name} size="md" />}
        </div>
      )}
      {!over && (
        <div className="actions">
          {held && seating[held] && <Button onClick={() => standUp(held)}>Stand {held} up</Button>}
          <Button onClick={emptySeats}>Clear everything</Button>
        </div>
      )}
      {won && <div className="cheer" aria-hidden="true"><Buddy mood="congrats" size="md" />★ You did it! ★</div>}
      {gone && <div className="cheer lose" aria-hidden="true"><Buddy mood="error" size="md" />✗ You lose! ✗</div>}
    </>
  );
}
