// Counts down the seconds while `running` is true.
import { useEffect, useState } from 'react';

export default function useCountdown(seconds, running) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 200);
    return () => clearInterval(timer);
  }, [running]); // `left` is read only when the clock starts

  return left;
}
