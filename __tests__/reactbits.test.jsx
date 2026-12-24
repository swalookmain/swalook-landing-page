import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/components/aqua/AquaMotion', () => ({ useCalm: () => true, useStill: () => false }));
vi.mock('@/components/aqua/parts', () => ({ Edge: () => null, Pic: ({ name, alt }) => <img src={name} alt={alt} /> }));
vi.mock('@/components/aqua/scenes', () => ({ Chat: () => <p>A chat</p> }));

import DepthPhones from '@/components/reactbits/DepthPhones';
import GuestPass from '@/components/reactbits/GuestPass';
import RipplePhoto from '@/components/reactbits/RipplePhoto';
import StockBottles from '@/components/reactbits/StockBottles';

afterEach(cleanup);

describe('StockBottles', () => {
  it('lowers a bottle, warns when it runs low and fills it again', () => {
    render(<StockBottles />);
    expect(screen.getByRole('status').textContent).toBe('Colour 7.1 is running low');
    const wax = () => screen.getByRole('button', { name: /^Wax/ });
    fireEvent.click(wax());
    expect(wax().getAttribute('aria-label')).toBe('Wax, 16% left. Use some');
    expect(screen.getByRole('status').textContent).toBe('Wax is running low');
    fireEvent.click(wax());
    expect(wax().getAttribute('aria-label')).toBe('Wax, 4% left. Fill it again');
    fireEvent.click(wax());
    expect(wax().getAttribute('aria-label')).toBe('Wax, 100% left. Use some');
    expect(screen.getByRole('status').textContent).toBe('Wax is back in stock');
  });
});

describe('GuestPass', () => {
  const pass = () => screen.queryByRole('button', { name: 'Tear off the guest pass' });

  it('comes off and back with the keyboard, and keeps the focus', () => {
    render(<GuestPass />);
    fireEvent.keyDown(pass(), { key: 'a' });
    expect(pass()).toBeTruthy();
    fireEvent.keyDown(pass(), { key: 'Enter' });
    expect(pass()).toBeNull();
    expect(screen.getByRole('status').textContent).toBe('Shared with a friend');
    const again = screen.getByRole('button', { name: 'Get a new pass' });
    expect(document.activeElement).toBe(again);
    fireEvent.click(again, { detail: 0 });
    expect(document.activeElement).toBe(pass());
  });

  it('needs a real pull, not a touch', () => {
    render(<GuestPass />);
    const pull = (by) => {
      fireEvent.pointerDown(pass(), { button: 0, pointerId: 1, clientX: 10, clientY: 10 });
      fireEvent.pointerMove(pass(), { pointerId: 1, clientX: 10 + by, clientY: 10 });
      fireEvent.pointerUp(pass(), { pointerId: 1 });
    };
    pull(5);
    expect(pass()).toBeTruthy();
    pull(80);
    expect(pass()).toBeNull();
  });
});

describe('DepthPhones', () => {
  const items = ['One', 'Two', 'Three'].map((title) => ({ title, text: `About ${title}`, shot: title === 'Three' ? undefined : title, alt: `Screen ${title}` }));
  const front = () => screen.getAllByRole('button', { pressed: true }).map((button) => button.textContent);

  it('brings the chosen screen to the front, and goes round at the ends', () => {
    render(<DepthPhones items={items} />);
    expect(front()).toEqual(['One']);
    fireEvent.click(screen.getByRole('button', { name: 'Two' }));
    expect(front()).toEqual(['Two']);
    fireEvent.click(screen.getByRole('button', { name: 'Next screen' }));
    fireEvent.click(screen.getByRole('button', { name: 'Next screen' }));
    expect(front()).toEqual(['One']);
    fireEvent.click(screen.getByRole('button', { name: 'Previous screen' }));
    expect(front()).toEqual(['Three']);
    items.forEach(({ text }) => expect(screen.getByText(text)).toBeTruthy());
  });
});

describe('RipplePhoto', () => {
  it('is an ordinary photo when it cannot or should not move', () => {
    render(<RipplePhoto name="hero" alt="A salon" className="big" />);
    const img = screen.getByAltText('A salon');
    act(() => { fireEvent.pointerDown(img.parentElement, { pointerId: 1 }); });
    expect(img.parentElement.querySelector('canvas').hasAttribute('data-wet')).toBe(false);
  });
});
