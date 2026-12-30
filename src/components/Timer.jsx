// The time left, shown with plopui's crayon-hatched progress bar. Turns red near the end.
import { Progress } from '@plop-ui/react';

export default function Timer({ left, total, started }) {
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  return (
    <div className="timer">
      <Progress label={started ? 'Time until we leave' : 'Starts on your first move'}
        value={left} max={total} valueText={clock} tone={left <= 10 ? 'tomato' : 'ink'} />
    </div>
  );
}
