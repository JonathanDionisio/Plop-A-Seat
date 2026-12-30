// The title screen.
import { useState } from 'react';
import { Avatar, Buddy, Button, Dialog, Heading, Tag } from '@plop-ui/react';
import SoundOptions from './SoundOptions.jsx';
import About from './About.jsx';

const STEPS = [
  'Read what each passenger wants.',
  'Drag them into a seat, or tap them and then a seat.',
  'Hand out the snacks and pillows they ordered.',
  'Make everyone happy before the vehicle leaves.',
];

export default function MainMenu({ hasProgress, onPlay, onLevels, theme, onToggleTheme }) {
  const [help, setHelp] = useState(false);
  return (
    <div className="menu">
      <div className="buddies">
        {['thinking', 'success', 'congrats', 'preview', 'stale'].map((mood) => (
          <Buddy key={mood} mood={mood} size="md" />
        ))}
      </div>
      <div className="title">
        <Heading level={1} scribble writeOn>Plop a Seat</Heading>
      </div>
      <Tag tone="mustard" tilt={-3}>A seating puzzle</Tag>
      <div className="crew">
        {['Steve', 'Rosa', 'Pip', 'Mina', 'Bo'].map((name) => <Avatar key={name} name={name} size="md" />)}
      </div>
      <Button onClick={onPlay}>{hasProgress ? 'Continue' : 'Play'}</Button>
      <Button variant="mustard" onClick={onLevels}>Levels</Button>
      <Button variant="plain" onClick={() => setHelp(true)}>How to play</Button>
      <div className="options">
        <Button size="sm" variant="plain" onClick={onToggleTheme}>{theme === 'dark' ? '☀ Light mode' : '☾ Dark mode'}</Button>
        <SoundOptions />
        <About />
      </div>
      <Dialog open={help} onOpenChange={setHelp} title="How to play"
        actions={<Button onClick={() => setHelp(false)}>Got it</Button>}>
        <ol>{STEPS.map((step) => <li key={step}>{step}</li>)}</ol>
      </Dialog>
    </div>
  );
}
