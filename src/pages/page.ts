import '../styles/page.css';

/**
 * Shared entry for the static pages.
 *
 * Its only job is to pull in the stylesheet and mark the document as scripted,
 * which is what reveals the progressive-enhancement-only controls. Everything
 * these pages actually say is in their HTML.
 */
document.documentElement.classList.add('js');
