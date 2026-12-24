'use client';

import { startTransition, useOptimistic, useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import { BRANCHES } from '@/components/DemoForm';
import styles from '@/components/FormSection.module.css';
import { submitForm } from '@/lib/formHelpers';
import { gtagEvent } from '@/lib/analytics';

const QUESTIONS = [
  { name: 'branches', label: 'How many branches do you have?', options: BRANCHES },
  { name: 'currentSoftware', label: 'What do you use today?', options: ['Pen and paper', 'Excel', 'Another software', 'Nothing yet'] },
  {
    name: 'first',
    label: 'What do you want to start with?',
    many: true,
    options: ['Appointments', 'Billing', 'Bringing customers back', 'Memberships and loyalty', 'Inventory', 'Staff and attendance'],
  },
];

/* Three quick, optional questions after a trial request, so the team can prepare the account.
   `ready` is true once the request itself has arrived. */
export default function TrialSetup({ person, ready }) {
  const [answers, setAnswers] = useState({ branches: '', currentSoftware: '', first: [] });
  const [status, setStatus] = useState('idle'); // idle | sent | error
  const [view, showNow] = useOptimistic(status);
  const answered = Boolean(answers.branches || answers.currentSoftware || answers.first.length);

  const choose = ({ name, many }, option) =>
    setAnswers((was) => ({
      ...was,
      [name]: many
        ? was[name].includes(option) ? was[name].filter((x) => x !== option) : [...was[name], option]
        : option,
    }));

  const send = (e) => {
    e.preventDefault();
    startTransition(async () => {
      showNow('sent');
      try {
        const { name, salonName, phone, email } = person;
        await submitForm('/api/free-trial', { step: 'setup', name, salonName, phone, email, ...answers });
        gtagEvent('trial_setup_submit', { page_path: '/free-trial' });
        startTransition(() => setStatus('sent'));
      } catch {
        startTransition(() => setStatus('error'));
      }
    });
  };

  if (view === 'sent') {
    return (
      <p className={styles.setupDone} role="status">
        <FiCheck aria-hidden="true" /> Thank you. We will set up your trial with this in mind.
      </p>
    );
  }

  return (
    <form className={styles.setup} onSubmit={send}>
      <h3>Help us set up your trial</h3>
      <p>Three quick questions. You can skip any of them.</p>
      {QUESTIONS.map((question) => (
        <fieldset key={question.name}>
          <legend>{question.label}</legend>
          <div className={styles.chips}>
            {question.options.map((option) => (
              <label key={option} className={styles.chip}>
                <input
                  type={question.many ? 'checkbox' : 'radio'}
                  name={question.name}
                  checked={question.many ? answers[question.name].includes(option) : answers[question.name] === option}
                  onChange={() => choose(question, option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {view === 'error' && <p className={styles.failed} role="alert">That did not go through. Your trial request is safe; please try again.</p>}
      <button type="submit" className="btn btn-primary" disabled={!ready || !answered}>Send answers</button>
    </form>
  );
}
