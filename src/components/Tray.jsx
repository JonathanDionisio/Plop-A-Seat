// The snack tray. Stock is limited; the number shows what is left.
import { Button } from '@plop-ui/react';
import ItemIcon from './ItemIcon.jsx';
import { itemName, menuIds } from '../game/items.js';

export default function Tray({ menu, left, held, onPick, onDragStart }) {
  return (
    <div className="tray" aria-label="Snack tray">
      {menuIds(menu).map((id) => {
        const key = `item:${id}`;
        return (
          <Button key={id} size="sm" variant={held === key ? 'mustard' : 'plain'}
            disabled={left(id) === 0} aria-pressed={held === key}
            onClick={() => onPick(key)} onPointerDown={left(id) > 0 ? onDragStart(key) : undefined}>
            <ItemIcon id={id} />{itemName(id)} ×{left(id)}
          </Button>
        );
      })}
    </div>
  );
}
