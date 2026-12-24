'use client';

import { useCallback } from 'react';
import Link from 'next/link';
import { FiCheck } from 'react-icons/fi';
import LeadField from '@/components/lead/LeadField';
import { DraftNote, SubmitArea, Trap } from '@/components/lead/LeadParts';
import ShareSwalook from '@/components/lead/ShareSwalook';
import useLeadForm from '@/components/lead/useLeadForm';
import styles from '@/components/FormSection.module.css';
import { validateField } from '@/lib/formHelpers';
import { gtagEvent } from '@/lib/analytics';
import TrialSetup from './TrialSetup';

const FIELDS = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', maxLength: 120, placeholder: 'Your full name' },
  { name: 'salonName', label: 'Salon Name', type: 'text', autoComplete: 'organization', maxLength: 160, placeholder: 'Your salon name' },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', maxLength: 40, placeholder: '+91 XXXXX XXXXX' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', maxLength: 254, placeholder: 'you@yoursalon.com' },
  { name: 'city', label: 'City', type: 'text', autoComplete: 'address-level2', maxLength: 80, placeholder: 'e.g. Bengaluru, Mumbai, Delhi' },
];

const CHECKED = FIELDS.map(({ name }) => name);
const EMPTY = { name: '', salonName: '', phone: '', email: '', city: '' };

// The shared rule treats city as optional; the trial needs it.
const check = (field, value) =>
  field === 'city' && !value.trim() ? 'City is required' : validateField(field, value);

export default function TrialForm() {
  const onSent = useCallback(() => {
    gtagEvent('start_trial', {
      page_path: '/free-trial',
      form_name: 'free_trial',
      method: 'free_trial_form',
    });
  }, []);
  const lead = useLeadForm({ id: 'trial', empty: EMPTY, checked: CHECKED, check, endpoint: '/api/free-trial', onSent });

  if (lead.done) {
    return (
      <div ref={lead.doneRef} className={styles.successState}>
        <div role="status">
          <div className={`${styles.successIcon} ${lead.sending ? styles.sending : ''}`}><FiCheck /></div>
          <h2>Thank you!</h2>
          <p className={styles.successLead}>
            {lead.sending ? 'Sending your free trial request.' : 'Your free trial request has been received.'} Check your
            email for next steps.
          </p>
        </div>
        <TrialSetup person={lead.form} ready={lead.sent} />
        <div className={styles.successActions}>
          <Link href="/" className="btn btn-outline">Go to Home</Link>
        </div>
        <ShareSwalook />
      </div>
    );
  }

  const field = (props) => <LeadField key={props.name} lead={lead} required {...props} />;

  return (
    <form className={styles.contactForm} onSubmit={lead.submit} noValidate aria-label="Start a free trial">
      <h2 className={styles.formTitle}>Create Your Free Trial Account</h2>
      {FIELDS.slice(0, 2).map(field)}
      <div className={styles.fieldRow}>{FIELDS.slice(2, 4).map(field)}</div>
      {field(FIELDS[4])}
      <SubmitArea lead={lead} label="Start Free Trial" />
      <p className={styles.formNote}>No payment is required.</p>
      <DraftNote lead={lead} />
      <Trap lead={lead} />
    </form>
  );
}
