import { useRef } from 'react';
import type { LegalSection } from '../content/axonContent';
import { useReveal } from '../hooks/useReveal';
import styles from './UtilityPages.module.css';

interface LegalDocument {
  heading: string;
  lede: string;
  banner: { title: string; body: string };
  sections: readonly LegalSection[];
}

/**
 * Privacy and terms.
 *
 * Both documents share this layout. Both carry a visible draft banner written
 * in consumer-facing language, because they have not been through an Australian
 * lawyer. Neither contains a placeholder, an internal instruction or a
 * reference to a repository file: where a detail is not settled, the copy says
 * it will be published before launch.
 */
export function LegalPage({
  document: doc,
  reducedMotion,
}: {
  document: LegalDocument;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<HTMLElement>(null);
  useReveal(rootRef, { reducedMotion, stagger: 0.04 });

  return (
    <article className={styles.legal} data-tone="light" ref={rootRef}>
      <div className={`${styles.legalInner} shell-narrow`}>
        <h1 className={`heading ${styles.legalTitle}`}>{doc.heading}</h1>
        <p className={`lede ${styles.legalLede}`}>{doc.lede}</p>

        <aside className={styles.banner}>
          <p className={styles.bannerTitle}>{doc.banner.title}</p>
          <p className={styles.bannerBody}>{doc.banner.body}</p>
        </aside>

        <div className={styles.legalBody}>
          {doc.sections.map((section) => (
            <section key={section.heading} data-reveal>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
