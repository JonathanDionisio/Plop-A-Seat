import { useState } from 'react';
import { Button, Dialog, Switch } from '@plop-ui/react';
import { getSettings, setSetting, play } from '../audio/sound.js';

export default function SoundOptions() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(getSettings);
  const toggle = (name) => (on) => {
    setSettings(setSetting(name, on));
    play('give');
  };

  return (
    <>
      <Button size="sm" variant="plain" onClick={() => setOpen(true)}>♪ Sound</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Sound"
        actions={<Button onClick={() => setOpen(false)}>Done</Button>}>
        <div className="switches">
          <Switch checked={settings.music} onCheckedChange={toggle('music')}>Background music</Switch>
          <Switch checked={settings.sfx} onCheckedChange={toggle('sfx')}>Sound effects</Switch>
        </div>
      </Dialog>
    </>
  );
}
