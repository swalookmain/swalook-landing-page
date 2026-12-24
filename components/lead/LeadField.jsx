import { suggestEmail } from '@/lib/formHelpers';
import styles from '../FormSection.module.css';

/* One labelled field of a request form, with its error, tick and spelling help.
   `as` can be input (default), select or textarea. */
export default function LeadField({ lead, name, label, required = false, as: Tag = 'input', children, ...rest }) {
  const id = lead.fieldId(name);
  const value = lead.form[name];
  const error = lead.errors[name];
  const good = required && !error && lead.left[name] && Boolean(value.trim());
  const better = name === 'email' && !error && lead.left.email ? suggestEmail(value) : '';
  const help = error ? `${id}-error` : better ? `${id}-better` : undefined;

  return (
    <div className={styles.formGroup}>
      <label htmlFor={id}>{label}{required && ' *'}</label>
      <Tag
        id={id}
        name={name}
        value={value}
        onChange={(e) => lead.change(name, e.target.value)}
        onBlur={lead.isChecked(name) ? () => lead.leave(name) : undefined}
        className={error ? styles.fieldError : good && !better ? styles.fieldGood : undefined}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={help}
        {...rest}
      >
        {children}
      </Tag>
      {error && <span id={`${id}-error`} className={styles.errorText}>{error}</span>}
      {better && (
        <span id={`${id}-better`} className={styles.better}>
          Did you mean{' '}
          <button type="button" onClick={() => lead.change(name, better)}>{better}</button>?
        </span>
      )}
    </div>
  );
}
