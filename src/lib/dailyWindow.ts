export interface DailyCutoffCountdown {
  hours: string;
  minutes: string;
  seconds: string;
  isTomorrowWindow: boolean;
}

const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
const CUTOFF_HOUR_IST = 21;
const CUTOFF_MINUTE_IST = 30;

/**
 * Honest real-time countdown to today's 9:30 PM IST consultation batch cutoff.
 * After 9:30 PM IST, rolls over cleanly to tomorrow's 9:30 PM IST window.
 */
export function getDailyCutoffCountdown(nowMs: number = Date.now()): DailyCutoffCountdown {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const targetIst = new Date(istNow);
  targetIst.setUTCHours(CUTOFF_HOUR_IST, CUTOFF_MINUTE_IST, 0, 0);

  let isTomorrowWindow = false;
  if (targetIst.getTime() <= istNow.getTime()) {
    targetIst.setUTCDate(targetIst.getUTCDate() + 1);
    isTomorrowWindow = true;
  }

  const diffSec = Math.max(0, Math.floor((targetIst.getTime() - istNow.getTime()) / 1000));
  const hours = String(Math.floor(diffSec / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
  const seconds = String(diffSec % 60).padStart(2, '0');

  return { hours, minutes, seconds, isTomorrowWindow };
}

export const OPEN_FIRST_INTRO_EVENT = 'divine-universe:open-first-intro';

export function triggerFirstIntroModal(): void {
  window.dispatchEvent(new CustomEvent(OPEN_FIRST_INTRO_EVENT));
}
