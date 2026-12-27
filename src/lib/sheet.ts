// Bottom sheets on phones (the filter list and each dropdown) stop the page behind them from scrolling.
// Two can be open at once (a dropdown inside the filter sheet), so the lock counts them and the page
// scrolls again only when the last one closes.
let open = 0;

export function lockScroll(): () => void {
  open += 1;
  document.documentElement.toggleAttribute('data-sheet-open', true);
  let done = false;
  return () => {
    if (done) return;
    done = true;
    open = Math.max(0, open - 1);
    if (!open) document.documentElement.removeAttribute('data-sheet-open');
  };
}

// The width below which the site switches to its phone layout (the same 40rem the components use).
export const PHONE = '(max-width: 40rem)';
