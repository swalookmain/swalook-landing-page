'use client';

import { useState } from 'react';
import { FiMail, FiPhone, FiUsers } from 'react-icons/fi';
import contactStyles from './Contact.module.css';

const CONTACT_CARDS = [
  {
    icon: <FiMail />,
    title: 'General inquiries',
    value: 'info@swalook.in',
    href: 'mailto:info@swalook.in',
  },
  {
    icon: <FiPhone />,
    title: 'Call us',
    value: '+91 98701 03761',
    href: 'tel:+919870103761',
  },
  {
    icon: <FiUsers />,
    title: 'Channel Partner',
    description: 'Want to become a channel partner? Send your profile to:',
    value: 'hr@swalook.in',
    href: 'mailto:hr@swalook.in',
  },
];

// The whole card opens the mail app / dialer. "Copy" is there for visitors whose computer has
// no default email app set up, where a mailto: link does nothing.
function ContactCard({ icon, title, description, value, href }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      // Older browsers / blocked clipboard API: fall back to a temporary textarea.
      const area = document.createElement('textarea');
      area.value = value;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand('copy');
      area.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={contactStyles.contactCard}>
      <h3>{icon}{title}</h3>
      {description && <p className={contactStyles.cardDescription}>{description}</p>}
      <p>
        <a className={`${contactStyles.contactLink} ${contactStyles.cardLink}`} href={href}>{value}</a>
      </p>
      <button type="button" className={contactStyles.copyBtn} onClick={copy} aria-label={`Copy ${value}`}>
        {copied ? 'Copied!' : 'Copy'}
      </button>
    </div>
  );
}

export default function ContactCards() {
  return (
    <section className={contactStyles.contactCards}>
      <div className={contactStyles.cardsGrid}>
        {CONTACT_CARDS.map((card) => (
          <ContactCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
