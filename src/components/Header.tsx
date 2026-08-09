import { useCallback, useEffect, useRef, useState } from 'react';
import { Wordmark } from './Wordmark';
import { brand, nav } from '../content/axonContent';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useIsCompact } from '../hooks/useMediaQuery';
import { scrollToAnchor } from '../lib/motion';
import styles from './Header.module.css';

/**
 * Global header.
 *
 * Sits transparent over the hero and condenses once the visitor scrolls: less
 * height, a blurred background and a hairline underneath, so the nav stays
 * legible over content without ever being a solid bar over the hero.
 */
export function Header() {
  const [condensed, setCondensed] = useState(false);
  const [menuRequested, setMenuRequested] = useState(false);

  const isCompact = useIsCompact();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // The menu only exists on compact layouts. Deriving this rather than closing
  // it on resize means a widened window can never leave focus trapped in a
  // hidden dialog.
  const menuOpen = menuRequested && isCompact;
  const closeMenu = useCallback(() => setMenuRequested(false), []);

  useFocusTrap(menuRef, {
    active: menuOpen,
    onEscape: closeMenu,
    returnFocusTo: menuButtonRef,
  });

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setCondensed(window.scrollY > 32);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    closeMenu();
    scrollToAnchor(href);
    history.replaceState(null, '', href);
  };

  return (
    <header className={`${styles.header} ${condensed ? styles.condensed : ''}`}>
      <div className={`${styles.bar} shell`}>
        <a className={styles.brand} href="#top" aria-label="AXON, back to top">
          <Wordmark />
        </a>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  className={styles.navLink}
                  href={item.href}
                  onClick={(event) => onNavClick(event, item.href)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tail}>
          <p className={styles.badge}>
            <span className={styles.badgeDot} aria-hidden="true" />
            {brand.statusBadge}
          </p>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="axon-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuRequested((open) => !open)}
          >
            <span className={styles.menuIcon} data-open={menuOpen} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? <div className={styles.scrim} onClick={closeMenu} role="presentation" /> : null}

      <div
        id="axon-menu"
        ref={menuRef}
        className={styles.menu}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
        tabIndex={-1}
      >
        <ul className={styles.menuList}>
          {nav.map((item) => (
            <li key={item.href}>
              <a
                className={styles.menuLink}
                href={item.href}
                onClick={(event) => onNavClick(event, item.href)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
