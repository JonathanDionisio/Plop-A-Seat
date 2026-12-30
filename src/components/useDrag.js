// Drag with mouse or finger. A press that barely moves stays an ordinary tap.
import { useRef, useState } from 'react';

export default function useDrag(onDrop) {
  const [drag, setDrag] = useState(null); // { name, x, y } while dragging
  const dragged = useRef(false);

  const startDrag = (name) => (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    const from = { x: e.clientX, y: e.clientY };
    dragged.current = false;

    const move = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      if (Math.hypot(ev.clientX - from.x, ev.clientY - from.y) > 6) dragged.current = true;
      if (dragged.current) {
        const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-seat]')?.dataset.seat;
        setDrag({ name, x: ev.clientX, y: ev.clientY, over });
      }
    };
    const end = (ev) => {
      if (ev.pointerId !== e.pointerId) return;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      setDrag(null);
      if (ev.type === 'pointerup' && dragged.current) {
        onDrop(name, document.elementFromPoint(ev.clientX, ev.clientY));
      }
      // forget the drag after the click that may follow it
      setTimeout(() => { dragged.current = false; });
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  };

  // Stops the end of a drag from also counting as a tap.
  const swallowClick = (e) => { if (dragged.current) e.stopPropagation(); };

  return { drag, startDrag, swallowClick };
}
