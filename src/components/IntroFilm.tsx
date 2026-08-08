import { useCallback, useEffect, useRef, useState } from 'react';
import { SignalField, type SignalFieldHandle } from './SignalField';
import { BottleStill } from './BottleStill';
import { Wordmark } from './Wordmark';
import { intro } from '../content/axonContent';
import { mediaExists } from '../lib/capabilities';
import styles from './IntroFilm.module.css';

interface Props {
  onFinish: () => void;
}

/** Storyboard beats, as a fraction of the total runtime. */
const BEAT_SIGNAL = 0.2;
const BEAT_OBJECT = 0.52;
const BEAT_COPY = 0.74;

const VIDEO = {
  poster: '/media/intro-poster.avif',
  webm: '/media/intro-desktop.webm',
  mp4: '/media/intro-desktop.mp4',
} as const;

/**
 * The opening film.
 *
 * Near-black noise, one signal crossing and quieting the field, the pack
 * resolving in light, then the line and a cue that hands control to the page.
 * Runs once, under ten seconds, and can be skipped from the first frame.
 *
 * The commissioned cut is not shot yet, so this plays as a real-time canvas
 * sequence. If the video files listed in ASSET-REPLACEMENT.md are dropped into
 * `public/media`, this component uses them instead: muted, inline, with a
 * poster, and with failed autoplay falling straight back to the canvas.
 */
export function IntroFilm({ onFinish }: Props) {
  const fieldRef = useRef<SignalFieldHandle>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const finished = useRef(false);

  const [phase, setPhase] = useState<'noise' | 'signal' | 'object' | 'copy'>('noise');
  const [leaving, setLeaving] = useState(false);
  const [useVideo, setUseVideo] = useState(false);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);
    // Let the fade play out before the intro leaves the tree.
    window.setTimeout(onFinish, 520);
  }, [onFinish]);

  /* --- Optional commissioned cut ------------------------------------------ */

  useEffect(() => {
    let cancelled = false;
    void mediaExists(VIDEO.mp4).then((exists) => {
      if (!cancelled && exists) setUseVideo(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Autoplay is muted or it does not happen. If the browser still refuses, the
  // canvas sequence carries the scene rather than leaving a frozen poster.
  useEffect(() => {
    if (!useVideo) return;
    const video = videoRef.current;
    if (!video) return;

    void video.play().catch(() => setUseVideo(false));
  }, [useVideo]);

  /* --- Canvas timeline ---------------------------------------------------- */

  useEffect(() => {
    if (useVideo) return;

    let frame = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const t = Math.min((now - start) / intro.durationMs, 1);
      fieldRef.current?.setProgress(t);

      if (t >= BEAT_COPY) setPhase('copy');
      else if (t >= BEAT_OBJECT) setPhase('object');
      else if (t >= BEAT_SIGNAL) setPhase('signal');

      if (t >= 1) {
        finish();
        return;
      }
      frame = window.requestAnimationFrame(loop);
    };

    frame = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frame);
  }, [useVideo, finish]);

  // Animation frames stop in a background tab, and a video that never fires
  // `ended` would leave the visitor stuck behind the intro. The wall clock
  // always releases the page, whatever the frame loop is doing.
  useEffect(() => {
    const failsafe = window.setTimeout(finish, intro.durationMs + 4000);
    return () => window.clearTimeout(failsafe);
  }, [finish]);

  /* --- Access ------------------------------------------------------------- */

  useEffect(() => {
    skipRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
    };
  }, [finish]);

  return (
    <div
      className={styles.film}
      data-leaving={leaving}
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="AXON opening sequence"
    >
      <div className={styles.stage}>
        {useVideo ? (
          <video
            ref={videoRef}
            className={styles.video}
            poster={VIDEO.poster}
            muted
            playsInline
            autoPlay
            preload="metadata"
            width={1920}
            height={1080}
            onEnded={finish}
            aria-hidden="true"
          >
            <source src={VIDEO.webm} type="video/webm" />
            <source src={VIDEO.mp4} type="video/mp4" />
          </video>
        ) : (
          <>
            <SignalField ref={fieldRef} density="high" className={styles.field} />
            <div className={styles.object} aria-hidden="true">
              <BottleStill tone="dark" />
            </div>
          </>
        )}

        <div className={styles.copy}>
          <Wordmark as="div" size="lg" />
          <p className={styles.line}>{intro.line.copy}</p>
        </div>
      </div>

      <div className={styles.controls}>
        <button ref={skipRef} type="button" className={styles.skip} onClick={finish}>
          {intro.skip}
        </button>
      </div>
    </div>
  );
}
