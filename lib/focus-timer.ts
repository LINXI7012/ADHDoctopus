/**
 * Focus session elapsed-time clock.
 *
 * The Focus screen ("已开始") and its FocusLock idle screen both show the SAME
 * running timer counting up from 0:00:00. Because FocusLock is pushed on top of
 * Focus (a separate component), the session start lives in this module so both
 * screens read one source of truth instead of each keeping its own clock.
 *
 * `startFocusSession()` is called once when Focus first mounts; navigating into
 * FocusLock and back does not reset it. `resetFocusSession()` clears it when a
 * task finishes / is abandoned so the next session starts fresh at 0:00:00.
 */
import { useEffect, useState } from 'react';

let sessionStart: number | null = null;

/** Begin the elapsed clock. No-op if already running (survives FocusLock/Pause). */
export function startFocusSession() {
  if (sessionStart === null) {
    sessionStart = Date.now();
  }
}

/** Force the clock back to 0:00:00 — called when a fresh Focus session starts. */
export function restartFocusSession() {
  sessionStart = Date.now();
}

/** Clear the clock so the next session counts from zero. */
export function resetFocusSession() {
  sessionStart = null;
}

/** Milliseconds elapsed since the session started (0 if not started). */
export function getElapsedMs(): number {
  return sessionStart === null ? 0 : Date.now() - sessionStart;
}

/** Format milliseconds as H:MM:SS (e.g. 0:21:43). */
export function formatElapsed(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${h}:${pad(m)}:${pad(s)}`;
}

/**
 * Live elapsed time, re-rendering every second. Returns the H:MM:SS string.
 * Both Focus and FocusLock call this and stay in sync via the shared start.
 */
export function useElapsedTime(): string {
  const [elapsed, setElapsed] = useState(() => getElapsedMs());

  useEffect(() => {
    const id = setInterval(() => setElapsed(getElapsedMs()), 1000);
    return () => clearInterval(id);
  }, []);

  return formatElapsed(elapsed);
}
