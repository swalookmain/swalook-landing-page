'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import { FiMail, FiMapPin, FiPhone, FiPlus } from 'react-icons/fi';
import { gtagEvent } from '@/lib/analytics';
import BrandLogo from '@/components/BrandLogo';
import { Tool } from '@/components/aqua/parts';
import styles from './Footer.module.css';

// What floats at the end of every page: [tool, turn]
const AFLOAT = [['dryer', -12], ['polish', 14], ['lipstick', -10]];

// One long swell, twice over, so it can drift without a seam.
const SWELL = 'M0 46C180 6 330 6 520 40S850 84 1020 52S1310 75 1440 46C1620 6 1770 6 1960 40S2290 84 2460 52S2750 75 2880 46V90H0Z';
const Swell = ({ className }) => (
  <svg className={className} viewBox="0 0 2880 90" preserveAspectRatio="none" aria-hidden="true"><path d={SWELL} /></svg>
);

export default function Footer() {
  // On a phone the groups fold away once the page can open them again.
  const [folds, setFolds] = useState(false);
  const [open, setOpen] = useState(null);
  useEffect(() => setFolds(true), []);

  const linkColumns = [
    {
      title: 'Customer Management',
      links: [
        { label: 'Salon CRM', href: '/salon-crm-features' },
        { label: 'Customer Retention', href: '/customer-retention' },
        { label: 'Membership', href: '/salon-membership-software' },
        { label: 'Loyalty', href: '/salon-loyalty-program-software' },
        { label: 'Inquiry Management', href: '/salon-inquiry-management' },
      ],
    },
    {
      title: 'Daily Operations',
      links: [
        { label: 'Appointments', href: '/salon-appointment-scheduling-software' },
        { label: 'Billing and POS', href: '/salon-invoice-software' },
        { label: 'Inventory', href: '/salon-inventory-management-software' },
        { label: 'Staff and Attendance', href: '/salon-staff-attendance-software' },
        { label: 'Expenses and Purchasing', href: '/salon-expense-management-software' },
        { label: 'Analytics', href: '/salon-analytics-software' },
        { label: 'Multi Branch', href: '/multi-branch-salon-software' },
      ],
    },
    {
      title: 'Growth & Engagement',
      links: [
        { label: 'Customer Acquisition', href: '/customer-acquisition' },
        { label: 'WhatsApp Marketing', href: '/whatsapp-marketing' },
        { label: 'Salon Marketing', href: '/salon-marketing' },
      ],
    },
    {
      title: 'Product Access',
      links: [
        { label: 'Mobile App', href: '/mobile-app' },
        { label: 'Login', href: '/login', away: true },
        { label: 'Book a Demo', href: '/book-demo' },
      ],
    },
    {
      title: 'Company & Resources',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blogs', href: '/blogs' },
        { label: 'FAQs', href: '/faq' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms-conditions' },
        { label: 'Cancellation Policy', href: '/cancellation-policy' },
        { label: 'Shipping Policy', href: '/shipping-policy' },
      ],
    },
  ];

  const socialLinks = [
    { icon: <FaFacebookF />, href: '/facebook', label: 'Facebook' },
    { icon: <FaYoutube />, href: '/youtube', label: 'YouTube' },
    { icon: <FaLinkedinIn />, href: '/linkedin', label: 'LinkedIn' },
    { icon: <FaInstagram />, href: '/instagram', label: 'Instagram' },
  ];

  return (
    <footer className={styles.footer} data-folds={folds || undefined}>
      <Swell className={styles.edge} />

      <div className={styles.opening}>
        <div>
          <BrandLogo variant="onDark" className={styles.logo} />
          <p className={styles.motto}>
            <span>Manage your salon.</span> <span>Understand your customers.</span> <span>Grow your business.</span>
          </p>
        </div>
        <address className={styles.contact}>
          <a href="tel:+919870103761" className={styles.phone}>
            <FiPhone aria-hidden="true" />
            <span>+91 98701 03761</span>
          </a>
          <a href="mailto:info@swalook.in">
            <FiMail aria-hidden="true" />
            <span>info@swalook.in</span>
          </a>
          <p>
            <FiMapPin aria-hidden="true" />
            <span>Greater Noida (West), Uttar Pradesh, 201009</span>
          </p>
        </address>
      </div>

      <div className={styles.columns}>
        {linkColumns.map((column, i) => (
          <div key={column.title} className={styles.column} data-open={open === i || undefined}>
            <h3>
              <span>{column.title}</span>
              <button type="button" aria-expanded={open === i} aria-controls={`footer-links-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                {column.title}
                <FiPlus aria-hidden="true" />
              </button>
            </h3>
            <ul id={`footer-links-${i}`}>
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.away ? (
                    <a href={link.href}>{link.label}</a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={
                        link.href === '/book-demo' || link.href === '/contact'
                          ? () =>
                              gtagEvent('book_demo_click', {
                                page_path: window.location.pathname,
                                section: 'footer',
                                link_destination: link.href,
                                link_label: link.label,
                              })
                          : undefined
                      }
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* The page ends in the water the whole site is made of */}
      <div className={styles.shore} data-live="">
        <div className={styles.far}><Swell /></div>
        <div className={styles.afloat}>
          {AFLOAT.map(([name, turn], i) => <Tool key={name} name={name} style={{ '--turn': `${turn}deg`, animationDelay: `-${i * 1.7}s` }} />)}
        </div>
        <div className={styles.near}><Swell /></div>
        <div className={styles.base}>
          <p>© {new Date().getFullYear()} Swalook Global Pvt. Ltd. All rights reserved.</p>
          <ul>
            {socialLinks.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                  {social.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
