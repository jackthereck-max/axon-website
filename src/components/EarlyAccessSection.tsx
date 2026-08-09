import { useRef } from 'react';
import { EmailForm } from './EmailForm';
import { Placeholder } from './Placeholder';
import { earlyAccess } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './EarlyAccessSection.module.css';

interface Props {
  reducedMotion: boolean;
}

/**
 * The conversion section.
 *
 * Everything above this is a reason to be here. Three concrete things a member
 * gets, then the form at full size.
 *
 * The social proof slot renders only when a real signup count exists. It is
 * null and must stay null until the number is real: a hardcoded count is a
 * fabricated claim, and an inflated one on a list this size is obvious anyway.
 */
export function EarlyAccessSection({ reducedMotion }: Props) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion });

  return (
    <section id="early-access" className={`section ${styles.section}`} ref={rootRef}>
      <div className="shell">
        <div className={styles.layout}>
          <div className={styles.intro}>
            <p className="eyebrow" data-reveal>
              {earlyAccess.eyebrow}
            </p>
            <h2 className={`heading ${styles.heading}`} data-reveal-text>
              {earlyAccess.heading}
            </h2>
            <p className="lede" data-reveal>
              {earlyAccess.intro}
            </p>

            <div className={styles.form} data-reveal>
              <EmailForm source="early-access" size="large" />
            </div>

            {earlyAccess.signupCount !== null ? (
              <p className={styles.count} data-reveal>
                {earlyAccess.signupCountTemplate(earlyAccess.signupCount)}
              </p>
            ) : null}
          </div>

          <ul className={styles.benefits}>
            {earlyAccess.benefits.map((benefit) => (
              <li className={styles.benefit} key={benefit.index} data-reveal>
                <p className={styles.benefitIndex} aria-hidden="true">
                  {benefit.index}
                </p>
                <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                <p className={styles.benefitBody}>
                  <Placeholder value={benefit.body} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
