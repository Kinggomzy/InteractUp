import { describe, expect, it } from 'vitest';
import { scoreSpeech } from './speech';
import { LEVELS, applyLoss, applyWin, initialStreak, levelFor } from './streak';
import { estimateCohort, formatRupees } from './cohort';
import { paceFor, picksFor } from './matchmaker';
import { quiz } from '../data/site';

describe('scoreSpeech', () => {
  const base = { topic: 'Explain the internet to someone from 1950.', voiced: 60, frames: 100, duration: 30 };
  it('scores voice activity only when no transcript is available', () => {
    const r = scoreSpeech({ ...base, spoken: '' });
    expect(r.heard).toBe(false);
    expect(r.wpm).toBe(0);
    expect(r.relevance).toBe(0);
    expect(r.fluency).toBeGreaterThanOrEqual(8);
  });
  it('counts words, pace and filler words', () => {
    const spoken = Array(35).fill('word').join(' ') + ' um like basically';
    const r = scoreSpeech({ ...base, spoken });
    expect(r.words).toBe(38);
    expect(r.wpm).toBe(76);
    expect(r.fillers).toBe(3);
  });
  it('rewards on-topic speech', () => {
    const on = scoreSpeech({ ...base, spoken: 'the internet is a network that someone from 1950 could imagine' });
    const off = scoreSpeech({ ...base, spoken: 'bananas are yellow and tasty fruit for breakfast' });
    expect(on.relevance).toBeGreaterThan(off.relevance);
  });
  it('keeps scores within bounds', () => {
    const r = scoreSpeech({ ...base, spoken: Array(70).fill('internet').join(' '), voiced: 100, frames: 100 });
    for (const v of [r.fluency, r.relevance]) { expect(v).toBeGreaterThanOrEqual(0); expect(v).toBeLessThanOrEqual(100); }
  });
});

describe('streak', () => {
  it('starts as Newcomer', () => expect(levelFor(0).n).toBe('Newcomer'));
  it('levels up at each threshold', () => {
    let s = initialStreak;
    for (let i = 0; i < 4; i++) s = applyWin(s).state;
    expect(levelFor(s.streak).n).toBe('Debater');
    expect(applyWin({ ...initialStreak, streak: 1 }).message).toMatch(/Level up/);
  });
  it('pauses on a loss without resetting, then resumes', () => {
    const lost = applyLoss({ ...initialStreak, streak: 2, wins: 2 });
    expect(lost.state).toMatchObject({ streak: 2, paused: true, losses: 1 });
    const resumed = applyWin(lost.state);
    expect(resumed.state.paused).toBe(false);
    expect(resumed.message).toMatch(/Journey resumed/);
  });
  it('does not pause when there is no streak', () => expect(applyLoss(initialStreak).state.paused).toBe(false));
  it('has ascending level thresholds', () => expect(LEVELS.map((l) => l.at)).toEqual([...LEVELS.map((l) => l.at)].sort((a, b) => a - b)));
});

describe('cohort estimator', () => {
  it('multiplies students, days and the daily rate', () => expect(estimateCohort(30, 3)).toBe(270000));
  it('formats in Indian digit grouping', () => expect(formatRupees(270000)).toBe('₹2,70,000'));
});

describe('matchmaker', () => {
  it('returns two picks for every priority option', () => { for (const p of quiz.priority) expect(picksFor(p)).toHaveLength(2); });
  it('returns nothing for an unknown priority', () => { expect(picksFor('nope')).toEqual([]); expect(picksFor(undefined)).toEqual([]); });
  it('maps each time commitment to a pace', () => { expect(new Set(quiz.commit.map(paceFor)).size).toBe(quiz.commit.length); });
});
