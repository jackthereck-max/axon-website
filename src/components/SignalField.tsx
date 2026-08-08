import { useEffect, useImperativeHandle, useRef, type RefObject } from 'react';
import styles from './SignalField.module.css';

export interface SignalFieldHandle {
  /** 0 is pure noise, 1 is fully resolved. Driven imperatively, never by state. */
  setProgress: (value: number) => void;
}

interface Props {
  ref?: RefObject<SignalFieldHandle | null>;
  /** No animation frames at all. Renders the resolved end state once. */
  still?: boolean;
  /** Starting progress. Also the value used for the still render. */
  initialProgress?: number;
  /** Fewer lines on phones and inside small panels. */
  density?: 'low' | 'medium' | 'high';
  className?: string;
}

interface Line {
  x: number;
  y: number;
  length: number;
  angle: number;
  /** Where this line settles once the signal has passed. */
  restY: number;
  phase: number;
  speed: number;
  weight: number;
}

const DENSITY: Record<NonNullable<Props['density']>, number> = {
  low: 34,
  medium: 68,
  high: 108,
};

/**
 * The Quiet Signal motif.
 *
 * A field of fine alloy lines flickers like noise. One cool-white signal line
 * travels through it, flattens the jitter and leaves a single calm horizon.
 * This is abstract brand language. It is not a nerve, a neuron or a waveform of
 * anything measured.
 *
 * Purely decorative, so the canvas is hidden from assistive technology and
 * every message it carries is also written in the DOM.
 */
export function SignalField({
  ref,
  still = false,
  initialProgress = 0,
  density = 'medium',
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(initialProgress);

  useImperativeHandle(
    ref,
    () => ({
      setProgress: (value: number) => {
        progressRef.current = Math.min(Math.max(value, 0), 1);
      },
    }),
    [],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;
    let lines: Line[] = [];
    let frame = 0;
    let disposed = false;

    const buildLines = () => {
      const count = Math.round(
        DENSITY[density] * Math.min(1, Math.max(0.45, width / 1440)),
      );
      lines = Array.from({ length: count }, () => {
        const restY = height * (0.5 + (Math.random() - 0.5) * 0.06);
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          length: 12 + Math.random() * 108,
          angle: (Math.random() - 0.5) * 1.5,
          restY,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.4,
          weight: Math.random() < 0.16 ? 1.25 : 0.6,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLines();
    };

    const draw = (time: number) => {
      const p = progressRef.current;
      // Ease the resolve so the field calms quickly and then settles slowly.
      const settled = 1 - Math.pow(1 - p, 3);

      context.clearRect(0, 0, width, height);

      // --- Noise field -----------------------------------------------------
      for (const line of lines) {
        const flicker = still ? 0.5 : 0.5 + 0.5 * Math.sin(time * 0.001 * line.speed + line.phase);
        const jitter = (1 - settled) * flicker;

        // Lines drift toward one horizon and shed their angle as it resolves.
        const y = line.y + (line.restY - line.y) * settled;
        const angle = line.angle * (1 - settled);
        const length = line.length * (1 - settled * 0.55);
        const alpha = (0.05 + jitter * 0.3) * (1 - settled * 0.82);

        if (alpha <= 0.004) continue;

        context.beginPath();
        context.strokeStyle = `rgba(167, 175, 183, ${alpha.toFixed(3)})`;
        context.lineWidth = line.weight;
        context.moveTo(line.x, y);
        context.lineTo(line.x + Math.cos(angle) * length, y + Math.sin(angle) * length);
        context.stroke();
      }

      // --- The signal ------------------------------------------------------
      // Enters at 12% and has crossed the field by 92%, so there is a beat of
      // pure noise first and a beat of calm at the end.
      const travel = Math.min(Math.max((p - 0.12) / 0.8, 0), 1);
      if (travel > 0) {
        const head = travel * width;
        const centre = height * 0.5;
        const amplitude = (1 - settled) * height * 0.06;

        context.beginPath();
        context.lineWidth = 1.15;
        context.lineCap = 'round';

        const gradient = context.createLinearGradient(Math.max(head - 340, 0), 0, head, 0);
        gradient.addColorStop(0, 'rgba(247, 246, 242, 0)');
        gradient.addColorStop(0.55, 'rgba(247, 246, 242, 0.42)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0.95)');
        context.strokeStyle = gradient;

        const step = 6;
        for (let x = 0; x <= head; x += step) {
          const wobble =
            Math.sin(x * 0.012 + (still ? 0 : time * 0.0013)) * amplitude * (x / Math.max(head, 1));
          const y = centre + wobble;
          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();

        // A small bloom at the head while the signal is still travelling.
        if (travel < 1) {
          const glow = context.createRadialGradient(head, centre, 0, head, centre, 26);
          glow.addColorStop(0, 'rgba(111, 158, 255, 0.5)');
          glow.addColorStop(1, 'rgba(111, 158, 255, 0)');
          context.fillStyle = glow;
          context.beginPath();
          context.arc(head, centre, 26, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    resize();

    if (still) {
      draw(0);
    } else {
      const loop = (time: number) => {
        if (disposed) return;
        draw(time);
        frame = window.requestAnimationFrame(loop);
      };
      frame = window.requestAnimationFrame(loop);
    }

    const observer = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    observer.observe(canvas);

    return () => {
      disposed = true;
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [density, still]);

  return (
    <canvas
      ref={canvasRef}
      className={className ? `${styles.canvas} ${className}` : styles.canvas}
      aria-hidden="true"
      role="presentation"
    />
  );
}
