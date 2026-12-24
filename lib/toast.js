/** Shows a short message at the bottom of the screen, with one optional action such as Undo. */
export function toast(message, { action, onAction } = {}) {
  window.dispatchEvent(new window.CustomEvent('swalook:toast', { detail: { message, action, onAction } }));
}
