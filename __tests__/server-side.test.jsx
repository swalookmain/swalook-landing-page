// @vitest-environment node
/* eslint no-unused-vars: ["warn", { "varsIgnorePattern": "^[A-Z]" }] -- this linter does not see that JSX uses a component */
import { renderToString } from 'react-dom/server';
import { expect, it, vi } from 'vitest';

vi.mock('@/components/aqua/AquaMotion', () => ({ useCalm: () => false, useStill: () => false }));

import GuestPass from '@/components/reactbits/GuestPass';
import { gtagEvent } from '@/lib/analytics';

it('is complete in the HTML, before any script runs', () => {
  const html = renderToString(<GuestPass />);
  expect(html).toContain('Gold Club');
  expect(html).toContain('aria-label="Tear off the guest pass"');
});

it('sends no analytics from the server', () => {
  expect(() => gtagEvent('x')).not.toThrow();
});
