// Hand-drawn icons, filled with the flavour's colour.
import { ITEMS } from '../game/items.js';

const SHAPES = {
  juice: 'M6 8 L18 7 L18 22 L6 21 Z M6 8 L9 5 L17 4 L18 7 M13 5 L15 1 L19 1',
  chocolate: 'M5 4 L19 5 L18 21 L5 20 Z M5 12 L18 13 M12 5 L11 20',
  pillow: 'M3 6 Q12 9 21 5 Q19 13 21 20 Q12 17 3 20 Q5 13 3 6 Z',
};

export default function ItemIcon({ id }) {
  const [kind, variant] = id.split('-');
  return (
    <svg className="item-icon" viewBox="0 0 24 24" aria-hidden="true" fill={ITEMS[kind].variants[variant]}>
      <path d={SHAPES[kind]} />
    </svg>
  );
}
