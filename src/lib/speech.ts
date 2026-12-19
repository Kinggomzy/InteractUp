export const FILLERS = ['um', 'uh', 'umm', 'like', 'basically', 'actually', 'you know', 'sort of', 'kind of', 'i mean', 'literally', 'right'];
export type Result = { fluency: number; relevance: number; wpm: number; fillers: number; words: number; heard: boolean };

export function scoreSpeech(input: { spoken: string; topic: string; voiced: number; frames: number; duration: number }): Result {
  const spoken = input.spoken.trim();
  const words = spoken ? spoken.split(/\s+/).filter(Boolean) : [];
  const lower = ' ' + spoken.toLowerCase().replace(/[^a-z' ]/g, ' ') + ' ';
  let fillers = 0;
  for (const f of FILLERS) fillers += (lower.match(new RegExp(` ${f} `, 'g')) || []).length;
  const heard = words.length > 0;
  const voice = input.frames ? input.voiced / input.frames : 0;
  const wpm = heard ? Math.round(words.length * (60 / input.duration)) : 0;
  const key = input.topic.toLowerCase().replace(/[^a-z ]/g, '').split(' ').filter((w) => w.length > 4);
  const hit = key.filter((k) => lower.includes(k.slice(0, 5))).length;
  const relevance = heard ? Math.min(100, Math.round(45 + (hit / Math.max(1, key.length)) * 80)) : 0;
  const pace = heard ? Math.max(0, 100 - Math.abs(wpm - 140) * 0.9) : voice * 100;
  const fluency = Math.round(Math.max(8, Math.min(98, pace * 0.55 + voice * 100 * 0.3 + (heard ? Math.max(0, 15 - fillers * 3) : 8))));
  return { fluency, relevance, wpm, fillers, words: words.length, heard };
}
