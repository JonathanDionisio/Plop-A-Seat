// The objects passengers ask for. Add a flavour or a new kind here.
export const ITEMS = {
  juice: { noun: 'juice box', variants: { orange: '#ff9f1c', apple: '#9bd65c', mango: '#ffd23f' } },
  chocolate: { noun: 'chocolate', variants: { almond: '#b9814f', hazelnut: '#7a4a2b', white: '#f5e6c4' } },
  pillow: { noun: 'pillow', variants: { blue: '#8fb3ff', pink: '#ff9ec4' } },
};

// An item id looks like "juice-orange".
export const itemName = (id) => {
  const [kind, variant] = id.split('-');
  return `${variant} ${ITEMS[kind].noun}`;
};

export const menuIds = (menu) =>
  menu.flatMap((kind) => Object.keys(ITEMS[kind].variants).map((v) => `${kind}-${v}`));

// A fresh random order for everyone: 1 to maxItems things each.
export function makeOrders({ names, menu, maxItems }) {
  const ids = menuIds(menu);
  const any = (n) => Math.floor(Math.random() * n);
  return Object.fromEntries(names.map((name) =>
    [name, Array.from({ length: 1 + any(maxItems) }, () => ids[any(ids.length)])]));
}

const count = (list, id) => list.filter((x) => x === id).length;
export const hasWrongItem = (wanted, got) => got.some((id) => count(got, id) > count(wanted, id));
export const orderMet = (wanted, got) => wanted.length === got.length && !hasWrongItem(wanted, got);

export function orderText(wanted) {
  const parts = [...new Set(wanted)].map((id) => `${count(wanted, id)} ${itemName(id)}`);
  return `I’d like ${parts.join(' and ')}.`;
}

// The tray holds exactly what was ordered, plus a few random spares.
export function makeStock(orders, menu, spares) {
  const ids = menuIds(menu);
  const extra = Array.from({ length: spares }, () => ids[Math.floor(Math.random() * ids.length)]);
  const stock = {};
  for (const id of [...Object.values(orders).flat(), ...extra]) stock[id] = (stock[id] || 0) + 1;
  return stock;
}

// How many of an item are still on the tray.
export const remaining = (stock, given, id) => (stock[id] || 0) - count(Object.values(given).flat(), id);
