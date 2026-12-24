import { load, save } from './store';

/* Who sent this visitor: a link such as swalook.in/?ref=k3m9xq is remembered for 90 days and goes
   out with the demo or trial request. Codes are random, so no name or number is ever in a link. */

const KEEP_MS = 90 * 24 * 60 * 60 * 1000;
const CODE = /^[a-z0-9-]{3,40}$/;

export function rememberReferral(search) {
  const code = (new URLSearchParams(search).get('ref') || '').trim().toLowerCase();
  // The first person to share keeps the credit, and nobody refers themselves.
  if (CODE.test(code) && code !== load('share-code') && !load('referred-by', KEEP_MS)) save('referred-by', code);
}

export function shareCode() {
  const known = load('share-code');
  if (known) return known;
  const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), (n) => 'abcdefghjkmnpqrstuvwxyz23456789'[n % 31]).join('');
  save('share-code', code);
  return code;
}

export const shareLink = () => `https://swalook.in/?ref=${shareCode()}`;

export const referralFields = () => ({ referredBy: load('referred-by', KEEP_MS) || '', shareCode: shareCode() });
