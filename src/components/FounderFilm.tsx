import { useState } from 'react';
import { Placeholder } from './Placeholder';
import { founder } from '../content/axonContent';
import styles from './FounderFilm.module.css';

/**
 * The founder film has not been shot.
 *
 * Set these to the delivered files and the pending panel below becomes a real
 * click-to-play player with captions. Nothing else needs to change. Keep the
 * poster: it is what the visitor sees before they choose to play, and it is
 * what stops the video downloading for people who never press play.
 */
const FILM = {
  mp4: null as string | null,
  webm: null as string | null,
  poster: null as string | null,
  captions: null as string | null,
};

/**
 * Founder story film.
 *
 * Click to play, never autoplay, and the video element is not created at all
 * until the visitor asks for it, so the page never downloads a film nobody
 * watches. `preload="none"` on top of that keeps a played-then-abandoned video
 * from continuing to pull bytes.
 */
export function FounderFilm() {
  const [playing, setPlaying] = useState(false);
  const available = Boolean(FILM.mp4 ?? FILM.webm);

  if (!available) {
    return (
      <div className={styles.pending}>
        <div className={styles.pendingFrame}>
          <p className={styles.pendingHeading}>{founder.film.pendingHeading}</p>
          <p className={styles.pendingBody}>{founder.film.pendingBody}</p>
        </div>
      </div>
    );
  }

  if (!playing) {
    return (
      <div className={styles.frame}>
        {FILM.poster ? (
          <img
            className={styles.poster}
            src={FILM.poster}
            alt=""
            width={1920}
            height={1080}
            loading="lazy"
            decoding="async"
          />
        ) : null}

        <button className={styles.play} type="button" onClick={() => setPlaying(true)}>
          <span className={styles.playIcon} aria-hidden="true">
            <svg width="18" height="20" viewBox="0 0 12 14" fill="currentColor">
              <path d="M1 1.4a.6.6 0 0 1 .92-.5l9 5.6a.6.6 0 0 1 0 1l-9 5.6a.6.6 0 0 1-.92-.5V1.4Z" />
            </svg>
          </span>
          <span className={styles.playLabel}>{founder.film.playLabel}</span>
          <span className={styles.playDuration}>
            <Placeholder value={founder.film.duration} />
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- the track is
          attached below when a caption file exists; there is no film yet. */}
      <video
        className={styles.video}
        controls
        autoPlay
        playsInline
        preload="none"
        poster={FILM.poster ?? undefined}
      >
        {FILM.webm ? <source src={FILM.webm} type="video/webm" /> : null}
        {FILM.mp4 ? <source src={FILM.mp4} type="video/mp4" /> : null}
        {FILM.captions ? (
          <track kind="captions" src={FILM.captions} srcLang="en-AU" label="English" default />
        ) : null}
      </video>
    </div>
  );
}
