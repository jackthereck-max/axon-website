import { useRef } from 'react';
import { CtaBand } from '../components/Blocks';
import { NOTES, noteStatusLabel, type Note } from '../content/notes';
import { useReveal } from '../hooks/useReveal';
import { Link } from '../router/Router';
import styles from './NotesPage.module.css';

/**
 * A single note.
 *
 * Its own route, its own prerendered file, its own title and description. A
 * narrow measure, no sidebar, and the next note offered at the end so the
 * section has somewhere to go.
 */
export function NoteArticlePage({ note, reducedMotion }: { note: Note; reducedMotion: boolean }) {
  const bodyRef = useRef<HTMLElement>(null);
  useReveal(bodyRef, { reducedMotion, stagger: 0.05 });

  const index = NOTES.findIndex((item) => item.slug === note.slug);
  const next = NOTES[(index + 1) % NOTES.length];

  return (
    <>
      <article className={styles.article} data-tone="light" ref={bodyRef}>
        <div className={`${styles.articleInner} shell-narrow`}>
          <p className={styles.breadcrumb}>
            <Link to="/notes">Notes</Link>
            <span aria-hidden="true">/</span>
            <span>{note.topic}</span>
          </p>

          <h1 className={styles.articleTitle}>{note.title}</h1>

          <p className={styles.articleStandfirst}>{note.standfirst}</p>

          <p className={styles.articleMeta}>
            <span className={styles.status} data-status={note.status}>
              {noteStatusLabel[note.status]}
            </span>
            <span className={styles.minutes}>{note.minutes} min read</span>
          </p>

          <div className={styles.prose}>
            {note.body.map((paragraph) => (
              <p key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
          </div>

          {note.pull ? <p className={`serif ${styles.articlePull}`}>{note.pull}</p> : null}

          <nav className={styles.next} aria-label="Next note">
            <p className={styles.nextLabel}>Next note</p>
            <Link className={styles.nextLink} to={`/notes/${next.slug}`}>
              {next.title}
            </Link>
          </nav>
        </div>
      </article>

      <CtaBand
        heading="Follow the formula before the launch."
        body="Development updates as each stage moves, written by the founder."
        primary={{ label: 'Join early access', href: '/early-access' }}
        secondary={{ label: 'All notes', href: '/notes' }}
      />
    </>
  );
}
