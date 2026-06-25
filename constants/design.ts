/**
 * Design tokens lifted from the Figma file (node 40000102:*).
 *
 * These are the colors / radii / gradients that recur across the 17 screens.
 * Keeping them here means every screen reads from one source instead of
 * re-typing hex values, and the pastel "aurora" palette stays consistent.
 */

/** App background — the warm off-white used on all the light screens. */
export const BG = '#FDFEF7';

/** Pure-black surfaces (StartRitual, FocusLock, Finish). */
export const BLACK_BG = '#000000';

export const COLORS = {
  bg: BG,
  blackBg: BLACK_BG,
  ink: '#000000',
  inkSoft: '#24252C',
  grey: '#8d8d8d',
  greyLabel: '#aaaaaa',
  greySubtle: '#e0e0e0',
  cardGrey: '#ededed',
  white: '#ffffff',
  // pastel aurora stops
  pink: '#fcd0d0',
  mint: '#bbefe4',
  lilac: '#cca9c5',
  purple: '#a581c1',
  green: '#a7f1c4',
  greenSoft: '#d8f5e3',
  blue: '#c6e7f4',
  rose: '#efd3d3',
} as const;

export const RADIUS = {
  sm: 12,
  md: 15,
  lg: 20,
  xl: 28,
} as const;

/**
 * The soft top-to-bottom pastel "aurora" wash seen behind most light screens.
 * Pink (top-left) bleeding into mint / lilac / blue.
 */
export const AURORA_COLORS = ['#fbe3ea', '#e9e6f5', '#dcebf3', '#eef3e6'] as const;
export const AURORA_LOCATIONS = [0, 0.4, 0.72, 1] as const;

/** Primary action gradient (warm pink -> mint -> lilac -> purple). */
export const PRIMARY_GRADIENT = {
  colors: [
    'rgb(252,208,208)',
    'rgb(187,239,228)',
    'rgb(204,169,197)',
    'rgba(165,129,193,0.82)',
  ],
  locations: [0.149, 0.486, 0.798, 1],
} as const;
