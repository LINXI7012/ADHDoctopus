/**
 * Task & focus-session data model.
 *
 * Design principles baked into this model:
 *   1. One target at a time   -> a session always has a single `currentStepIndex`.
 *   2. Reward the start        -> the shell is "claimed" at StartRitual, not at Finish.
 *   3. Core game is "find a shell" -> rewards are shells/pearls, not pet-raising.
 *
 * No business logic here — only shapes and the legal state transitions.
 */

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

export type StepStatus = 'pending' | 'active' | 'done';

export interface TaskStep {
  id: string;
  /** Short instruction shown one-at-a-time on the Focus screen. */
  title: string;
  status: StepStatus;
  /** Planned focus duration for this step, in minutes. Default 25. */
  durationMinutes: number;
}

/** Default number of steps the AI breakdown produces. */
export const DEFAULT_STEP_COUNT = 3;

/** Default focus ring countdown, in minutes. */
export const DEFAULT_FOCUS_MINUTES = 25;

// ---------------------------------------------------------------------------
// Task / session lifecycle
// ---------------------------------------------------------------------------

/**
 * The lifecycle of a single task as it moves through the app's screens.
 *
 *   draft       TaskInput        — name captured, not yet broken down
 *   planned     AITaskBreakdown  — steps generated / edited, ready to start
 *   scheduled   Schedule/Timeline— reserved for a later time
 *   committed   ShellPreview/StartRitual — shell shown & "claimed" (reward-the-start)
 *   focusing    Focus            — actively working a step, ring counting down
 *   paused      Pause            — phone picked up / user took a break
 *   completed   Finish           — all steps done, shell dug out / kept
 *   abandoned   —                — left before finishing; the wave takes the shell
 */
export type TaskStatus =
  | 'draft'
  | 'planned'
  | 'scheduled'
  | 'committed'
  | 'focusing'
  | 'paused'
  | 'completed'
  | 'abandoned';

export interface Task {
  id: string;
  /** What the user said they want to do today. */
  taskName: string;
  steps: TaskStep[];
  /** Index into `steps` — the single visible target. */
  currentStepIndex: number;
  status: TaskStatus;

  /** ISO timestamp the task was created (draft). */
  createdAt: string;
  /** ISO timestamp the task is scheduled for, if `status === 'scheduled'`. */
  scheduledFor?: string;
  /** ISO timestamp the shell was claimed (StartRitual). */
  committedAt?: string;
  /** ISO timestamp all steps completed (Finish). */
  completedAt?: string;
}

// ---------------------------------------------------------------------------
// Legal state transitions
// ---------------------------------------------------------------------------

/**
 * Allowed `TaskStatus` transitions. Used to validate flow and keep navigation
 * honest. Read as: from KEY you may move to any status in its array.
 */
export const TASK_STATUS_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  draft: ['planned', 'abandoned'],
  planned: ['scheduled', 'committed', 'abandoned'],
  scheduled: ['committed', 'planned', 'abandoned'],
  committed: ['focusing', 'abandoned'],
  focusing: ['paused', 'completed', 'abandoned'],
  paused: ['focusing', 'abandoned'],
  completed: [],
  abandoned: [],
};

export function canTransition(from: TaskStatus, to: TaskStatus): boolean {
  return TASK_STATUS_TRANSITIONS[from].includes(to);
}

// ---------------------------------------------------------------------------
// Pause options (Pause screen buttons)
// ---------------------------------------------------------------------------

/** Break lengths offered on the Pause screen, in minutes. */
export const PAUSE_DURATIONS_MINUTES = [5, 15, 30] as const;
export type PauseDuration = (typeof PAUSE_DURATIONS_MINUTES)[number];
