import { useId, useRef, useState } from 'react';
import { Button } from './Button';
import { SignalField, type SignalFieldHandle } from './SignalField';
import { earlyAccess, t } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './EarlyAccessSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * Deliberately shaped like a real email address, not a strict specification.
 * The prototype validates only enough to give honest feedback.
 */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Early access.
 *
 * The form validates, responds and looks finished, and it sends nothing
 * anywhere. There is no endpoint, no storage and no third-party script,
 * because collecting real addresses needs a privacy notice, a consent record
 * and an unsubscribe mechanism that do not exist yet.
 */
export function EarlyAccessSection({ reducedMotion }: Props) {
  const ref = useRef<HTMLElement>(null);
  const fieldRef = useRef<SignalFieldHandle>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const errorId = `${inputId}-error`;

  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useReveal(ref, { reducedMotion, stagger: 0.07 });

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // Nothing leaves the browser. This is the whole point of the prototype.
    event.preventDefault();

    const trimmed = value.trim();

    if (!trimmed) {
      setError(earlyAccess.errors.empty);
      inputRef.current?.focus();
      return;
    }

    if (!EMAIL.test(trimmed)) {
      setError(earlyAccess.errors.invalid);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setDone(true);
    fieldRef.current?.setProgress(1);
  };

  const reset = () => {
    setDone(false);
    setValue('');
    setError(null);
    window.requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <section
      ref={ref}
      id="early-access"
      className={`section on-dark ${styles.section}`}
      data-tone="dark"
      aria-labelledby="early-access-heading"
    >
      <div className={styles.field} aria-hidden="true">
        <SignalField
          ref={fieldRef}
          density="low"
          initialProgress={0.82}
          still={reducedMotion}
        />
      </div>

      <div className={`shell ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="early-access-heading" className={`heading ${styles.headline}`} data-reveal>
            {t(earlyAccess.headline)}
          </h2>
          <p className={`lede ${styles.body}`} data-reveal>
            {t(earlyAccess.body)}
          </p>
        </div>

        <div className={styles.formArea} data-reveal>
          {done ? (
            <div className={styles.success} role="status">
              <p className={styles.successHeading}>{earlyAccess.successHeading}</p>
              <p className={styles.successBody}>{earlyAccess.successBody}</p>
              <Button variant="quiet" onClick={reset}>
                {earlyAccess.successReset}
              </Button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={onSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.fieldGroup}>
                  <label className={styles.label} htmlFor={inputId}>
                    {earlyAccess.fieldLabel}
                  </label>
                  <input
                    ref={inputRef}
                    id={inputId}
                    className={styles.input}
                    type="email"
                    name="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={earlyAccess.placeholder}
                    value={value}
                    onChange={(event) => {
                      setValue(event.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                  />
                </div>

                <Button type="submit">{earlyAccess.button}</Button>
              </div>

              {error ? (
                <p id={errorId} className={styles.error} role="alert">
                  {error}
                </p>
              ) : null}

              <p className={styles.consent}>{earlyAccess.consent}</p>
            </form>
          )}

          <p className={styles.prototypeNote}>
            <span className={styles.noteDot} aria-hidden="true" />
            {earlyAccess.prototypeNote}
          </p>
        </div>
      </div>
    </section>
  );
}
