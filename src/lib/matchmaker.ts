import { quiz } from '../data/site';
export const BY_PRIORITY: Record<string, [string, string, string][]> = {
  [quiz.priority[0]]: [['Fluency and Weekend Sessions', 'Weekly certified fluency batches and impromptu debates.', '/initiatives'], ['Speak Booth', 'Practise 30 seconds at a time, free.', '/booth']],
  [quiz.priority[1]]: [['LinkedIn Personal Branding', 'Profile optimisation, reach growth and CV reviews.', '/applications'], ['Streak Arena', 'Turn wins into verified certificates.', '/streak']],
  [quiz.priority[2]]: [['Connect Circle', 'Peer circles of 10 to 12 for support and real friendships.', '/applications'], ['InteractUp Social', 'Grassroots drives that give back.', '/initiatives']],
  [quiz.priority[3]]: [['Mind Nutrients', 'Invite-only peer teaching on strategy, valuation and AI.', '/nutrients'], ['Live Projects', 'Audits and research with real clients.', '/live-projects']],
  [quiz.priority[4]]: [['Startup Launch', 'Co-founder matching and weekend pitch showcases.', '/startup'], ['Blueprint Syndicate', 'Design business models and prototypes together.', '/applications']]
};

export const picksFor = (priority: string | undefined) => (priority ? BY_PRIORITY[priority] ?? [] : []);
export const paceFor = (commit: string | undefined) => commit === quiz.commit[0] ? 'Weekly rooms, with the same people each time' : commit === quiz.commit[1] ? 'Bi-weekly workshops and panels' : 'Weekend debates and open DMs';
