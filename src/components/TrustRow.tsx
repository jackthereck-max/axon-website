import { Placeholder } from './Placeholder';
import { trust } from '../content/axonContent';
import styles from './TrustRow.module.css';

/**
 * Trust row.
 *
 * Letterspaced small caps, no badges, no certification marks. Two of the three
 * statements are not yet confirmed and carry a visible placeholder next to
 * them, because an unverified trust signal is the worst kind to publish.
 */
export function TrustRow() {
  return (
    <section className={styles.trust} aria-label="What we can say today">
      <div className="shell">
        <ul className={styles.list}>
          {trust.map((item) => (
            <li className={styles.item} key={item.label}>
              <span className={styles.label}>{item.label}</span>
              {item.pending ? (
                <span className={styles.pending}>
                  <Placeholder value={item.pending} />
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
