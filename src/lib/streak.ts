export const LEVELS = [{ n: 'Newcomer', at: 0 }, { n: 'Challenger', at: 2 }, { n: 'Debater', at: 4 }, { n: 'Orator', at: 7 }, { n: 'Gold Speaker', at: 10 }];
export type StreakState = { streak: number; paused: boolean; wins: number; losses: number };
export const initialStreak: StreakState = { streak: 0, paused: false, wins: 0, losses: 0 };

export const levelFor = (streak: number) => [...LEVELS].reverse().find((l) => streak >= l.at)!;

export function applyWin(s: StreakState): { state: StreakState; message: string } {
  const streak = s.streak + 1;
  const up = LEVELS.find((l) => l.at === streak);
  const message = up && up.at > 0 ? `Level up. You are now a ${up.n} and a verified certificate with a unique ID is issued.` : s.paused ? `Journey resumed from ${s.streak}. Win streak is now ${streak}.` : `Win recorded. Streak is ${streak}.`;
  return { state: { ...s, streak, paused: false, wins: s.wins + 1 }, message };
}

export function applyLoss(s: StreakState): { state: StreakState; message: string } {
  const message = s.streak ? `Streak paused at ${s.streak}. A loss never resets your rank. Your next win resumes the journey.` : 'No streak to pause yet. Every speaker starts somewhere.';
  return { state: { ...s, paused: s.streak > 0, losses: s.losses + 1 }, message };
}
