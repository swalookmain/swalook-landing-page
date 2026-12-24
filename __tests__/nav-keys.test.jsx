/* eslint no-unused-vars: ["warn", { "varsIgnorePattern": "^[A-Z]" }] -- this linter does not see that JSX uses a component */
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import DesktopMenu from '@/components/nav/DesktopMenu';

vi.mock('next/image', () => ({ default: ({ src, ...rest }) => <i data-src={src} data-up={rest['data-up']} /> }));
vi.mock('next/link', () => ({
  default: ({ children, href, onNavigate, ...rest }) => (
    <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onNavigate?.(); }}>{children}</a>
  ),
}));

const top = (name) => screen.getByRole('button', { name });
const openMenus = () => screen.getAllByRole('button').filter((b) => b.getAttribute('aria-expanded') === 'true').map((b) => b.textContent);
const pages = (label) => [...screen.getByRole('group', { name: label }).querySelectorAll('a[data-page]')];
const key = (el, name, more) => fireEvent.keyDown(el, { key: name, ...more });
const pass = (ms) => act(() => { vi.advanceTimersByTime(ms); });
const mouse = { pointerType: 'mouse' };

let onGo;
const menu = (props) => render(<DesktopMenu isActive={(href) => href === '/about'} isCurrent={() => false} onGo={onGo} {...props} />);
beforeEach(() => {
  vi.useFakeTimers();
  onGo = vi.fn();
  // Without a layout the bar the panel is placed in must be given.
  Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { configurable: true, get() { return this.parentNode; } });
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the menu from the keyboard', () => {
  it('opens with the down arrow and walks round its pages', () => {
    menu();
    top('CRM').focus();
    key(top('CRM'), 'ArrowDown');
    pass(20);
    const all = pages('CRM');
    expect(openMenus()).toEqual(['CRM']);
    expect(document.activeElement).toBe(all[0]);
    key(all[0], 'ArrowDown');
    expect(document.activeElement).toBe(all[1]);
    key(all[1], 'ArrowUp');
    key(all[0], 'ArrowUp');
    expect(document.activeElement).toBe(all.at(-1));
    key(all.at(-1), 'ArrowDown');
    expect(document.activeElement).toBe(all[0]);

    top('CRM').focus();
    key(top('CRM'), 'ArrowDown');
    pass(20);
    expect(openMenus()).toEqual(['CRM']);
    expect(document.activeElement).toBe(all[0]);
  });

  it('goes with Tab through the pages and on to the next menu', () => {
    menu();
    fireEvent.click(top('CRM'));
    top('CRM').focus();
    key(top('CRM'), 'Tab');
    const all = pages('CRM');
    expect(document.activeElement).toBe(all[0]);
    key(all[0], 'Tab', { shiftKey: true });
    expect(document.activeElement).toBe(top('CRM'));
    act(() => all.at(-1).focus());
    key(all.at(-1), 'Tab');
    expect(document.activeElement).toBe(top('Daily Operations'));
    expect(openMenus()).toEqual([]);
  });

  it('leaves other keys to the browser', () => {
    menu();
    expect(key(top('CRM'), 'Escape')).toBe(true);
    expect(key(top('CRM'), 'Tab')).toBe(true);
    expect(key(screen.getByRole('link', { name: 'About Us' }), 'ArrowDown')).toBe(true);
    fireEvent.click(top('CRM'));
    const all = pages('CRM');
    for (const [el, name, shiftKey] of [[top('CRM'), 'Tab', true], [all[0], 'Tab', false], [all[1], 'Tab', true], [all.at(-1), 'Tab', true], [all[1], 'x', false]]) {
      expect(key(el, name, { shiftKey })).toBe(true);
    }
  });

  it('closes when the focus leaves the bar', () => {
    menu();
    fireEvent.click(top('CRM'));
    fireEvent.blur(top('CRM'), { relatedTarget: pages('CRM')[0] });
    fireEvent.blur(top('CRM'));
    expect(openMenus()).toEqual(['CRM']);
    fireEvent.blur(top('CRM'), { relatedTarget: document.body });
    expect(openMenus()).toEqual([]);
  });
});

describe('the menu under the mouse', () => {
  const item = (name) => screen.getByText(name, { selector: '[data-top]' }).closest('li');

  it('opens after a moment, moves on to the next, and closes over a plain link or outside', () => {
    menu();
    fireEvent.pointerEnter(item('CRM'), mouse);
    pass(50);
    expect(openMenus()).toEqual([]);
    pass(80);
    expect(openMenus()).toEqual(['CRM']);
    fireEvent.pointerEnter(item('Daily Operations'), mouse);
    pass(75);
    expect(openMenus()).toEqual(['Daily Operations']);
    fireEvent.pointerEnter(item('About Us'), mouse);
    pass(100);
    expect(openMenus()).toEqual([]);
    fireEvent.pointerEnter(item('Home'), mouse);
    fireEvent.pointerEnter(item('CRM'), mouse);
    pass(120);
    fireEvent.pointerLeave(screen.getByRole('navigation'), mouse);
    pass(100);
    fireEvent.pointerEnter(screen.getByRole('navigation'), mouse);
    pass(300);
    expect(openMenus()).toEqual(['CRM']);
    fireEvent.pointerLeave(screen.getByRole('navigation'), mouse);
    pass(300);
    expect(openMenus()).toEqual([]);
  });

  it('does not open for a passing finger, and stays open after a click', () => {
    menu();
    fireEvent.pointerEnter(item('CRM'), { pointerType: 'touch' });
    fireEvent.pointerLeave(screen.getByRole('navigation'), { pointerType: 'touch' });
    pass(300);
    expect(openMenus()).toEqual([]);
    fireEvent.click(top('CRM'));
    fireEvent.pointerLeave(screen.getByRole('navigation'), mouse);
    pass(300);
    expect(openMenus()).toEqual(['CRM']);
    fireEvent.pointerDown(pages('CRM')[0]);
    expect(openMenus()).toEqual(['CRM']);
    fireEvent.pointerDown(document.body);
    expect(openMenus()).toEqual([]);
  });

  it('shows the picture of the page that is pointed at or in focus', () => {
    menu();
    fireEvent.click(top('CRM'));
    const up = () => screen.getByRole('group', { name: 'CRM' }).querySelector('[data-up=""]').dataset.src;
    const [first, second, third] = pages('CRM');
    const before = up();
    fireEvent.pointerEnter(second);
    expect(up()).not.toBe(before);
    fireEvent.focus(third);
    const last = up();
    fireEvent.pointerEnter(first);
    expect(up()).toBe(before);
    expect(last).not.toBe(before);
  });
});

it('goes to a plain page, and marks the current item, also in a browser without ResizeObserver', () => {
  const { ResizeObserver } = window;
  delete window.ResizeObserver;
  menu({ isCurrent: (item) => item.label === 'About Us' });
  const about = screen.getByRole('link', { name: 'About Us' });
  expect(about.getAttribute('aria-current')).toBe('page');
  fireEvent.click(about);
  expect(onGo).toHaveBeenCalledWith('/about');
  window.ResizeObserver = ResizeObserver;
});
