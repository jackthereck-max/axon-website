import { Wordmark } from './Wordmark';
import { footer, t } from '../content/axonContent';
import styles from './Footer.module.css';

/**
 * Footer.
 *
 * Policy pages and the Instagram handle have not been supplied, so those links
 * render as marked placeholders rather than as links to nowhere. A dead link is
 * worse than an honest gap.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} on-dark`} data-tone="dark">
      <div className={`shell ${styles.inner}`}>
        <div className={styles.brand}>
          <Wordmark as="div" size="md" />
          <p className={styles.statement}>{t(footer.statement)}</p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <ul className={styles.linkList}>
            <li>
              {footer.instagram.href ? (
                <a
                  className={styles.link}
                  href={footer.instagram.href}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  {footer.instagram.label}
                </a>
              ) : (
                <span className={styles.placeholder} title="Client to supply the Instagram URL.">
                  {footer.instagram.label}
                  <span className={styles.placeholderTag}>{footer.instagram.placeholder}</span>
                </span>
              )}
            </li>

            {footer.links.map((link) => (
              <li key={link.label}>
                {link.href ? (
                  <a className={styles.link} href={link.href}>
                    {link.label}
                  </a>
                ) : (
                  <span className={styles.placeholder} title={footer.linkPendingTitle}>
                    {link.label}
                    <span className={styles.placeholderTag}>Pending</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.base}>
          <p className={styles.copyright}>{footer.copyright(year)}</p>
          <p className={styles.concept}>{footer.conceptLabel}</p>
        </div>
      </div>
    </footer>
  );
}
