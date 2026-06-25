/**
 * Central route registry for the app.
 *
 * The bottom Tab bar exposes only 3 destinations (Home / Timeline / Inventory).
 * Every other screen is reached via `router.push(...)` on top of the tab stack.
 *
 * Keep these constants in sync with the file structure under `app/`.
 * `app/(tabs)/*`   -> tab screens
 * `app/*`          -> pushed (stack) screens
 *
 * Typed routes are enabled (see app.json -> experiments.typedRoutes), so these
 * string literals are validated against the real file tree at build time.
 */

export const ROUTES = {
  // --- Tabs ---
  HOME: '/',
  TIMELINE: '/timeline',
  INVENTORY: '/inventory',

  // --- "Find a Shell" core flow ---
  TASK_INPUT: '/task-input',
  AI_TASK_BREAKDOWN: '/ai-task-breakdown',
  SHELL_PREVIEW: '/shell-preview',
  START_RITUAL: '/start-ritual',
  FOCUS: '/focus',
  FOCUS_LOCK: '/focus-lock', // 息屏倒计时 (Focus 的锁屏态)
  PAUSE: '/pause',
  PAUSE_REASON: '/pause-reason', // 退出任务时确认理由 (Pause 的 abandon 路径)
  SHELL_LOST: '/shell-lost', // 贝壳被海浪冲走 (abandon 反馈)
  FINISH: '/finish',

  // --- Scheduling (Schedule 的展开：预约 -> 步骤 -> 签订) ---
  SCHEDULE: '/schedule',
  SCHEDULE_STEPS: '/schedule-steps',
  SCHEDULE_CONFIRM: '/schedule-confirm',

  // --- Inventory ---
  INVENTORY_DRESSUP: '/inventory-dressup', // 去装扮 / 我的背包
} as const;

export type RouteValue = (typeof ROUTES)[keyof typeof ROUTES];

/**
 * The "Find a Shell" core flow, in order. Used for documentation and for any
 * future linear-progress UI. Navigation itself is still explicit per screen.
 *
 * TaskInput -> AITaskBreakdown -> ShellPreview -> StartRitual -> Focus -> Finish
 *                                                                  |
 *                                                                  +-> Pause -> PauseReason -> ShellLost -> Home
 */
export const FOCUS_FLOW: RouteValue[] = [
  ROUTES.TASK_INPUT,
  ROUTES.AI_TASK_BREAKDOWN,
  ROUTES.SHELL_PREVIEW,
  ROUTES.START_RITUAL,
  ROUTES.FOCUS,
  ROUTES.FINISH,
];
