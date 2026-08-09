import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from './Button';
import { Wordmark } from './Wordmark';
import { brand, nav } from '../content/axonContent';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useIsCompact } from '../hooks/useMediaQuery';
import { scrollToAnchor } from '../lib/motion';
import styles from './Header.module.css';

/**
 * Global header.
 *
 * Transparent over the hero, frosted glass once the page moves, and it reads
 * the section underneath it: the site travels from light into two dark rooms
 * and back, and a fixed white bar over a black product scene would undo the
 * whole effect. Sections declare themselves with `data-tone`; the header just
 * looks at whatever is currently under its own bottom edge.
 */
export function Header() {
  const [condensed, setCondensed] = useState(false);
  const [over, setOver] = useState<'light' | 'dark'>('light');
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
    // Read once per scroll burst rather than per frame: the set of dark rooms
    // does not change, only where they are.
    const darkRooms = () => document.querySelectorAll<HTMLElement>('[data-tone="dark"]');

    const measure = () => {
      frame = 0;
      setCondensed(window.scrollY > 24);

      // The line the header actually sits on, a little below its own bottom.
      const line = parseFloat(getComputedStyle(document.documentElement).fontSize) * 3;
      let dark = false;
      for (const room of darkRooms()) {
        const rect = room.getBoundingClientRect();
        if (rect.top <= line && rect.bottom >= line) {
          dark = true;
          break;
        }
      }
      setOver(dark ? 'dark' : 'light');
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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
    <header
      className={`${styles.header} ${condensed ? styles.condensed : ''}`}
      data-over={over}
      data-menu-open={menuOpen}
    >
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
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            {brand.statusBadge}
          </p>

          <span className={styles.cta}>
            <Button variant="primary" href="#early-access">
              Join early access
            </Button>
          </span>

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
          <li>
            <a className={styles.menuLink} href="#faq" onClick={(event) => onNavClick(event, '#faq')}>
              FAQ
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
