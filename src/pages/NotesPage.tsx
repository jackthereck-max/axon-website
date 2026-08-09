import { useRef } from 'react';
import { CtaBand } from '../components/Blocks';
import { PageIntro } from '../components/PageIntro';
import { ProductObject } from '../components/product/ProductObject';
import { NOTES, noteStatusLabel, notesIntro } from '../content/notes';
import { useReveal } from '../hooks/useReveal';
import { Link } from '../router/Router';
import styles from './NotesPage.module.css';

/**
 * The notes index.
 *
 * Editorial rather than a card grid, and each entry is a real route with its
 * own prerendered HTML file. No note carries a date: real dates are not
 * available, and a fabricated publishing date on a development journal is the
 * kind of small invention that makes everything around it untrustworthy. They
 * carry a status instead, which is true and more useful.
 */
export function NotesPage({ reducedMotion }: { reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.06 });

  return (
    <>
      <PageIntro
        eyebrow={notesIntro.eyebrow}
        heading={notesIntro.heading}
        subcopy={notesIntro.intro}
      />

      <section className={`section ${styles.index}`} data-tone="light" ref={bodyRef}>
        {/* A drifting object behind the list, so the editorial page still has
            something of the product in it. */}
        <div className={styles.drift} aria-hidden="true">
          <ProductObject
            size="inline"
            tone="light"
            reducedMotion={reducedMotion}
            pointerLight={false}
            restY={38}
            restX={-8}
          />
        </div>

        <div className={`${styles.inner} shell`}>
          <ol className={styles.list}>
            {NOTES.map((note, index) => (
              <li className={styles.item} key={note.slug} data-reveal>
                <Link className={styles.link} to={`/notes/${note.slug}`}>
                  <span className={styles.meta}>
                    <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
                    <span className={styles.topic}>{note.topic}</span>
                    <span className={styles.status} data-status={note.status}>
                      {noteStatusLabel[note.status]}
                    </span>
                    <span className={styles.minutes}>{note.minutes} min</span>
                  </span>

                  <h2 className={styles.title}>{note.title}</h2>
                  <p className={styles.standfirst}>{note.standfirst}</p>

                  <span className={styles.more} aria-hidden="true">
                    Read the note
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        heading="Follow the formula before the launch."
        body="Notes go out to the development list as they are published."
        primary={{ label: 'Join early access', href: '/early-access' }}
        secondary={{ label: 'See the development process', href: '/development' }}
      />
    </>
  );
}
