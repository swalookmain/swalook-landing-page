'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { FiCheck } from 'react-icons/fi';
import LeadField from './lead/LeadField';
import { DraftNote, SubmitArea, Trap } from './lead/LeadParts';
import ShareSwalook from './lead/ShareSwalook';
import useLeadForm from './lead/useLeadForm';
import styles from './FormSection.module.css';
import {
  AW_CONVERSIONS,
  gtagAdsConversion,
  gtagEvent,
  gtagSetUserData,
  toIndiaE164,
} from '@/lib/analytics';

// City, branches and current software are optional.
const CHECKED = ['name', 'salonName', 'mobile', 'email', 'message'];

const EMPTY = {
  name: '',
  salonName: '',
  mobile: '',
  email: '',
  city: '',
  branches: '',
  currentSoftware: '',
  message: '',
};

export const BRANCHES = ['1 Branch', '2–5 Branches', '6–15 Branches', '15+ Branches'];

/* The demo request form on /book-demo and /contact. `page` is the path reported to analytics. */
export default function DemoForm({ page, title, text }) {
  // Only once the request has really arrived.
  const onSent = useCallback((form) => {
    gtagEvent('generate_lead', {
      page_path: page,
      form_name: 'book_demo',
      method: 'contact_form',
    });
    // Google Ads enhanced conversion
    gtagSetUserData({ email: form.email, phoneNumber: toIndiaE164(form.mobile) });
    gtagAdsConversion(AW_CONVERSIONS.demoForm);
    gtagEvent('demo_form_submit');
  }, [page]);

  const lead = useLeadForm({ id: 'demo', empty: EMPTY, checked: CHECKED, endpoint: '/api/contact', onSent });
  const { form } = lead;

  if (lead.done) {
    return (
      <div ref={lead.doneRef} className={styles.successState}>
        <div role="status">
          <div className={`${styles.successIcon} ${lead.sending ? styles.sending : ''}`}><FiCheck /></div>
          <h2>Thank you, {form.name.trim().split(/\s+/)[0]}!</h2>
          <p className={styles.successLead}>
            {lead.sending ? 'Sending your' : 'We have your'} demo request for <strong>{form.salonName.trim()}</strong>.
            Our team will call you on <strong>{form.mobile.trim()}</strong> to fix a time that works for you.
          </p>
        </div>

        <div className={styles.nextSteps}>
          <h3>What happens next</h3>
          <ol>
            <li>We call you to learn about your salon.</li>
            <li>We fix a demo time that suits you.</li>
            <li>We show you how Swalook can help you get more customers and bring them back.</li>
          </ol>
        </div>

        <div className={styles.successActions}>
          <Link href="/" className="btn btn-primary">Go to Home</Link>
          <Link href="/salon-crm-features" className="btn btn-outline">Explore Salon CRM</Link>
        </div>

        <p className={styles.successNote}>
          Need to talk sooner? Call <a href="tel:+919870103761">+91 98701 03761</a>
        </p>
        <ShareSwalook />
      </div>
    );
  }

  return (
    <form className={styles.contactForm} onSubmit={lead.submit} noValidate aria-label="Book a demo">
      {title && <h2 className={styles.formTitle}>{title}</h2>}
      {text && <p className={styles.formText}>{text}</p>}
      <div className={styles.fieldRow}>
        <LeadField lead={lead} name="name" label="Name" required type="text" autoComplete="name" maxLength={120} placeholder="Your full name" />
        <LeadField lead={lead} name="salonName" label="Salon Name" required type="text" autoComplete="organization" maxLength={160} placeholder="Your salon name" />
      </div>
      <div className={styles.fieldRow}>
        <LeadField lead={lead} name="mobile" label="Phone Number" required type="tel" autoComplete="tel" maxLength={40} placeholder="+91 XXXXX XXXXX" />
        <LeadField lead={lead} name="email" label="Email" required type="email" autoComplete="email" maxLength={254} placeholder="you@salon.com" />
      </div>
      <div className={styles.fieldRow}>
        <LeadField lead={lead} name="city" label="City" type="text" autoComplete="address-level2" maxLength={80} placeholder="e.g. Bengaluru, Mumbai, Delhi" />
        <LeadField lead={lead} name="branches" label="Number of Branches" as="select">
          <option value="">Select</option>
          {BRANCHES.map((x) => <option key={x} value={x}>{x}</option>)}
        </LeadField>
      </div>
      <LeadField lead={lead} name="currentSoftware" label="Current Software" type="text" maxLength={160} placeholder="e.g. Excel or pen and paper" />
      <LeadField lead={lead} name="message" label="Message" as="textarea" rows={3} maxLength={2000} placeholder="Tell us about your salon or what you'd like to see" />
      <SubmitArea lead={lead} label="Book a Demo" />
      <DraftNote lead={lead} />
      <Trap lead={lead} />
    </form>
  );
}
