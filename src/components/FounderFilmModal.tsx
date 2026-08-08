import { useEffect, useRef, useState, type RefObject } from 'react';
import { founderFilm, t } from '../content/axonContent';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { mediaExists } from '../lib/capabilities';
import styles from './FounderFilmModal.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
  returnFocusTo: RefObject<HTMLElement | null>;
}

const FILM = {
  poster: '/media/founder-poster.avif',
  webm: '/media/founder-film.webm',
  mp4: '/media/founder-film.mp4',
  captions: '/media/founder-film.en-au.vtt',
} as const;

/**
 * The founder film.
 *
 * Opened deliberately, never autoplayed, and this is the one place sound is
 * expected. Escape closes it, focus is trapped while it is open and returns to
 * the trigger on close.
 *
 * The film is not shot yet. Rather than a broken player, the modal shows the
 * storyboard and the draft transcript, which is what a client actually needs to
 * review at this stage.
 */
export function FounderFilmModal({ open, onClose, returnFocusTo }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [hasFilm, setHasFilm] = useState(false);

  useFocusTrap(panelRef, { active: open, onEscape: onClose, returnFocusTo });

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void mediaExists(FILM.mp4).then((exists) => {
      if (!cancelled) setHasFilm(exists);
    });
    return () => {
      cancelled = true;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.scrim} onClick={onClose} role="presentation" />

      <div
        ref={panelRef}
        className={`${styles.panel} on-dark`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="founder-film-title"
        tabIndex={-1}
      >
        <div className={styles.head}>
          <h2 id="founder-film-title" className={styles.title}>
            {founderFilm.title}
          </h2>
          <button type="button" className={styles.close} onClick={onClose}>
            Close film
          </button>
        </div>

        <div className={styles.player}>
          {hasFilm ? (
            <video
              className={styles.video}
              controls
              playsInline
              preload="metadata"
              poster={FILM.poster}
              width={1920}
              height={1080}
            >
              <source src={FILM.webm} type="video/webm" />
              <source src={FILM.mp4} type="video/mp4" />
              <track
                kind="captions"
                src={FILM.captions}
                srcLang="en-AU"
                label="English (Australia)"
                default
              />
            </video>
          ) : (
            <div className={styles.storyboard}>
              <p className={styles.storyboardHeading}>{founderFilm.missingMediaHeading}</p>
              <p className={styles.storyboardBody}>{founderFilm.missingMediaBody}</p>

              <ol className={styles.shots}>
                {founderFilm.storyboard.map((shot) => (
                  <li key={shot.time} className={styles.shot}>
                    <span className={styles.shotTime}>{shot.time}</span>
                    <span className={styles.shotText}>{shot.shot}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        <div className={styles.transcript}>
          <h3 className={styles.transcriptHeading}>{founderFilm.transcriptHeading}</h3>
          <p className={styles.transcriptNote}>{founderFilm.transcriptNote}</p>
          <p className={styles.transcriptBody} data-claim={founderFilm.transcript.status}>
            {t(founderFilm.transcript)}
          </p>
        </div>
      </div>
    </div>
  );
}
