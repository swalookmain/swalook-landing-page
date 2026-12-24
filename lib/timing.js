/** Runs `fn` once the calls have stopped for `wait` ms (search boxes, autosave). */
export function debounce(fn, wait) {
  let timer;
  const later = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
  later.cancel = () => clearTimeout(timer);
  return later;
}

/** Runs `fn` at most once per screen frame, with the newest arguments (scrolling, mouse moves). */
export function throttle(fn) {
  let frame = 0;
  let latest;
  const soon = (...args) => {
    latest = args;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      fn(...latest);
    });
  };
  soon.cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  return soon;
}
