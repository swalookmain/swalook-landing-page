import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import DesktopMenu from '@/components/nav/DesktopMenu';
import { hasDrawnCover } from '@/components/blog/BlogCover';
import { IMAGES } from '@/components/aqua/images';
import { blogPosts } from '@/components/blog/blogData';
import { NAV_ITEMS } from '@/lib/site-nav';

vi.mock('next/image', () => ({ default: () => null }));
vi.mock('next/link', () => ({
  default: ({ children, href, onNavigate, ...rest }) => (
    <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onNavigate?.(); }}>{children}</a>
  ),
}));
vi.mock('@/components/aqua/parts', () => ({ Pic: () => null, Tool: () => null, cx: (...all) => all.join(' ') }));

afterEach(cleanup);

const menu = (onGo = () => {}) => {
  // jsdom has no layout, so the bar the panel is placed in must be given.
  Object.defineProperty(window.HTMLElement.prototype, 'offsetParent', { configurable: true, get() { return this.parentNode; } });
  render(<DesktopMenu isActive={(href) => href === '/customer-retention'} isCurrent={(item) => item.label === 'CRM'} onGo={onGo} />);
};

describe('the menu', () => {
  it('has a note and an existing picture for every page', () => {
    for (const page of NAV_ITEMS.flatMap((item) => item.dropdown || [])) {
      expect(page.note, page.label).toBeTruthy();
      expect(IMAGES[page.shot], page.label).toBeTruthy();
    }
  });

  it('opens and closes on a click', () => {
    menu();
    const crm = screen.getByRole('button', { name: 'CRM' });
    fireEvent.click(crm);
    expect(crm.getAttribute('aria-expanded')).toBe('true');
    fireEvent.click(crm);
    expect(crm.getAttribute('aria-expanded')).toBe('false');
  });

  it('shows one menu at a time', () => {
    menu();
    fireEvent.click(screen.getByRole('button', { name: 'CRM' }));
    fireEvent.click(screen.getByRole('button', { name: 'Daily Operations' }));
    expect(screen.getAllByRole('button').filter((b) => b.getAttribute('aria-expanded') === 'true')).toHaveLength(1);
  });

  it('closes with Escape and gives the focus back', () => {
    menu();
    const daily = screen.getByRole('button', { name: 'Daily Operations' });
    fireEvent.click(daily);
    fireEvent.keyDown(screen.getByRole('link', { name: /Analytics/ }), { key: 'Escape' });
    expect(daily.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(daily);
  });

  it('closes when a page is chosen', () => {
    const onGo = vi.fn();
    menu(onGo);
    const crm = screen.getByRole('button', { name: 'CRM' });
    fireEvent.click(crm);
    fireEvent.click(screen.getByRole('link', { name: /Membership/ }));
    expect(onGo).toHaveBeenCalledWith('/salon-membership-software');
    expect(crm.getAttribute('aria-expanded')).toBe('false');
  });

  it('marks the current page', () => {
    menu();
    expect(screen.getByRole('link', { name: /Customer Retention/ }).getAttribute('aria-current')).toBe('page');
  });
});

it('every article has its own picture', () => {
  for (const { slug } of blogPosts) expect(hasDrawnCover(slug), slug).toBe(true);
});
