import { notFound } from '../content/axonContent';
import { Link } from '../router/Router';
import styles from './UtilityPages.module.css';

/**
 * 404.
 *
 * Prerendered to dist/404.html, which Netlify serves with a real 404 status for
 * anything that does not match a file. There is no SPA catch-all: a URL that
 * does not exist should say so rather than serving the homepage with a 200.
 */
export function NotFoundPage() {
  return (
    <section className={styles.utility} data-tone="light">
      <div className={`${styles.notFoundInner} shell`}>
        <p className={styles.code} aria-hidden="true">
          {notFound.code}
        </p>
        <h1 className={`heading ${styles.utilityHeading}`}>{notFound.heading}</h1>
        <p className={`lede ${styles.utilityLede}`}>{notFound.body}</p>

        <nav className={styles.notFoundNav} aria-label="Main pages">
          <ul>
            {notFound.links.map((item) => (
              <li key={item.href}>
                <Link className={styles.notFoundLink} to={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
