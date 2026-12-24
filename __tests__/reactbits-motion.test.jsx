/* eslint no-unused-vars: ["warn", { "varsIgnorePattern": "^[A-Z]" }] -- this linter does not see that JSX uses a component */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const motion = vi.hoisted(() => ({ calm: false, still: false }));
vi.mock('@/components/aqua/AquaMotion', () => ({ useCalm: () => motion.calm, useStill: () => motion.still }));
vi.mock('@/components/aqua/parts', () => ({ Edge: () => null, Pic: ({ name, alt }) => <img src={name} alt={alt} style={{ objectPosition: '50% 25%' }} /> }));
vi.mock('@/components/aqua/scenes', () => ({ Chat: () => <p>A chat</p> }));

import DepthPhones from '@/components/reactbits/DepthPhones';
import GuestPass from '@/components/reactbits/GuestPass';
import RipplePhoto from '@/components/reactbits/RipplePhoto';
import StockBottles from '@/components/reactbits/StockBottles';

const pass = (ms) => act(() => { vi.advanceTimersByTime(ms); });
/* An event with details the test browser does not know about. */
const send = (el, type, details) => act(() => { el.dispatchEvent(Object.assign(new window.Event(type, { bubbles: true }), details)); });

beforeEach(() => {
  Object.assign(motion, { calm: false, still: false });
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('GuestPass in motion', () => {
  const ticket = () => screen.queryByRole('button', { name: 'Tear off the guest pass' });
  const hand = (type, x, y, more) => fireEvent[type](ticket(), { button: 0, pointerId: 1, clientX: x, clientY: y, ...more });
  const fibres = (container) => [...container.querySelectorAll('svg[aria-hidden] path')].filter((path) => path.style.opacity === '1').length;

  it('stretches on its fibres and springs back when it is let go too early', () => {
    const { container } = render(<GuestPass />);
    hand('pointerDown', 300, 40);
    hand('pointerMove', 312, 44);
    pass(80);
    expect(ticket().style.transform).toContain('rotate(');
    expect(fibres(container)).toBeGreaterThan(0);
    hand('pointerUp', 312, 44);
    pass(3000);
    expect(ticket().style.transform).toBe('');
    expect(fibres(container)).toBe(0);
  });

  it('tears off with a straight pull and flies away when thrown', () => {
    render(<GuestPass />);
    hand('pointerDown', 300, 40);
    hand('pointerMove', 400, 40);
    pass(100);
    hand('pointerMove', 440, 30);
    pass(40);
    hand('pointerMove', 480, 20);
    hand('pointerUp', 480, 20);
    pass(50);
    const falling = ticket().style.transform;
    hand('pointerDown', 300, 40); // too late to catch it
    pass(50);
    expect(ticket().style.transform).not.toBe(falling);
    pass(1000);
    expect(ticket()).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('Shared with a friend');
    fireEvent.click(screen.getByRole('button', { name: 'Get a new pass' }), { detail: 1 });
    expect(ticket()).toBeTruthy();
  });

  it('tears by turning it, from the lower end too, and drops when held still first', () => {
    render(<GuestPass />);
    hand('pointerDown', 300, 150);
    hand('pointerMove', 365, 60);
    pass(600);
    hand('pointerUp', 365, 60);
    pass(1000);
    expect(ticket()).toBeNull();
  });

  it('comes back when the browser takes the pull away', () => {
    render(<GuestPass />);
    hand('pointerDown', 300, 40);
    hand('pointerMove', 400, 40);
    pass(100);
    hand('pointerCancel', 400, 40);
    pass(3000);
    expect(ticket().style.transform).toBe('');
  });

  it('ignores other fingers, other buttons and a key held down', () => {
    render(<GuestPass />);
    hand('pointerDown', 300, 40, { button: 2 });
    hand('pointerMove', 400, 40);
    hand('pointerDown', 300, 40);
    hand('pointerMove', 400, 40, { pointerId: 2 });
    hand('pointerUp', 400, 40, { pointerId: 2 });
    fireEvent.keyDown(ticket(), { key: ' ', repeat: true });
    pass(200);
    expect(ticket()).toBeTruthy();
    expect(ticket().style.transform).toContain('translate(0.00px');
  });

  it('works in a browser without ResizeObserver', () => {
    const { ResizeObserver } = window;
    delete window.ResizeObserver;
    render(<GuestPass />);
    expect(ticket()).toBeTruthy();
    window.ResizeObserver = ResizeObserver;
  });
});

describe('DepthPhones in motion', () => {
  const items = ['One', 'Two', 'Three', 'Four'].map((title) => ({ title, text: `About ${title}`, shot: title, alt: `Screen ${title}` }));
  const front = () => screen.getByRole('button', { pressed: true }).textContent;
  const phone = (title) => screen.getByAltText(`Screen ${title}`).parentElement;
  const drag = (from, to, type = 'pointerUp') => {
    const stage = phone('One').parentElement;
    fireEvent.pointerDown(stage, { button: 0, pointerId: 1, clientX: from });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: from + 3 * Math.sign(to - from) });
    fireEvent.pointerMove(stage, { pointerId: 2, clientX: to });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: (from + to) / 2 });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: to });
    pass(50);
    fireEvent[type](stage, { pointerId: 1, clientX: to });
    pass(3000);
  };

  it('glides to the chosen phone, the shorter way round', () => {
    render(<DepthPhones items={items} />);
    fireEvent.click(screen.getByRole('button', { name: 'Four' }));
    pass(130);
    const between = Number(phone('Four').style.opacity);
    expect(between).toBeGreaterThan(0);
    expect(between).toBeLessThan(1);
    fireEvent.click(screen.getByRole('button', { name: 'Two' }));
    pass(4000);
    expect(front()).toBe('Two');
    expect(phone('Two').style.zIndex).toBe('100');
  });

  it('follows a swipe, and settles back after a small one', () => {
    render(<DepthPhones items={items} />);
    drag(300, 120);
    expect(front()).toBe('Two');
    drag(300, 280);
    expect(front()).toBe('Two');
    drag(100, 480);
    expect(front()).toBe('Four');
    drag(300, 120, 'pointerCancel');
    expect(front()).toBe('One');
  });

  it('is not moved by a tap, a loose finger or the other mouse button', () => {
    render(<DepthPhones items={items} />);
    const stage = phone('One').parentElement;
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: 50 });
    fireEvent.pointerUp(stage, { pointerId: 1 });
    fireEvent.pointerDown(stage, { button: 2, pointerId: 1, clientX: 300 });
    fireEvent.pointerMove(stage, { pointerId: 1, clientX: 50 });
    fireEvent.pointerDown(stage, { button: 0, pointerId: 1, clientX: 300 });
    fireEvent.pointerUp(stage, { pointerId: 1 });
    pass(500);
    expect(front()).toBe('One');
  });

  it('can be held while it is still gliding', () => {
    render(<DepthPhones items={items} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next screen' }));
    pass(30);
    drag(300, 120);
    expect(phone(front()).style.zIndex).toBe('100');
  });

  it('copes with a shorter list', () => {
    const { rerender } = render(<DepthPhones items={items} />);
    rerender(<DepthPhones items={items.slice(0, 2)} />);
    expect(screen.queryByAltText('Screen Four')).toBeNull();
    expect(phone('One').style.zIndex).toBe('100');
  });
});

