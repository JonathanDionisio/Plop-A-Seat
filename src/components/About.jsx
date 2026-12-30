import { useState } from 'react';
import { Button, Dialog } from '@plop-ui/react';

export default function About() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="plain" onClick={() => setOpen(true)}>ⓘ Info</Button>
      <Dialog open={open} onOpenChange={setOpen} title="About Plop a Seat"
        actions={<Button onClick={() => setOpen(false)}>Close</Button>}>
        <div className="about">
          <p>This game is an attempt to make use of <a href="https://plopui.com" target="_blank" rel="noreferrer">plopui</a>, a fresh hand-drawn UI library.</p>
          <p>More updates are coming in the future. Thanks for playing!</p>
        </div>
      </Dialog>
    </>
  );
}
