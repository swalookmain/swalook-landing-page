'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FiPhone, FiCheck, FiRefreshCw } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import { validateField, submitForm } from '@/lib/formHelpers';
import {
  AW_CONVERSIONS,
  gtagAdsConversion,
  gtagEvent,
  gtagSetUserData,
  toIndiaE164,
} from '@/lib/analytics';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppHref,
  mergeAttributionFromUrl,
} from './adsConfig';
import styles from './Ads.module.css';

const FORM_ID = 'popup';
const PAGE_PATH = '/salon-software';

const initialForm = {
  mobile: '',
  name: '',
  salonName: '',
  email: '',
  company_website: '',
};

/** Only the mobile number is required; the rest are checked only when filled in. */
function validate(field, value) {
  if (field === 'mobile') return validateField('mobile', value);
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  return validateField(field, trimmed);
}

/** Esc must not dismiss the popup. */
const blockCancel = (e) => e.preventDefault();

/**
 * Lead popup for the Google Ads landing page. Opens as soon as the page loads, on
 * every load (including refreshes), and can't be dismissed until the visitor has
 * submitted the form. Only the mobile number is required; submissions go through the
 * same /api/ads-lead email flow as the other forms (formId "popup").
 */
export default function AdsLeadModal() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const dialogRef = useRef(null);
  const cardRef = useRef(null);
  const mobileRef = useRef(null);
  const formLoadedAtRef = useRef(Date.now());
  const allowCloseRef = useRef(false);
  const scrollLockRef = useRef(null);

  const unlockScroll = useCallback(() => {
    if (scrollLockRef.current === null) return;
    document.body.style.overflow = scrollLockRef.current;
    scrollLockRef.current = null;
  }, []);

  // Open straight away on mount, so it shows up as soon as the page is interactive.
  useEffect(() => {
    const dialog = dialogRef.current;

    // React's dev-mode effect re-run leaves the dialog open, so only open it once.
    if (!dialog.open) {
      formLoadedAtRef.current = Date.now();
      dialog.showModal();

      // Desktop: ready to type. Touch: skip auto-focus so the keyboard doesn't cover the form.
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        mobileRef.current.focus();
      } else {
        cardRef.current.focus({ preventScroll: true });
      }

      gtagEvent('ads_modal_view', { page_path: PAGE_PATH });
    }

    scrollLockRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return unlockScroll;
  }, [unlockScroll]);

  // The popup only closes through handleContinue. Anything else (for example a second
  // Esc press, which browsers don't let a page cancel) brings it straight back.
  const handleClosed = useCallback(() => {
    if (!allowCloseRef.current) {
      const dialog = dialogRef.current;
      if (!dialog.open) dialog.showModal();
      return;
    }
    unlockScroll();
    gtagEvent('ads_modal_close', { page_path: PAGE_PATH, method: 'done' });
  }, [unlockScroll]);

  const handleContinue = useCallback(() => {
    allowCloseRef.current = true;
    dialogRef.current.close();
  }, []);

  const handleChange = useCallback(
    (field, value) => {
      setForm((prev) => ({ ...prev, [field]: value }));
      if (touched[field]) {
        setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));
      }
    },
    [touched],
  );

  const handleBlur = useCallback(
    (field) => {
      // Don't flag an empty field just because the visitor clicked elsewhere; submit checks it.
      if (!form[field].trim()) return;
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => ({ ...prev, [field]: validate(field, form[field]) }));
    },
    [form],
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      const fields = ['mobile', 'name', 'salonName', 'email'];
      const newErrors = {};
      const allTouched = {};
      let firstInvalid = null;
      for (const field of fields) {
        const err = validate(field, form[field]);
        newErrors[field] = err;
        allTouched[field] = true;
        if (err && !firstInvalid) firstInvalid = field;
      }
      setErrors(newErrors);
      setTouched(allTouched);
      if (firstInvalid) {
        dialogRef.current.querySelector(`[name="${firstInvalid}"]`).focus();
        return;
      }

      setStatus('submitting');
      setSubmitError('');

      const payload = {
        ...form,
        ...mergeAttributionFromUrl(),
        formLoadedAt: formLoadedAtRef.current,
        landingPage: window.location.href.split('#')[0],
        formId: FORM_ID,
      };

      try {
        await submitForm('/api/ads-lead', payload, { timeoutMs: 15000 });

        gtagEvent('generate_lead', {
          page_path: PAGE_PATH,
          form_name: 'ads_inquiry',
          method: 'ads_form',
          form_id: FORM_ID,
        });

        const phoneNumber = toIndiaE164(form.mobile);
        const email = form.email.trim() || undefined;
        gtagSetUserData({ phoneNumber, email });
        gtagAdsConversion(AW_CONVERSIONS.demoForm, {
          transaction_id: `${FORM_ID}-${phoneNumber || form.mobile}`,
        });
        gtagEvent('ads_form_submit', {
          page_path: PAGE_PATH,
          form_name: 'ads_inquiry',
          form_id: FORM_ID,
        });

        setStatus('success');
      } catch (err) {
        const message = err.message || 'Something went wrong. Please try again.';
        setSubmitError(message);
        setStatus('error');
        gtagEvent('ads_form_error', {
          page_path: PAGE_PATH,
          form_name: 'ads_inquiry',
          form_id: FORM_ID,
          error_message: message.slice(0, 120),
        });
      }
    },
    [form],
  );

  const fieldClass = (field) => (errors[field] && touched[field] ? styles.fieldError : '');
  const fieldError = (field) =>
    errors[field] && touched[field] ? (
      <span className={styles.errorText} id={`${FORM_ID}-${field}-error`}>
        {errors[field]}
      </span>
    ) : null;
  const describedBy = (field) =>
    errors[field] && touched[field] ? `${FORM_ID}-${field}-error` : undefined;

  const waHref = buildWhatsAppHref(
    status === 'error' || status === 'success'
      ? { name: form.name.trim(), salonName: form.salonName.trim(), mobile: form.mobile.trim() }
      : {},
  );
  const firstName = form.name.trim().split(/\s+/)[0];
  const salon = form.salonName.trim();

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={`${FORM_ID}-title`}
      aria-describedby={`${FORM_ID}-desc`}
      onCancel={blockCancel}
      onClose={handleClosed}
    >
      <div ref={cardRef} className={styles.modalCard} tabIndex={-1}>
        {status === 'success' ? (
          <div className={styles.modalSuccess} role="status" aria-live="polite">
            <div className={styles.successIcon}>
              <FiCheck />
            </div>
            <h2 id={`${FORM_ID}-title`} className={styles.modalTitle}>
              Thank you{firstName ? `, ${firstName}` : ''}!
            </h2>
            <p id={`${FORM_ID}-desc`} className={styles.modalIntro}>
              We have your request{salon ? <> for <strong>{salon}</strong></> : null}. Our team will
              call you on <strong>{form.mobile.trim()}</strong> shortly.
            </p>
            <div className={styles.successActions}>
              <a href={PHONE_TEL} className={styles.successBtnPrimary}>
                <FiPhone aria-hidden="true" /> Call {PHONE_DISPLAY}
              </a>
              <a
                href={waHref}
                className={styles.successBtnWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" /> WhatsApp us
              </a>
            </div>
            <button
              type="button"
              className={styles.modalLater}
              onClick={handleContinue}
            >
              Continue exploring the page
            </button>
            <p className={styles.note}>Mon–Sat, 10am–7pm IST</p>
          </div>
        ) : (
          <>
            <p className={styles.eyebrow}>
              <span className={styles.pulse} aria-hidden="true" />
              Free demo for your salon
            </p>
            <h2 id={`${FORM_ID}-title`} className={styles.modalTitle}>
              Get Your Free Salon Demo
            </h2>
            <p id={`${FORM_ID}-desc`} className={styles.modalIntro}>
              Share your mobile number and our team will call you to set up a quick walkthrough.
              Everything else is optional.
            </p>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
              aria-label="Free demo request"
            >
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor={`${FORM_ID}-company-website`}>Company website</label>
                <input
                  id={`${FORM_ID}-company-website`}
                  name="company_website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  value={form.company_website}
                  onChange={(e) => handleChange('company_website', e.target.value)}
                />
              </div>

              <div className={`${styles.formGroup} ${fieldClass('mobile')}`}>
                <label htmlFor={`${FORM_ID}-mobile`}>Mobile Number *</label>
                <input
                  ref={mobileRef}
                  id={`${FORM_ID}-mobile`}
                  name="mobile"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={form.mobile}
                  onChange={(e) => handleChange('mobile', e.target.value)}
                  onBlur={() => handleBlur('mobile')}
                  placeholder="10-digit mobile number"
                  aria-required="true"
                  aria-invalid={Boolean(errors.mobile && touched.mobile)}
                  aria-describedby={describedBy('mobile')}
                />
                {fieldError('mobile')}
              </div>

              <div className={`${styles.formGroup} ${fieldClass('name')}`}>
                <label htmlFor={`${FORM_ID}-name`}>Your Name (optional)</label>
                <input
                  id={`${FORM_ID}-name`}
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  onBlur={() => handleBlur('name')}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name && touched.name)}
                  aria-describedby={describedBy('name')}
                />
                {fieldError('name')}
              </div>

              <div className={`${styles.formGroup} ${fieldClass('salonName')}`}>
                <label htmlFor={`${FORM_ID}-salon`}>Salon Name (optional)</label>
                <input
                  id={`${FORM_ID}-salon`}
                  name="salonName"
                  type="text"
                  autoComplete="organization"
                  value={form.salonName}
                  onChange={(e) => handleChange('salonName', e.target.value)}
                  onBlur={() => handleBlur('salonName')}
                  placeholder="Your salon name"
                  aria-invalid={Boolean(errors.salonName && touched.salonName)}
                  aria-describedby={describedBy('salonName')}
                />
                {fieldError('salonName')}
              </div>

              <div className={`${styles.formGroup} ${fieldClass('email')}`}>
                <label htmlFor={`${FORM_ID}-email`}>Email (optional)</label>
                <input
                  id={`${FORM_ID}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email && touched.email)}
                  aria-describedby={describedBy('email')}
                />
                {fieldError('email')}
              </div>

              <div aria-live="polite">
                {submitError ? (
                  <div className={styles.submitErrorBox}>
                    <p className={styles.submitError}>{submitError}</p>
                    <a
                      href={waHref}
                      className={styles.errorWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FaWhatsapp aria-hidden="true" /> Message us on WhatsApp instead
                    </a>
                  </div>
                ) : null}
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <FiRefreshCw aria-hidden="true" className={styles.spin} />
                    Submitting…
                  </>
                ) : (
                  'Book a Free Demo'
                )}
              </button>

              <p className={styles.note}>
                No spam. We only use your number to schedule the demo call.
              </p>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
