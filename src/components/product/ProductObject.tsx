import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useHasFinePointer } from '../../hooks/useMediaQuery';
import styles from './ProductObject.module.css';

/**
 * The AXON pack, as a real object in three-dimensional space.
 *
 * Why CSS 3D and not WebGL
 * ------------------------
 * The original AXON pack is a rectangular prism: a block body, a block cap, an
 * alloy collar. That is six flat faces, which is exactly what CSS 3D transforms
 * describe natively and precisely. Building it here means the object genuinely
 * rotates in space, catches a moving specular highlight and can be dragged,
 * while costing no library, no shader compile, no canvas, no context loss path
 * and no second copy of the geometry for a fallback. It renders in the
 * prerendered HTML, so it is on screen at first paint instead of after a
 * three.js chunk has downloaded, which keeps it off the LCP critical path.
 *
 * A WebGL scene would buy refraction and real shadows. On a matte black object
 * with a satin finish there is very little refraction to buy.
 *
 * Motion
 * ------
 * One rAF loop writes two custom properties, `--ry` and `--rx`, on one element.
 * Everything else is a CSS transform reading them. The loop stops when the
 * object is off screen, and never starts under reduced motion.
 *
 * Accessibility
 * -------------
 * The object is decorative in the strict sense: every fact it carries is
 * written in the copy beside it, so 3D is never the only route to the
 * information. When it is interactive it also becomes a real slider: focusable,
 * arrow-key operable, with an announced value. Dragging is an enhancement on
 * top of that, not the only way in.
 */

interface Props {
  /** How large the object is allowed to be, and how it is lit. */
  size?: 'hero' | 'stage' | 'inline' | 'compact';
  tone?: 'light' | 'dark';
  /** Drag and keyboard rotation. The product page turns this on. */
  interactive?: boolean;
  /** Idle rotation with no input. On unless reduced motion says otherwise. */
  autoRotate?: boolean;
  /** Depth response to the pointer. */
  pointerLight?: boolean;
  reducedMotion?: boolean;
  /** Resting rotation, in degrees. The composition each page wants. */
  restY?: number;
  restX?: number;
  className?: string;
}

const DRAG_SENSITIVITY = 0.55;
const KEY_STEP = 12;
/** Idle rotation, degrees per second. Slow enough to notice only if you look. */
const IDLE_SPEED = 5.5;
/** The pointer moves the object a few degrees. It acknowledges, it never follows. */
const POINTER_RANGE_Y = 9;
const POINTER_RANGE_X = 5;

