/* eslint no-unused-vars: ["warn", { "varsIgnorePattern": "^[A-Z]" }] -- this linter does not see that JSX uses a component */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/aqua/parts', () => ({
  Pic: ({ name, className }) => <img alt="" data-shot={name} className={className} />,
  Tool: ({ name }) => <i data-tool={name} />,
  cx: (...all) => all.filter(Boolean).join(' '),
}));

import BlogCover from '@/components/blog/BlogCover';
import SoftImage from '@/components/loading/SoftImage';
import NavIcon, { iconOf } from '@/components/nav/NavIcon';
import Glide from '@/components/aqua/Glide';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/* What the browser says about a picture when the page's scripts start. */
const arrived = (complete, naturalWidth) => {
  vi.spyOn(window.HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(complete);
  vi.spyOn(window.HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(naturalWidth);
};

describe('SoftImage', () => {
  const state = () => screen.getByAltText('Salon').parentElement.dataset.state;

  it('waits for a picture, then shows it', () => {
    arrived(false, 0);
    render(<SoftImage src="/a.jpg" alt="Salon" />);
    expect(state()).toBe('wait');
    expect(screen.getByAltText('Salon').getAttribute('loading')).toBe('lazy');
    fireEvent.load(screen.getByAltText('Salon'));
    expect(state()).toBe('in');
  });

  it('does nothing to a picture that is already there', () => {
    arrived(true, 800);
    render(<SoftImage src="/a.jpg" alt="Salon" eager />);
    expect(state()).toBeUndefined();
    expect(screen.getByAltText('Salon').getAttribute('loading')).toBe('eager');
  });

  it('shows the stand-in when a picture is broken, early or late', () => {
    arrived(true, 0);
    const first = render(<SoftImage src="/a.jpg" alt="Salon" fallback={<b>Stand-in</b>} />);
    expect(screen.getByText('Stand-in')).toBeTruthy();
    first.unmount();
    arrived(false, 0);
    const { container } = render(<SoftImage src="/a.jpg" />);
    fireEvent.error(container.querySelector('img'));
    expect(container.querySelector('[data-state="failed"]')).toBeTruthy();
  });
});

describe('BlogCover', () => {
  beforeEach(() => arrived(true, 800));
  const shot = (container) => container.querySelector('[data-shot]')?.dataset.shot;

  it('draws the picture made for an article of this site, whatever its own cover is', () => {
    const { container } = render(<BlogCover post={{ slug: 'salon-crm-vs-excel', coverImage: '/own.jpg' }} />);
    expect(shot(container)).toBe('customers');
    expect(container.querySelectorAll('svg')).toHaveLength(2);
  });

  it('leaves the water out where the page has its own, and stands phones upright', () => {
    const { container } = render(<BlogCover post={{ slug: 'how-to-reduce-salon-no-shows-india' }} standing eager />);
    expect(container.querySelectorAll('svg')).toHaveLength(0);
    expect(container.querySelector('[data-shot]').className).toContain('phone');
  });

  it('shows the cover that came with a CRM article', () => {
    const { container } = render(<BlogCover post={{ slug: 'from-crm', coverImage: '/own.jpg' }} alt="Own" />);
    expect(screen.getByAltText('Own').getAttribute('src')).toBe('/own.jpg');
    expect(shot(container)).toBeUndefined();
    cleanup();
    render(<BlogCover post={{ slug: 'from-crm', ogImage: '/og.jpg' }} alt="Shared" />);
    expect(screen.getByAltText('Shared').getAttribute('src')).toBe('/og.jpg');
  });

  it('draws one for a CRM article without a cover', () => {
    const { container } = render(<BlogCover post={{ slug: 'from-crm' }} />);
    expect(shot(container)).toBeTruthy();
  });
});

it('has a sign for every page, and one for the login', () => {
  expect(iconOf('/salon-marketing')).toBeTruthy();
  expect(iconOf('/login')).toBeUndefined();
  const { container } = render(<NavIcon href="/login" />);
  expect(container.querySelector('svg')).toBeTruthy();
});

describe('Glide', () => {
  let resized;
  let moves;
  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      constructor(run) { resized = run; }
      observe() {}
      disconnect() {}
    });
    moves = [];
    // Without a layout the pill needs places to be: it reads where it is, then where it goes.
    let at = 0;
    vi.spyOn(window.HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => {
      at += 40;
      return { left: at, top: 0, width: 80, height: 30 };
    });
    window.HTMLElement.prototype.getAnimations = () => [{ cancel: () => moves.push('cancel') }];
    window.HTMLElement.prototype.animate = (frames) => moves.push(frames[0].transform);
  });
  const Tabs = ({ chosen, row }) => (
    <ul>
      <Glide row={row} className="pill" />
      {['a', 'b'].map((x) => <li key={x}><button type="button" aria-pressed={x === chosen}>{x}</button></li>)}
    </ul>
  );
  const pill = (container) => container.querySelector('[data-glide]');

  it('appears under the chosen tab and slides when another is chosen', () => {
    const { container, rerender } = render(<Tabs chosen="a" />);
    expect(pill(container).hidden).toBe(false);
    expect(moves).toEqual([]);
    rerender(<Tabs chosen="b" />);
    expect(moves).toEqual(['cancel', 'translate(-40px, 0px) scale(1, 1)']);
  });

  it('hides while nothing is chosen, and comes back without sliding', () => {
    const { container, rerender } = render(<Tabs chosen="a" row />);
    rerender(<Tabs row />);
    expect(pill(container).hidden).toBe(true);
    rerender(<Tabs chosen="b" row />);
    expect(pill(container).hidden).toBe(false);
    expect(moves).toEqual([]);
  });

  it('follows the tabs when they change size, until it is gone', () => {
    const { container, unmount } = render(<Tabs chosen="a" />);
    vi.spyOn(window.HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(44);
    act(() => resized());
    expect(pill(container).style.height).toBe('44px');
    unmount();
    expect(() => resized()).not.toThrow();
  });

  it('keeps still when it has not moved or motion is off', () => {
    const { rerender } = render(<Tabs chosen="a" />);
    window.HTMLElement.prototype.getBoundingClientRect.mockReturnValue({ left: 5, top: 5, width: 80, height: 30 });
    rerender(<Tabs chosen="a" row />);
    expect(moves).toEqual(['cancel']);
    document.documentElement.setAttribute('data-still', '');
    rerender(<Tabs chosen="b" />);
    expect(moves).toEqual(['cancel']);
    document.documentElement.removeAttribute('data-still');
  });
});
