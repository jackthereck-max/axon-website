import { useRef, useState } from 'react';
import { ProductObject } from '../components/product/ProductObject';
import { thankYou } from '../content/axonContent';
import { useIsHydrated } from '../hooks/useIsHydrated';
import { Link } from '../router/Router';
import styles from './UtilityPages.module.css';

/**
 * Signup confirmation.
 *
 * Copy and share only. An earlier version generated a per-visitor referral code,
 * stored it in localStorage and hung it off the link as `?ref=`. It was removed:
 * there is no backend, so nothing could ever be attributed to that code, and a
 * link that looks like a tracked referral link while tracking nothing is a claim
 * the site cannot support.
 */
export function ThankYouPage({ reducedMotion }: { reducedMotion: boolean }) {
  const enhanced = useIsHydrated();
  const [copied, setCopied] = useState(false);
  const fieldRef = useRef<HTMLInputElement>(null);

  const link = typeof window === 'undefined' ? 'https://axon-skincare.netlify.app/' : `${window.location.origin}/`;
  const canShare = enhanced && typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked or unavailable. Select the text so one keystroke
      // copies it instead of leaving the visitor with a dead button.
      fieldRef.current?.select();
    }
  };

  const onShare = () => {
    void navigator
      .share({
        title: 'AXON',
        text: 'One step. Then get on with your day. AXON is a one-step daily face moisturiser in development.',
        url: link,
      })
      .catch(() => {
        /* The visitor dismissed the share sheet. Nothing to do. */
      });
  };

  return (
    <section className={styles.utility} data-tone="light">
      <div className={`${styles.utilityInner} shell`}>
        <div className={styles.utilityCopy}>
          <p className={styles.tick} aria-hidden="true" />
          <h1 className={`heading ${styles.utilityHeading}`}>{thankYou.heading}</h1>
          <p className={`lede ${styles.utilityLede}`}>{thankYou.body}</p>

          <section className={styles.next} aria-labelledby="next-heading">
            <h2 className={styles.blockHeading} id="next-heading">
              {thankYou.next.heading}
            </h2>
            <ol className={styles.nextList}>
              {thankYou.next.items.map((item, index) => (
                <li key={item}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.share} aria-labelledby="share-heading">
            <h2 className={styles.blockHeading} id="share-heading">
              {thankYou.share.heading}
            </h2>
            <p className={styles.shareBody}>{thankYou.share.body}</p>

            <div className={styles.shareRow}>
              <label className="visually-hidden" htmlFor="share-link">
                Link to share
              </label>
              <input
                ref={fieldRef}
                id="share-link"
                className={styles.shareInput}
                type="text"
                readOnly
                value={link}
              />
            </div>

            {/* Rendered only once hydrated: without JavaScript neither button
                can work, and the field above is selectable by hand. */}
            {enhanced ? (
              <div className={styles.shareActions}>
                <button type="button" className={styles.shareButton} onClick={onCopy}>
                  {copied ? thankYou.share.copiedLabel : thankYou.share.copyLabel}
                </button>
                {canShare ? (
                  <button type="button" className={styles.shareGhost} onClick={onShare}>
                    {thankYou.share.shareLabel}
                  </button>
                ) : null}
              </div>
            ) : null}
          </section>

          <section className={styles.explore} aria-labelledby="explore-heading">
            <h2 className={styles.blockHeading} id="explore-heading">
              {thankYou.explore.heading}
            </h2>
            <ul className={styles.exploreList}>
              {thankYou.explore.links.map((item) => (
                <li key={item.href}>
                  <Link className={styles.exploreLink} to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.utilityAside}>
          <ProductObject
            size="stage"
            tone="light"
            reducedMotion={reducedMotion}
            restY={-30}
            restX={-6}
          />
        </div>
      </div>
    </section>
  );
}
