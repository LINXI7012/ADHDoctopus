/**
 * Inventory & reward data model.
 *
 * The core reward is finding shells. Pearls and growth-unlocks are secondary.
 * The octopus cosmetics (hat / eyes / sounds / light color) are *unlocks*,
 * not a creature to be raised — keep that framing.
 */

// ---------------------------------------------------------------------------
// Shells & currency (the rewards)
// ---------------------------------------------------------------------------

export type ShellKind = 'common' | 'blue' | 'pearl';

export interface ShellCounts {
  common: number;
  blue: number;
  pearl: number;
}

// ---------------------------------------------------------------------------
// Growth unlocks (octopus cosmetics)
// ---------------------------------------------------------------------------

export type UnlockCategory = 'hat' | 'eyes' | 'sound' | 'lightColor';

export interface UnlockItem {
  id: string;
  category: UnlockCategory;
  label: string;
  unlocked: boolean;
}

// ---------------------------------------------------------------------------
// Aggregate inventory
// ---------------------------------------------------------------------------

export interface Inventory {
  shells: ShellCounts;
  unlocks: UnlockItem[];
  /** Consecutive days with a completed task — shown on Finish. */
  streakDays: number;
}

/** A fresh, empty inventory. */
export const EMPTY_INVENTORY: Inventory = {
  shells: { common: 0, blue: 0, pearl: 0 },
  unlocks: [],
  streakDays: 0,
};
