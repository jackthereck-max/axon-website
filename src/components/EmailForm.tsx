import { useId, useRef, useState } from 'react';
import { emailForm } from '../content/axonContent';
import styles from './EmailForm.module.css';

/** The single Netlify form every capture on the site posts into. */
export const FORM_NAME = 'early-access';

/** Which form converted. Sent as a hidden field. */
export type EmailFormSource = 'hero' | 'early-access' | 'footer';

type Size = 'default' | 'large';

interface Props {
  source: EmailFormSource;
  size?: Size;
  /** Shows the "no spam" line under the field. On by default. */
  showSmallPrint?: boolean;
  /** Overrides the submit label. The hero asks for early access by name. */
  buttonLabel?: string;
  className?: string;
}

/**
 * Deliberately loose. The only email check worth doing on the client is
 * "does this look like an address", because anything stricter rejects real
 * addresses. The address is confirmed by the email actually arriving.
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Early-access email capture.
 *
 * Progressive enhancement is the whole design here. Without JavaScript this is
 * a plain HTML form that posts to Netlify and lands on /thank-you. With
 * JavaScript it validates inline, shows a busy state, posts in the background
 * and then navigates, so the visitor never watches a page reload.
 *
 * One field only. Every extra field costs conversions.
 */
export function EmailForm({
  source,
  size = 'default',
  showSmallPrint = true,
  buttonLabel,
  className,
}: Props) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const value = (inputRef.current?.value ?? '').trim();

    if (!value) {
      setError(emailForm.errors.empty);
      inputRef.current?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setError(emailForm.errors.invalid);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setBusy(true);

    try {
      // Netlify accepts the form encoded exactly as the browser would send it,
      // posted back to the page the form lives on.
      const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>);
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      window.location.assign('/thank-you');
    } catch {
      setBusy(false);
      setError(emailForm.errors.failed);
    }
  };

  return (
    <form
      className={[styles.form, size === 'large' && styles.large, className]
        .filter(Boolean)
        .join(' ')}
      name={FORM_NAME}
      method="POST"
      action="/thank-you"
      data-netlify="true"
      netlify-honeypot="company-website"
      onSubmit={handleSubmit}
      noValidate
    >
      {/* Netlify needs the form name in the body of the POST. */}
      <input type="hidden" name="form-name" value={FORM_NAME} />
      <input type="hidden" name="source" value={source} />

      {/* Honeypot. Hidden from people and from screen readers; only a bot
          fills it in, and Netlify discards anything that does. */}
      <p className="visually-hidden" aria-hidden="true">
        <label>
          Do not fill this in
          <input type="text" name="company-website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className="visually-hidden" htmlFor={inputId}>
            {emailForm.label}
          </label>
          <input
            ref={inputRef}
            id={inputId}
            className={styles.input}
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            placeholder={emailForm.placeholder}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onInput={() => error && setError(null)}
          />
        </div>

        <button className={styles.button} type="submit" disabled={busy}>
          {busy ? emailForm.buttonBusy : (buttonLabel ?? emailForm.button)}
        </button>
      </div>

      {error ? (
        <p className={styles.error} id={errorId} role="alert">
          {error}
        </p>
      ) : null}

      {showSmallPrint ? <p className={styles.smallPrint}>{emailForm.smallPrint}</p> : null}
    </form>
  );
}
