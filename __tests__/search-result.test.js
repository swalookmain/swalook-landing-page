import { describe, expect, it } from 'vitest';
import { resultDescription, resultTitle, sharePicture } from '@/lib/search-result';

describe('search results', () => {
  it('keeps a short title and shortens a long one', () => {
    expect(resultTitle('Free Trial | Swalook')).toBe('Free Trial | Swalook');
    expect(resultTitle('Salon Billing Software Explained — GST, Commissions, Clean Accounts | Swalook')).toBe('Salon Billing Software Explained — GST, Commissions, Clean Accounts');
  });

  it('ends a long description at a sentence, or at a word', () => {
    const sentence = `${'word '.repeat(20)}end. `;
    expect(resultDescription(sentence + 'more '.repeat(30))).toBe(sentence.trim());
    const cut = resultDescription('salon '.repeat(60));
    expect(cut.length).toBeLessThanOrEqual(158);
    expect(cut.endsWith('salon…')).toBe(true);
    expect(resultDescription('Short.')).toBe('Short.');
  });

  it('never shares an SVG', () => {
    expect(sharePicture('/images/blog-no-show.svg', undefined)).toBe('/swalook-share.jpg');
    expect(sharePicture(undefined, '/a.jpg')).toBe('/a.jpg');
  });
});
