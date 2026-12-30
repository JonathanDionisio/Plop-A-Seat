// maxItems = most things one passenger can order and hold. spares = extra items on the tray.
// seconds = time before the vehicle leaves.
// facing = which side of the screen the front is on: top, right, bottom or left.
// Edit the vehicles here, then run `npm run levels`.
export const RIDES = [
  { title: 'Back seat', level: 'Easy', facing: 'top', seconds: 45, menu: ['juice'], maxItems: 1, spares: 2, rows: ['SSS'], names: ['Steve', 'Rosa', 'Pip'] },
  { title: 'Family car', level: 'Easy', facing: 'right', seconds: 75, menu: ['juice', 'chocolate'], maxItems: 1, spares: 2, rows: ['D_S', 'SSS'], names: ['Steve', 'Rosa', 'Pip', 'Mina'] },
  { title: 'Weekend van', level: 'Medium', facing: 'bottom', seconds: 100, menu: ['juice', 'chocolate'], maxItems: 2, spares: 2, rows: ['D_S', 'SSS', 'SSS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo'] },
  { title: 'Town bus', level: 'Hard', facing: 'left', seconds: 200, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['SS_SS', 'SS_SS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit'] },
  { title: 'Night bus', level: 'Expert', facing: 'right', seconds: 240, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['D__SS', 'SS_SS', 'SS_SS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada'] },
  { title: 'School bus', level: 'Expert', facing: 'top', seconds: 270, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['D__SS', 'SS_SS', 'SS_SS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada', 'Lark'] },
  { title: 'Camper van', level: 'Expert', facing: 'left', seconds: 280, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['D_S', 'SSS', 'SSS', 'SSS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada', 'Lark'] },
  { title: 'Shuttle bus', level: 'Master', facing: 'bottom', seconds: 320, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['D_SSS', 'SS_SS', 'SS_SS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada', 'Lark', 'Otto'] },
  { title: 'Tour bus', level: 'Master', facing: 'left', seconds: 360, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['SS_SS', 'SS_SS', 'SSSSS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada', 'Lark', 'Otto', 'Nell'] },
  { title: 'Road trip bus', level: 'Legend', facing: 'top', seconds: 420, menu: ['juice', 'chocolate', 'pillow'], maxItems: 2, spares: 1, rows: ['D__SS', 'SS_SS', 'SS_SS', 'SSSSS'], names: ['Steve', 'Rosa', 'Pip', 'Mina', 'Bo', 'Juno', 'Kit', 'Ada', 'Lark', 'Otto', 'Nell', 'Remy'] },
];
