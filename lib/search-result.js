/* Fits an article's own title and description into the room a search result gives them. */
const TITLE = 60;
const DESCRIPTION = 158;

/* Google prints the site's name above the title already, so a long title gives up its "| Swalook". */
export const resultTitle = (title = '') => (title.length > TITLE ? title.replace(/\s*\|\s*Swalook( Guide)?\s*$/, '') : title);

/* Ends at a full sentence when a good one fits, otherwise at a whole word. */
export function resultDescription(text = '') {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= DESCRIPTION) return clean;
  const room = clean.slice(0, DESCRIPTION);
  const sentence = Math.max(room.lastIndexOf('. '), room.lastIndexOf('? '), /[.?]$/.test(room) ? room.length - 1 : -1);
  if (sentence >= 80) return room.slice(0, sentence + 1);
  return `${room.slice(0, room.lastIndexOf(' ')).replace(/[\s,;:&—–-]+$/, '')}…`;
}

/* Drawings in SVG do not show up when a link is shared. */
export const sharePicture = (...pictures) => pictures.find((src) => src && !/\.svg(\?|$)/i.test(src)) || '/swalook-share.jpg';
