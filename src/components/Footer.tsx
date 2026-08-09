import { EmailForm } from './EmailForm';
import { Wordmark } from './Wordmark';
import { footer, nav } from '../content/axonContent';
import { scrollToAnchor } from '../lib/motion';
import styles from './Footer.module.css';

/**
 * Footer.
 *
 * The third and last email capture, then the housekeeping. It also carries the
 * one line that has to appear somewhere and be impossible to argue with: the
 * pack on this site is a design study and AXON 01 is not for sale.
 *
 * The legal links are real pages, both clearly marked as awaiting review by an
 * Australian lawyer.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const onAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    scrollToAnchor(href);
    history.replaceState(null, '', href);
  };

  return (
    <footer className={styles.footer} data-tone="light">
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
              {[...nav, { label: 'FAQ', href: '#faq' }].map((item) => (
                <li key={item.href}>
                  <a
                    className={styles.link}
                    href={item.href}
                    onClick={(event) => onAnchorClick(event, item.href)}
                  >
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

        <p className={styles.note}>{footer.note}</p>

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
