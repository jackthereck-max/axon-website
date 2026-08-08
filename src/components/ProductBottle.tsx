import {
  Component,
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { BottleStill } from './BottleStill';
import { useInViewport } from '../hooks/useInViewport';
import { useHasFinePointer, useIsMobile } from '../hooks/useMediaQuery';
import { devicePixelBudget, hasWebGL } from '../lib/capabilities';
import { setupGsap, ScrollTrigger } from '../lib/motion';
import styles from './ProductBottle.module.css';

const BottleScene = lazy(() => import('./BottleScene'));

const DEG = Math.PI / 180;
/** Cursor response is capped at 3 degrees, per the motion system. */
const MAX_TILT_DEG = 3;
/** Drag travel: 30 degrees end to end, so the pack turns rather than spins. */
const MAX_DRAG_DEG = 15;
const KEYBOARD_STEP_DEG = 5;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

interface Props {
  variant: 'hero' | 'object';
  reducedMotion: boolean;
  tone?: 'dark' | 'light';
  /** Scroll-linked camera keyframes, drag and keyboard turning. */
  interactive?: boolean;
  className?: string;
}

/**
 * The AXON pack on the page.
 *
 * Decides between the WebGL object and the static pack, owns every input that
 * can turn it, and never blocks the text around it: the canvas is code-split
 * and only mounts once its own shell is near the viewport.
 *
 * Falls back to the static pack when WebGL is missing, when the visitor asked
 * for reduced motion, and if the scene fails to load at all.
 */
export function ProductBottle({
  variant,
  reducedMotion,
  tone = 'dark',
  interactive = false,
  className,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rotationY = useRef(0);
  const tiltX = useRef(0);
  /** Drag and keyboard offset in degrees, kept apart from the scroll keyframes. */
  const manualDeg = useRef(0);
  const scrollDeg = useRef(0);

  const inView = useInViewport(rootRef, { rootMargin: '300px' });
  const finePointer = useHasFinePointer();
  const isMobile = useIsMobile();

  const [sceneFailed, setSceneFailed] = useState(false);
  const [dragging, setDragging] = useState(false);
  /** Announced value. Updated at rest, not on every pointer move. */
  const [announcedDeg, setAnnouncedDeg] = useState(0);

  // The probe result never changes within a session, so there is nothing to
  // subscribe to. The server snapshot is false: assume no WebGL until proven.
  const webgl = useSyncExternalStore(
    () => () => {},
    hasWebGL,
    () => false,
  );

  const use3d = webgl && !reducedMotion && !sceneFailed && inView;

  const applyRotation = useCallback(() => {
    rotationY.current = (scrollDeg.current + manualDeg.current) * DEG;
  }, []);

  /* --- Cursor response ---------------------------------------------------- */

  useEffect(() => {
    if (!use3d || !finePointer) return;

    const onPointerMove = (event: PointerEvent) => {
      const element = rootRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      // Clamped hard at 3 degrees. The pack acknowledges the cursor, it does
      // not follow it.
      tiltX.current = clamp(ny * MAX_TILT_DEG * 2, MAX_TILT_DEG) * DEG;

      if (variant === 'hero') {
        manualDeg.current = clamp(nx * MAX_TILT_DEG * 2, MAX_TILT_DEG);
        applyRotation();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [use3d, finePointer, variant, applyRotation]);

  /* --- Touch drift -------------------------------------------------------- */

  useEffect(() => {
    if (!use3d || finePointer || variant !== 'hero') return;

    // No gyroscope and no permission prompt. A slow controlled drift instead.
    let frame = 0;
    const start = performance.now();

    const loop = (now: number) => {
      manualDeg.current = Math.sin(((now - start) / 1000) * 0.22) * 2.2;
      applyRotation();
      frame = window.requestAnimationFrame(loop);
    };

    frame = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frame);
  }, [use3d, finePointer, variant, applyRotation]);

  /* --- Scroll keyframes --------------------------------------------------- */

  useEffect(() => {
    if (!use3d || variant !== 'object') return;

    const element = rootRef.current;
    if (!element) return;

    const gsap = setupGsap();
    const state = { turn: -14 };

    const ctx = gsap.context(() => {
      // Two deliberate keyframes across the section: the pack presents its
      // label, then turns to show the collar. It never free-spins.
      gsap.to(state, {
        turn: 16,
        ease: 'none',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1.1,
          onUpdate: () => {
            scrollDeg.current = state.turn;
            applyRotation();
          },
        },
      });
    }, element);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [use3d, variant, applyRotation]);

  /* --- Drag and keyboard -------------------------------------------------- */

  const dragState = useRef<{ pointerId: number; startX: number; startDeg: number } | null>(null);

  const onPointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    dragState.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startDeg: manualDeg.current,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }, []);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = dragState.current;
      if (!state || state.pointerId !== event.pointerId) return;

      const width = event.currentTarget.getBoundingClientRect().width || 1;
      const delta = ((event.clientX - state.startX) / width) * (MAX_DRAG_DEG * 2.6);
      manualDeg.current = clamp(state.startDeg + delta, MAX_DRAG_DEG);
      applyRotation();
    },
    [applyRotation],
  );

  const endDrag = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (dragState.current?.pointerId !== event.pointerId) return;
    dragState.current = null;
    setDragging(false);
    setAnnouncedDeg(Math.round(manualDeg.current));
  }, []);

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      manualDeg.current = clamp(manualDeg.current + direction * KEYBOARD_STEP_DEG, MAX_DRAG_DEG);
      applyRotation();
      setAnnouncedDeg(Math.round(manualDeg.current));
    },
    [applyRotation],
  );

  const controlProps =
    interactive && use3d
      ? {
          onPointerDown,
          onPointerMove,
          onPointerUp: endDrag,
          onPointerCancel: endDrag,
          onKeyDown,
          tabIndex: 0,
          role: 'slider' as const,
          'aria-label': 'Turn the AXON 01 bottle',
          'aria-valuemin': -MAX_DRAG_DEG,
          'aria-valuemax': MAX_DRAG_DEG,
          'aria-valuenow': announcedDeg,
          'aria-valuetext': `${announcedDeg} degrees. Concept packaging, shown for presentation only.`,
        }
      : {};

  return (
    <div
      ref={rootRef}
      className={[styles.stage, styles[variant], className].filter(Boolean).join(' ')}
      data-dragging={dragging}
      data-interactive={interactive && use3d}
      {...controlProps}
    >
      {/* The static pack is always in the DOM. It is the poster while the canvas
          loads and the whole answer if the canvas never arrives. */}
      <div className={styles.still} data-hidden={use3d} aria-hidden={use3d}>
        <BottleStill tone={tone} />
      </div>

      {use3d ? (
        <div className={styles.canvasLayer}>
          <SceneBoundary onFail={() => setSceneFailed(true)}>
            <Suspense fallback={null}>
              <BottleScene
                rotationY={rotationY}
                tiltX={tiltX}
                tone={tone}
                quality={isMobile ? 'low' : 'high'}
                dpr={devicePixelBudget(isMobile)}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      ) : null}
    </div>
  );
}

/**
 * A lost WebGL context or a failed chunk must degrade to the static pack, not
 * to a blank rectangle where the product should be.
 */
class SceneBoundary extends Component<
  { children: ReactNode; onFail: () => void },
  { failed: boolean }
> {
  override state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('[axon] 3D scene failed. Falling back to the static pack.', error, info);
    this.props.onFail();
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}
