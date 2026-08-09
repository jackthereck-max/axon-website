import { EmailForm } from './EmailForm';
import { Wordmark } from './Wordmark';
import { footer, footerNav } from '../content/axonContent';
import { Link } from '../router/Router';
import styles from './SiteFooter.module.css';

/**
 * Footer.
 *
 * The last email capture, then the housekeeping. It also carries the one line
 * that has to appear somewhere and be impossible to argue with: the pack shown
 * on this site is a design study and AXON 01 is not for sale.
 *
 * It is visually distinct from the dark chapters above it on purpose. When a
 * black section and the footer look the same, visitors stop at the black
 * section.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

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
            <p className={styles.captureLabel}>Follow the formula</p>
            <EmailForm source="footer" />
          </div>
        </div>

        <div className={styles.columns}>
          <nav className={styles.column} aria-label="Product">
            <h2 className={styles.columnHeading}>Product</h2>
            <ul>
              {footerNav.product.map((item) => (
                <li key={item.href}>
                  <Link className={styles.link} to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Brand">
            <h2 className={styles.columnHeading}>Brand</h2>
            <ul>
              {footerNav.brand.map((item) => (
                <li key={item.href}>
                  <Link className={styles.link} to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.column} aria-label="Legal and social">
            <h2 className={styles.columnHeading}>More</h2>
            <ul>
              {footerNav.legal.map((item) => (
                <li key={item.href}>
                  <Link className={styles.link} to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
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
          </nav>
        </div>

        <p className={styles.note}>{footer.note}</p>

        <div className={styles.base}>
          <p className={styles.copyright}>{footer.copyright(year)}</p>
          <p className={styles.made}>In development in Australia</p>
        </div>
      </div>
    </footer>
  );
}
