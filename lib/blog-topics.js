/* A post from the Super CRM can sit in many topics at once. */
export const topicsOf = (post) =>
  (post.categories?.length ? post.categories.map((item) => item?.name || item?.label || item) : [post.category]).filter(Boolean).map(String);

// Words that say nothing about which topic fits best.
const COMMON = new Set(['salon', 'software', 'guide', 'tool', 'for', 'and', 'the', 'your', 'how', 'india', 'benefit', 'with']);
const wordsOf = (text) =>
  String(text).toLowerCase().split(/[^a-z]+/).map((word) => word.replace(/s$/, '')).filter((word) => word.length > 2 && !COMMON.has(word));

/** The one topic to show with a post: the one whose words its title uses most, otherwise its first. */
export function mainTopic(post) {
  const title = new Set(wordsOf(`${post.title} ${post.slug}`));
  const fit = (topic) => {
    const words = wordsOf(topic);
    return words.filter((word) => title.has(word)).length / (words.length || 1);
  };
  const topics = topicsOf(post);
  return topics.reduce((best, topic) => (fit(topic) > fit(best) ? topic : best), topics[0] || '');
}

export const readTimeOf = (post) => post.readTime || (post.readingTimeMinutes ? `${post.readingTimeMinutes} min read` : '6 min read');
