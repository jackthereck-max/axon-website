import { EmailForm } from './EmailForm';
import { Wordmark } from './Wordmark';
import { footer, nav } from '../content/axonContent';
import styles from './Footer.module.css';

/**
 * Footer.
 *
 * The third and last email capture, then the housekeeping. The legal links are
 * real pages, both clearly marked as awaiting review by an Australian lawyer.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.top}>
          <div className={styles.pitch}>
            <Wordmark as="div" size="lg" />
            <p className={styles.heading}>{footer.heading}</p>
            <p className={styles.blurb}>{footer.blurb}</p>
          </div>

          <div className={styles.capture}>
            <EmailForm source="footer" />
          </div>
        </div>

        <div className={styles.middle}>
          <nav className={styles.nav} aria-label="Footer">
            <ul className={styles.navList}>
              {nav.map((item) => (
                <li key={item.href}>
                  <a className={styles.link} href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className={styles.social}>
            {footer.social.map((item) => (
              <li key={item.label}>
                <a
                  className={styles.link}
                  href={item.href}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.base}>
          <p className={styles.copyright}>{footer.copyright(year)}</p>

          <ul className={styles.legal}>
            {footer.legal.map((item) => (
              <li key={item.label}>
                <a className={styles.link} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
