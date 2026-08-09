import { renderToString } from 'react-dom/server';
import App from './app/App';
import './styles/globals.css';

/**
 * Build-time render.
 *
 * Called once by scripts/prerender.mjs to turn the homepage into static HTML.
 * There is no server at runtime: the output is a plain file on Netlify's CDN.
 */
export function render(): string {
  return renderToString(<App />);
}