export function ProductObject({
  size = 'hero',
  tone = 'light',
  interactive = false,
  autoRotate = true,
  pointerLight = true,
  reducedMotion = false,
  restY = -22,
  restX = -6,
  className,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<HTMLDivElement>(null);
  const finePointer = useHasFinePointer();
  const labelId = useId();

  const [dragging, setDragging] = useState(false);
  /** Announced only at rest, not on every pointer move. */
  const [announced, setAnnounced] = useState(0);

  // Rotation is split so the three inputs never fight: idle accumulates,
  // pointer offsets, drag and keyboard set an explicit user angle.
  const idle = useRef(0);
  const pointer = useRef({ y: 0, x: 0 });
  const user = useRef({ y: 0, x: 0 });
  const rendered = useRef({ y: restY, x: restX, lx: 50, ly: 40 });

  const animate = !reducedMotion;

  /* --- The frame loop ------------------------------------------------------ */

  useEffect(() => {
    if (!animate) return;

    const object = objectRef.current;
    const root = rootRef.current;
    if (!object || !root) return;

    let frame = 0;
    let last = performance.now();
    let visible = true;

    // An object nobody can see does not need a frame budget.
    const observer =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), {
            rootMargin: '120px',
          });
    observer?.observe(root);

    const loop = (now: number) => {
      const delta = Math.min(now - last, 64) / 1000;
      last = now;

      if (visible) {
        if (autoRotate && !dragging) idle.current += IDLE_SPEED * delta;

        const targetY = restY + idle.current + pointer.current.y + user.current.y;
        const targetX = restX + pointer.current.x + user.current.x;

        // Critically damped enough to feel like mass rather than lag. Dragging
        // is tracked much more tightly, because a draggable object that trails
        // the finger feels broken.
        const ease = dragging ? 0.42 : 0.075;
        rendered.current.y += (targetY - rendered.current.y) * ease;
        rendered.current.x += (targetX - rendered.current.x) * ease;

        object.style.setProperty('--ry', `${rendered.current.y.toFixed(2)}deg`);
        object.style.setProperty('--rx', `${rendered.current.x.toFixed(2)}deg`);
      }

      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [animate, autoRotate, dragging, restX, restY]);

  /* --- Pointer light and depth --------------------------------------------- */

  useEffect(() => {
    if (!animate || !pointerLight || !finePointer) return;

    const object = objectRef.current;
    if (!object) return;

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;

        pointer.current.y = nx * POINTER_RANGE_Y * 2;
        pointer.current.x = -ny * POINTER_RANGE_X * 2;

        // The specular highlight tracks the cursor across the front face, which
        // is what sells the surface as matte rather than flat.
        object.style.setProperty('--lx', `${(50 + nx * 60).toFixed(1)}%`);
        object.style.setProperty('--ly', `${(40 + ny * 40).toFixed(1)}%`);
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [animate, pointerLight, finePointer]);

  /* --- Drag ---------------------------------------------------------------- */

  const drag = useRef<{ id: number; x: number; y: number; startY: number; startX: number } | null>(
    null,
  );

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!interactive) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;

      drag.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        startY: user.current.y,
        startX: user.current.x,
      };
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    },
    [interactive],
  );

  const onPointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;

    user.current.y = state.startY + (event.clientX - state.x) * DRAG_SENSITIVITY;
    // Vertical travel is clamped hard: tipping a bottle past its own base looks
    // like a bug, not a feature.
    user.current.x = Math.max(-24, Math.min(24, state.startX - (event.clientY - state.y) * 0.3));
  }, []);

  /** Normalised to 0-359 for the announced value. */
  const angleFrom = useCallback(
    (offset: number) => Math.round((((restY + offset) % 360) + 360) % 360),
    [restY],
  );

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (drag.current?.id !== event.pointerId) return;
      drag.current = null;
      setDragging(false);
      setAnnounced(angleFrom(user.current.y));
    },
    [angleFrom],
  );

  const onKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      const map: Record<string, [number, number]> = {
        ArrowLeft: [-KEY_STEP, 0],
        ArrowRight: [KEY_STEP, 0],
        ArrowUp: [0, KEY_STEP / 2],
        ArrowDown: [0, -KEY_STEP / 2],
      };
      const step = map[event.key];

      if (step) {
        event.preventDefault();
        user.current.y += step[0];
        user.current.x = Math.max(-24, Math.min(24, user.current.x + step[1]));
        setAnnounced(angleFrom(user.current.y));
        return;
      }

      if (event.key === 'Home') {
        event.preventDefault();
        user.current.y = 0;
        user.current.x = 0;
        idle.current = 0;
        setAnnounced(angleFrom(0));
      }
    },
    [angleFrom],
  );

  const controls = interactive
    ? {
        onPointerDown,
        onPointerMove,
        onPointerUp: endDrag,
        onPointerCancel: endDrag,
        onKeyDown,
        tabIndex: 0,
        role: 'slider' as const,
        'aria-labelledby': labelId,
        'aria-valuemin': 0,
        'aria-valuemax': 359,
        'aria-valuenow': announced,
        'aria-valuetext': `Rotated ${announced} degrees. Use the arrow keys to turn the pack, or Home to reset it.`,
      }
    : { role: 'img' as const, 'aria-labelledby': labelId };

  return (
    <div
      ref={rootRef}
      className={[styles.root, styles[size], className].filter(Boolean).join(' ')}
      /* Deliberately `data-lit`, not `data-tone`: `data-tone` marks a page
         section as a light or dark room and is what the header reads to decide
         its own colour. A dark-lit product object standing in a light section
         must not be mistaken for one. */
      data-lit={tone}
      data-dragging={dragging}
      data-interactive={interactive}
      data-static={reducedMotion}
      {...controls}
    >
      <p className="visually-hidden" id={labelId}>
        AXON 01 daily face moisturiser. A matte black rectangular pump bottle with the AXON
        wordmark in white. The packaging shown is a design study.
      </p>

      <div className={styles.scene} aria-hidden="true">
        <div
          ref={objectRef}
          className={styles.object}
          style={{ '--ry': `${restY}deg`, '--rx': `${restX}deg` } as React.CSSProperties}
        >
          {/* --- Cap: four sides and a top ------------------------------------ */}
          <div className={styles.cap}>
            <span className={`${styles.face} ${styles.capFront}`} />
            <span className={`${styles.face} ${styles.capBack}`} />
            <span className={`${styles.face} ${styles.capLeft}`} />
            <span className={`${styles.face} ${styles.capRight}`} />
            <span className={`${styles.face} ${styles.capTop}`} />
          </div>

          {/* --- Alloy collar -------------------------------------------------- */}
          <div className={styles.collar}>
            <span className={`${styles.face} ${styles.collarFront}`} />
            <span className={`${styles.face} ${styles.collarBack}`} />
            <span className={`${styles.face} ${styles.collarLeft}`} />
            <span className={`${styles.face} ${styles.collarRight}`} />
          </div>

          {/* --- Body ---------------------------------------------------------- */}
          <div className={styles.body}>
            <span className={`${styles.face} ${styles.bodyFront}`}>
              <span className={styles.label}>
                <span className={styles.mark}>AXON</span>
                <span className={styles.rule} />
                <span className={styles.index}>01</span>
                <span className={styles.descriptor}>Daily Face Moisturiser</span>
              </span>
            </span>
            <span className={`${styles.face} ${styles.bodyBack}`}>
              <span className={styles.markBack}>AXON</span>
            </span>
            <span className={`${styles.face} ${styles.bodyLeft}`} />
            <span className={`${styles.face} ${styles.bodyRight}`} />
          </div>
        </div>

        {/* Grounded, never floating. */}
        <div className={styles.shadow} />
      </div>

      {interactive ? (
        <p className={styles.hint} aria-hidden="true">
          Drag to turn
        </p>
      ) : null}
    </div>
  );
}
