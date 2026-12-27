'use client';
// Icons play a small motion when the button or link around them is hovered or focused. The code for it loads when
// the browser has nothing better to do, and one listener covers every icon, also ones that appear later.
import { useEffect } from 'react';

export function IconMotion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop = () => {};
    const start = async () => {
      const { wake } = await import('../lib/icon-motion');
      document.addEventListener('pointerover', wake, true);
      document.addEventListener('focus', wake, true);
      stop = () => {
        document.removeEventListener('pointerover', wake, true);
        document.removeEventListener('focus', wake, true);
      };
    };
    const idle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 500));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const id = idle(start) as number;
    return () => {
      cancel(id);
      stop();
    };
  }, []);
  return null;
}