describe('StockBottles in motion', () => {
  let seen;
  let top;
  beforeEach(() => {
    top = 0;
    vi.stubGlobal('IntersectionObserver', class {
      constructor(run) { seen = (isIntersecting) => act(() => run([{ isIntersecting }])); }
      observe() {}
      disconnect() {}
    });
    vi.spyOn(window.HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(() => ({ top }));
  });
  const box = () => screen.getByRole('group', { name: 'Stock levels you can try' });
  const liquid = (name) => screen.getByRole('button', { name: new RegExp(`^${name}`) }).querySelector('i').style.clipPath;
  // Where the surface touches the left side of a bottle, in px from its top.
  const surface = (name) => Number(liquid(name).match(/M0 (-?[\d.]+)/)[1]);

  it('stands fuller further down the page, and drains once it is seen', () => {
    top = 5000;
    render(<StockBottles />);
    expect(box().hasAttribute('data-full')).toBe(true);
    const full = surface('Colour');
    seen(false);
    expect(box().hasAttribute('data-poured')).toBe(false);
    seen(true);
    expect(box().hasAttribute('data-full')).toBe(false);
    pass(9000);
    expect(surface('Colour')).toBeGreaterThan(full + 40);
    expect(surface('Colour')).toBeCloseTo(92 * 0.82, 0);
  });

  it('drops when a bottle is used, without a message while there is enough', () => {
    render(<StockBottles />);
    fireEvent.click(screen.getByRole('button', { name: /^Shampoo/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Serum/ }));
    expect(screen.getByRole('status').textContent).toBe('Colour 7.1 is running low');
    pass(9000);
    expect(surface('Shampoo')).toBeCloseTo(124 * 0.4, 0);
  });

  it('is stirred by the mouse, not by a finger', () => {
    render(<StockBottles />);
    const wax = screen.getByRole('button', { name: /^Wax/ });
    const before = liquid('Wax');
    send(wax, 'pointermove', { pointerType: 'touch', movementX: 12 });
    pass(50);
    expect(liquid('Wax')).toBe(before);
    send(wax, 'pointermove', { pointerType: 'mouse', movementX: 12 });
    pass(50);
    expect(liquid('Wax')).not.toBe(before);
  });

  it('goes straight to the level when motion is switched off', () => {
    top = 5000;
    const { rerender } = render(<StockBottles />);
    motion.still = true;
    rerender(<StockBottles />);
    pass(40);
    expect(box().hasAttribute('data-full')).toBe(false);
    expect(surface('Wax')).toBeCloseTo(76 * 0.62, 0);
    const before = liquid('Wax');
    send(screen.getByRole('button', { name: /^Wax/ }), 'pointermove', { pointerType: 'mouse', movementX: 12 });
    pass(50);
    expect(liquid('Wax')).toBe(before);
  });

  it('keeps the used level when motion is switched off later', () => {
    const { rerender } = render(<StockBottles />);
    seen(true);
    fireEvent.click(screen.getByRole('button', { name: /^Wax/ }));
    motion.still = true;
    rerender(<StockBottles />);
    pass(40);
    expect(surface('Wax')).toBeCloseTo(76 * 0.84, 0);
  });

  it('works without IntersectionObserver, and stops when the page is left', () => {
    vi.unstubAllGlobals();
    const { IntersectionObserver } = window;
    delete window.IntersectionObserver;
    const frames = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((run) => frames.push(run));
    const { unmount } = render(<StockBottles />);
    fireEvent.click(screen.getByRole('button', { name: /^Wax/ }));
    unmount();
    expect(() => frames.forEach((run) => run(window.performance.now()))).not.toThrow();
    window.IntersectionObserver = IntersectionObserver;
  });
});

describe('RipplePhoto with water', () => {
  let gl;
  let linked;
  let lost;
  beforeEach(() => {
    linked = true;
    lost = vi.fn();
    const known = {
      getProgramParameter: vi.fn(() => linked),
      getUniformLocation: vi.fn((_, name) => name),
      getExtension: vi.fn(() => ({ loseContext: lost })),
    };
    gl = new Proxy(known, { get: (all, name) => (name in all ? all[name] : /^[A-Z_0-9]+$/.test(name) ? name : (all[name] = vi.fn())) });
    vi.spyOn(window.HTMLCanvasElement.prototype, 'getContext').mockImplementation(() => gl);
    const size = (proto, name, value) => vi.spyOn(proto, name, 'get').mockReturnValue(value);
    size(window.HTMLElement.prototype, 'offsetWidth', 400);
    size(window.HTMLElement.prototype, 'offsetHeight', 200);
    size(window.HTMLImageElement.prototype, 'complete', true);
    size(window.HTMLImageElement.prototype, 'naturalWidth', 1000);
    size(window.HTMLImageElement.prototype, 'naturalHeight', 1000);
    Object.defineProperty(window.HTMLImageElement.prototype, 'currentSrc', { configurable: true, get() { return this.src; } });
  });
  const photo = () => screen.getByAltText('A salon').parentElement;
  const wet = () => photo().querySelector('canvas').hasAttribute('data-wet');
  const mouse = (x, y, type = 'pointermove', pointerType = 'mouse') => send(photo(), type, { offsetX: x, offsetY: y, pointerType });
  const rings = () => {
    const data = gl.uniform4fv.mock.lastCall[1];
    return Array.from({ length: 8 }, (_, i) => data[i * 4 + 3]).filter(Boolean).length;
  };

  it('sends a ring from a tap and dries when it has faded', () => {
    render(<RipplePhoto name="hero" alt="A salon" />);
    mouse(100, 50, 'pointerdown', 'touch');
    pass(40);
    expect(wet()).toBe(true);
    // The same part of the photo as before: full width, a quarter from the top.
    expect(gl.uniform4f).toHaveBeenCalledWith('crop', 0, 0.125, 1, 0.5);
    expect(gl.uniform2f).toHaveBeenCalledWith('size', 400, 200);
    pass(5000);
    expect(wet()).toBe(false);
    mouse(100, 50, 'pointerdown', 'touch');
    pass(40);
    expect(wet()).toBe(true);
    expect(gl.texImage2D).toHaveBeenCalledTimes(1);
  });

  it('follows the mouse with one ring every few pixels, eight at most', () => {
    render(<RipplePhoto name="hero" alt="A salon" className="big" />);
    mouse(0, 0, 'pointermove', 'touch');
    expect(gl.uniform4fv).not.toHaveBeenCalled();
    mouse(0, 0);
    mouse(10, 0);
    pass(20);
    expect(rings()).toBe(1);
    for (let x = 60; x < 700; x += 60) mouse(x, 0);
    pass(20);
    expect(rings()).toBe(8);
  });

  it('draws no finer than one and a half dots per pixel', () => {
    vi.stubGlobal('devicePixelRatio', 3);
    render(<RipplePhoto name="hero" alt="A salon" />);
    mouse(100, 50, 'pointerdown');
    expect(photo().querySelector('canvas').width).toBe(600);
    cleanup();
    vi.stubGlobal('devicePixelRatio', undefined);
    render(<RipplePhoto name="hero" alt="A salon" />);
    mouse(100, 50, 'pointerdown');
    expect(photo().querySelector('canvas').width).toBe(400);
  });

  it('shows the effect once by itself to visitors with a mouse', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    render(<RipplePhoto name="hero" alt="A salon" hint />);
    pass(2000);
    expect(wet()).toBe(false);
    pass(700);
    expect(wet()).toBe(true);
  });

  it('frees the graphics memory when the page is left', () => {
    const { unmount } = render(<RipplePhoto name="hero" alt="A salon" />);
    mouse(100, 50, 'pointerdown');
    unmount();
    expect(lost).toHaveBeenCalledTimes(1);
    // Some browsers have no such call.
    gl.getExtension.mockReturnValue(null);
    const again = render(<RipplePhoto name="hero" alt="A salon" />);
    mouse(100, 50, 'pointerdown');
    expect(() => again.unmount()).not.toThrow();
  });

  it('stays an ordinary photo when it cannot be drawn', () => {
    const tryIt = () => {
      const { unmount } = render(<RipplePhoto name="hero" alt="A salon" />);
      mouse(100, 50, 'pointerdown');
      pass(40);
      expect(wet()).toBe(false);
      unmount();
    };
    linked = false;
    tryIt();
    window.HTMLCanvasElement.prototype.getContext.mockReturnValue(null);
    tryIt();
    window.HTMLCanvasElement.prototype.getContext.mockImplementation(() => { throw new Error('blocked'); });
    tryIt();
    vi.spyOn(window.HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(false);
    tryIt();
    motion.still = true;
    tryIt();
  });
});
