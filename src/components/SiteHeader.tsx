import { useCallback, useEffect, useRef, useState } from 'react';
import { Wordmark } from './Wordmark';
import { brand, nav, navCta } from '../content/axonContent';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useIsCompact } from '../hooks/useMediaQuery';
import { Link } from '../router/Router';
import { usePath } from '../router/context';
import styles from './SiteHeader.module.css';

/**
 * Global header.
 *
 * Every item in the primary navigation is a route, not an in-page anchor. The
 * header is persistent across route changes, which is also what stops a dark
 * section from ever reading as the end of the document: there is always visible
 * chrome above it.
 *
 * It reads the section underneath itself. The site travels between light and
 * dark environments, and a fixed white bar sitting over a black product scene
 * would undo the whole effect. Sections declare `data-tone`; the header looks at
 * whatever is currently under its own bottom edge.
 */
export function SiteHeader() {
  const path = usePath();
  const [condensed, setCondensed] = useState(false);
  const [over, setOver] = useState<'light' | 'dark'>('light');
  // The menu is stored against the path it was opened on. A route change makes
  // the stored path stale, which closes the menu without an effect and without
  // a second render pass.
  const [menu, setMenu] = useState({ path, open: false });
  const menuRequested = menu.path === path && menu.open;
  const setMenuRequested = useCallback(
    (open: boolean | ((previous: boolean) => boolean)) => {
      setMenu((previous) => ({
        path,
        open: typeof open === 'function' ? open(previous.path === path && previous.open) : open,
      }));
    },
    [path],
  );

  const isCompact = useIsCompact();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Derived rather than stored, so a widened window can never leave focus
  // trapped inside a hidden dialog.
  const menuOpen = menuRequested && isCompact;
  const closeMenu = useCallback(() => setMenuRequested(false), [setMenuRequested]);

  useFocusTrap(menuRef, {
    active: menuOpen,
    onEscape: closeMenu,
    returnFocusTo: menuButtonRef,
  });

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      setCondensed(window.scrollY > 24);

      const line = parseFloat(getComputedStyle(document.documentElement).fontSize) * 3;
      let dark = false;
      for (const room of document.querySelectorAll<HTMLElement>('[data-tone="dark"]')) {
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
  }, [path]);

  return (
    <header className={`${styles.header} ${condensed ? styles.condensed : ''}`} data-over={over}>
      <div className={`${styles.bar} shell`}>
        <Link className={styles.brand} to="/" aria-label="AXON, home">
          <Wordmark />
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary">
          <ul className={styles.navList}>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  className={styles.navLink}
                  activeClassName={styles.navLinkActive}
                  to={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.tail}>
          <p className={styles.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            {brand.statusBadge}
          </p>

          <Link className={styles.cta} to={navCta.href}>
            {navCta.label}
          </Link>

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
              <Link
                className={styles.menuLink}
                activeClassName={styles.menuLinkActive}
                to={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link className={styles.menuLink} to="/faq" onClick={closeMenu}>
              FAQ
            </Link>
          </li>
        </ul>

        <Link className={styles.menuCta} to={navCta.href} onClick={closeMenu}>
          {navCta.label}
        </Link>
      </div>
    </header>
  );
}
