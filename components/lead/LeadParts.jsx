import { WHATSAPP_LINK } from '@/lib/salon-copy';
import styles from '../FormSection.module.css';

/* A field people never see. Programs that fill in every box give themselves away. */
export function Trap({ lead }) {
  return (
    <div className={styles.trap} aria-hidden="true">
      <label htmlFor={lead.fieldId('company_website')}>Leave this empty</label>
      <input
        id={lead.fieldId('company_website')}
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        onChange={(e) => { lead.trap.current = e.target.value; }}
      />
    </div>
  );
}

/* Says that the typing is kept, and lets the visitor remove it. */
export function DraftNote({ lead }) {
  if (lead.draft === 'none') return null;
  return (
    <p className={styles.draft}>
      <span>{lead.draft === 'restored' ? 'We kept what you typed last time.' : 'Saved on this device as you type.'}</span>
      <button type="button" onClick={lead.clear}>Clear form</button>
    </p>
  );
}

export function SubmitArea({ lead, label }) {
  return (
    <>
      {lead.failed && (
        <div ref={lead.failRef} className={styles.failed} role="alert">
          <p>{lead.reason}</p>
          <p>
            Or reach us on <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a> or{' '}
            <a href="tel:+919870103761">+91 98701 03761</a>.
          </p>
        </div>
      )}
      <button type="submit" className={styles.submitBtn}>{lead.failed ? 'Try again' : label}</button>
    </>
  );
}
