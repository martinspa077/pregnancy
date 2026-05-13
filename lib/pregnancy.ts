import type { ProfileRow } from './database.types';

const PREGNANCY_DAYS = 280;
const MS_PER_DAY = 86_400_000;

function parseDateOnly(s: string | null | undefined): Date | null {
  if (!s) return null;
  const t = Date.parse(s);
  return Number.isNaN(t) ? null : new Date(t);
}

export function currentWeekFromProfile(profile: ProfileRow | null | undefined, now: Date = new Date()): number {
  if (!profile) return 4;
  if (profile.current_week_override != null) {
    return clampWeek(profile.current_week_override);
  }
  const lmp = parseDateOnly(profile.lmp);
  if (lmp) {
    const days = Math.floor((now.getTime() - lmp.getTime()) / MS_PER_DAY);
    return clampWeek(Math.floor(days / 7) + 1);
  }
  const edd = parseDateOnly(profile.edd);
  if (edd) {
    const lmpFromEdd = new Date(edd.getTime() - PREGNANCY_DAYS * MS_PER_DAY);
    const days = Math.floor((now.getTime() - lmpFromEdd.getTime()) / MS_PER_DAY);
    return clampWeek(Math.floor(days / 7) + 1);
  }
  return 4;
}

export function daysUntilDue(profile: ProfileRow | null | undefined, now: Date = new Date()): number {
  if (!profile) return 0;
  const edd = parseDateOnly(profile.edd);
  if (edd) {
    return Math.max(0, Math.ceil((edd.getTime() - now.getTime()) / MS_PER_DAY));
  }
  const lmp = parseDateOnly(profile.lmp);
  if (lmp) {
    const eddCalc = new Date(lmp.getTime() + PREGNANCY_DAYS * MS_PER_DAY);
    return Math.max(0, Math.ceil((eddCalc.getTime() - now.getTime()) / MS_PER_DAY));
  }
  return Math.max(0, (40 - currentWeekFromProfile(profile, now)) * 7);
}

function clampWeek(n: number): number {
  if (!Number.isFinite(n)) return 4;
  return Math.max(4, Math.min(40, Math.floor(n)));
}
