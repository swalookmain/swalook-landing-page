/* Matching for the site search. An entry is { title, text, words, href, kind }. */

const simple = (text = '') => text.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ').trim();

/** Every word must be found. Titles count most, then extra words, then the text. */
export function findEntries(entries, query, limit = 24) {
  const words = simple(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  const found = [];
  for (const entry of entries) {
    const title = simple(entry.title);
    const extra = simple(entry.words);
    const text = simple(entry.text);
    let score = title.startsWith(words.join(' ')) ? 30 : 0;
    for (const word of words) {
      if (title.split(' ').some((part) => part.startsWith(word))) score += 12;
      else if (title.includes(word)) score += 8;
      else if (extra.includes(word)) score += 6;
      else if (text.includes(word)) score += 2;
      else {
        score = 0;
        break;
      }
    }
    if (score) found.push({ entry, score: score + (entry.kind === 'page' ? 5 : 0) });
  }
  return found.sort((a, b) => b.score - a.score).slice(0, limit).map(({ entry }) => entry);
}
