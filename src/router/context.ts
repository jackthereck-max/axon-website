import { createContext, useContext } from 'react';

/**
 * Router context and the hooks that read it.
 *
 * Split from Router.tsx so that file exports only components, which is what
 * lets fast refresh work on it during development.
 */

export interface RouterValue {
  path: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
  /** True while a view transition is animating. */
  navigating: boolean;
}

export const RouterContext = createContext<RouterValue | null>(null);

export function useRouter(): RouterValue {
  const value = useContext(RouterContext);
  if (!value) throw new Error('useRouter must be used inside <Router>.');
  return value;
}

/** Just the path, which is all any page here needs. */
export function usePath(): string {
  return useRouter().path;
}

/** Trailing slashes removed, query and hash dropped. `/` stays `/`. */
export function normalise(path: string): string {
  if (!path) return '/';
  const clean = path.split('#')[0].split('?')[0];
  if (clean.length > 1 && clean.endsWith('/')) return clean.slice(0, -1);
  return clean || '/';
}

/** The path the app should render for, given the URL it was served at. */
export function currentPath(): string {
  if (typeof window === 'undefined') return '/';
  return normalise(window.location.pathname);
}
