import { useCallback, useEffect, useRef, useState } from 'react';
import { Wordmark } from './Wordmark';
import { brand, nav } from '../content/axonContent';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useIsCompact } from '../hooks/useMediaQuery';
import styles from './Header.module.css';

type Tone = 'dark' | 'light';

/**
 * Global header.
 *
 * Sits transparent over the hero, then takes its colour from whichever section
 * is passing beneath it. A hairline of signal blue tracks reading progress,
 * which is the one place the signal is allowed to be permanently visible.
 */
export function Header() {
  const [tone, setTone] = useState<Tone>('dark');
  const [lifted, setLifted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuRequested, setMenuRequested] = useState(false);

  const isCompact = useIsCompact();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // The menu only exists on compact layouts. Deriving this rather than closing
  // it on resize means a widened window can never leave focus trapped inside a
  // hidden dialog.
  const menuOpen = menuRequested && isCompact;

  const closeMenu = useCallback(() => setMenuRequested(false), []);

  useFocusTrap(menuRef, {
    active: menuOpen,
    onEscape: closeMenu,
    returnFocusTo: menuButtonRef,
  });

  // Take the header colour from the section currently under it. A one pixel
  // sliver at the header's lower edge decides, which keeps the switch exactly
  // where the eye expects it.
  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-tone]');
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const next = entry.target.getAttribute('data-tone');
            if (next === 'dark' || next === 'light') setTone(next);
          }
        }
      },
      { rootMargin: '-72px 0px -100% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrolled = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setLifted(scrolled > 24);
        setProgress(max > 0 ? Math.min(scrolled / max, 1) : 0);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`${styles.header} ${tone === 'light' ? 'on-light' : 'on-dark'} ${
        lifted ? styles.lifted : ''
      }`}
      data-tone-mode={tone}
    >
      <div className={`${styles.bar} shell`}>
        <a href="#top" className={styles.brand} aria-label="AXON, back to top">
          <Wordmark />
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.href}>
                <a className={styles.navLink} href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tail}>
          <p className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true" />
            {brand.statusPill}
          </p>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="axon-menu"
            /* Named here as well as labelled, because the visible text is
               dropped on the narrowest phones to keep the status pill. */
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuRequested((open) => !open)}
          >
            <span className={styles.menuIcon} data-open={menuOpen} aria-hidden="true">
              <span />
              <span />
            </span>
            <span className={styles.menuLabel}>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Reading progress. The signal, doing something useful. */}
      <div
        className={styles.progress}
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      {menuOpen ? (
        <div
          className={styles.menuScrim}
          onClick={closeMenu}
          role="presentation"
          data-testid="menu-scrim"
        />
      ) : null}

      <div
        id="axon-menu"
        ref={menuRef}
        className={styles.menu}
        data-open={menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        tabIndex={-1}
      >
        <ul className={styles.menuList}>
          {nav.map((item) => (
            <li key={item.href}>
              <a className={styles.menuLink} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.menuNote}>{brand.statusPill}</p>
      </div>
    </header>
  );
}
