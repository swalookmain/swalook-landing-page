/* Small notes kept in the visitor's own browser. Private windows can refuse storage, so nothing here throws. */

export function load(key, maxAgeMs = Infinity) {
  try {
    const saved = JSON.parse(window.localStorage.getItem(`swalook:${key}`));
    if (!saved || Date.now() - saved.at > maxAgeMs) return null;
    return saved.value;
  } catch {
    return null;
  }
}

export function save(key, value) {
  try {
    window.localStorage.setItem(`swalook:${key}`, JSON.stringify({ at: Date.now(), value }));
    return true;
  } catch {
    return false;
  }
}

export function forget(key) {
  try {
    window.localStorage.removeItem(`swalook:${key}`);
  } catch {
    // Nothing was stored.
  }
}
