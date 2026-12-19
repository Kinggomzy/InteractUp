export const SITE = {
  name: 'InteractUp',
  url: 'https://interactup.in',
  tagline: 'Accelerating Potential',
  whatsapp: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0',
  whatsappBooth: 'https://chat.whatsapp.com/DP8whg5bU2RAB50nalQCEU?mode=ac_t',
  partnerWhatsapp: 'https://wa.me/918383848516',
  partnerPhone: '+91 83838 48516',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup/',
  pitchForm: 'https://forms.gle/HYiU5XBBmQqhFTzx6',
  nutrientsForm: 'https://forms.gle/HPDf9FKAobU9k91t7'
};

export const stats = [
  { value: 6000, suffix: '+', label: 'Community members', note: 'Pan-India and global' },
  { value: 45, suffix: '+', label: 'Campus chapters', note: 'Engineering, medical, law, management, commerce, arts' },
  { value: 13, suffix: '+', label: 'Specialised ecosystems', note: 'From stage fear to startups' },
  { value: 100, suffix: '%', label: 'Free to join', note: 'Student matches cost nothing' }
];

export const impactList = [
  ['Live projects', 'Field audits, research and campus drives'],
  ['National competitions', 'Case leagues and speaking showcases'],
  ['Internships and freelancing', 'Pathways aligned to your discipline'],
  ['Global meets', 'International monthly meets'],
  ['Startup lab', 'Pitching and idea testing ground'],
  ['AI and career', 'AI updates and career readiness']
];

export const pathways = [
  { who: 'Students', title: 'Leadership, careers and real execution', body: 'Build leadership and future-ready skills, sharpen your CV, prepare for interviews, join live projects, find internships and freelancing work, volunteer, and keep up with AI updates.', points: ['CV building and interview prep', 'Live projects and internships', 'Freelancing and volunteering', 'AI-update resources'], href: '/initiatives' },
  { who: 'Working professionals', title: 'Domain circles, wealth and meetups', body: 'Network online and offline in domain communities across engineering, medical, law, management, finance and tech, and join a saving and investment community.', points: ['Domain communities', 'City meetups and referrals', 'Saving and investment circle', 'Projects and freelancing'], href: '/professionals' },
  { who: 'Startups and builders', title: 'Funding, summits and a global testing ground', body: 'Get funding exposure, attend startup summits, enter pitch competitions and test your idea with an international community of builders.', points: ['Funding opportunities', 'Startup summits', 'Pitch competitions', 'International idea testing'], href: '/startup' }
];

export const faqs = [
  ['How can I practice public speaking online for free?', 'Start in the 30-second Speaker Booth, then join weekly fluency batches, Turncoat debates, extempore battles and InteractUp International meets. Everything is free.'],
  ['Can students and working professionals anywhere in the world join?', 'Yes. Alongside 45+ campus chapters in India, InteractUp International hosts online monthly global meets and open speaking cohorts across time zones.'],
  ['How does InteractUp help overcome stage fear and speaking anxiety?', 'Peer-led Connect Circles, progressive live rounds (JAM, debate, mock press, storytelling, theatre) and instant feedback on pace and filler words help you improve one step at a time.'],
  ['How can universities or companies partner with InteractUp?', 'Universities can launch a college chapter. Companies can collaborate on national events, youth engagement, market research and pan-India live audits.']
];

export const cities = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2 and 3 hubs'];

export const trackMeta: Record<string, { tag: string }> = {
  'Mystery Audit': { tag: 'Past project' },
  'Fixed Asset Audit': { tag: 'Past project' },
  'Stock Audit': { tag: 'Past project' },
  'Market & Youth Research': { tag: 'Pan-India track' },
  'Campus Activation & Youth Awareness': { tag: 'Pan-India track' },
  'Corporate Collaborations & Competitions': { tag: 'Pan-India track' }
};

export const committeeBenefits = [
  ['Official executive offer letter', 'Issued on corporate stationery when you join.'],
  ['Certificate of tenure completion', 'Includes a verifiable code.'],
  ['Letter of recommendation', 'Signed by the founders and board, based on performance.'],
  ['Executive alum guild', 'Lifetime access to the InteractUp alumni network.'],
  ['20-year board fund', 'Board share and profit endowment based on net appreciation points, tenure and conduct.'],
  ['Community fund', 'An annual pool shared at the end of tenure in proportion to contribution.']
];

export const announcements = [
  { tag: 'Active slots', title: 'Fluency chapters: Monday and Wednesday slots are open', body: 'Mrs. Shweta Shukla has 2 slots left. Batches are capped at 4 members so everyone speaks.', cta: 'Book a slot', href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
  { tag: 'Community update', title: 'Connect Circle: Bengaluru city meetup', body: 'An offline mixer for students and professionals, planned for next weekend.', cta: 'Request an invite', href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' },
  { tag: 'Milestone', title: 'InteractUp crosses 5,000 confident builders', body: '5,000 active virtual members, over 400 business-case outlines solved and 300+ students helped through stage anxiety.', cta: 'Join them', href: 'https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0' }
];

export const galleryCats = ['All', 'Leader talks', 'Debates and battles', 'Workshops and meetups'] as const;
export const galleryCat: Record<string, (typeof galleryCats)[number]> = {
  'inspire-agam.webp': 'Leader talks', 'inspire-rajeev.webp': 'Leader talks', 'cfa-talk.webp': 'Leader talks', 'volvo-talk.webp': 'Leader talks', 'paytm-talk.webp': 'Leader talks', 'darpan-talk.webp': 'Leader talks', 'bain-talk.webp': 'Leader talks',
  'speaking-battle.webp': 'Debates and battles', 'orators-arena.webp': 'Debates and battles', 'turncoat.webp': 'Debates and battles',
  'hustle-market.webp': 'Workshops and meetups', 'cv-review.webp': 'Workshops and meetups', 'meetup-bangalore.webp': 'Workshops and meetups', 'startup-scaleup.webp': 'Workshops and meetups'
};

export const immersion = {
  facts: [['2–7', 'days, flexible'], ['20+', 'students per cohort'], ['New Delhi', 'location'], ['₹3,000', 'from, per student per day']],
  cycle: [
    ['Applied simulation', 'Students make real decisions in live market and team scenarios.'],
    ['Facilitated debrief', 'External trainers review decisions, biases and team dynamics.'],
    ['360° observation', 'Leadership, composure and analytical clarity, beyond grades.'],
    ['Faculty insights', 'A qualitative cohort summary for the partner institution.']
  ],
  competencies: ['Leadership and decision-making', 'Teamwork and collaboration', 'Critical thinking and logic', 'Communication and negotiation', 'Creativity and innovation', 'Adaptability and composure', 'Entrepreneurial initiative', 'Analytical and data reasoning', 'Digital and technical fluency', 'Ethical judgement', 'Executive stage presence', 'Crisis and resource management'],
  arenas: [['Personality and leadership workshops', 'Structured sessions on presence, ownership and working with others.'], ['AdMack', 'Teams build an advertising campaign from a product brief.'], ['Business pitch', 'A structured pitch under strict time limits.'], ['Spotlight arena and creative showdown', 'High-accountability stages that reward courage and craft.']],
  credits: ['Leadership and ownership', 'Confidence and expression', 'Initiative and risk-taking', 'Emotional intelligence', 'Negotiation and tact', 'Pressure decisions', 'Team accountability'],
  market: ['Entrepreneurial opportunity spotting', 'Quantitative pricing and margins', 'Live stakeholder negotiation', 'Resource and capital optimisation', 'Customer and market discovery', 'Digital and pitch analytics']
};

export const quiz = {
  profile: ['Undergraduate student', 'Postgraduate or specialised degree', 'Early-stage founder', 'Working professional', 'Writer, actor or artist'],
  priority: ['Impromptu speaking and fluency', 'Personal branding and LinkedIn', 'Wellness, support and friendship', 'Problem-solving and case work', 'Pitching startups and funding'],
  commit: ['Weekly meetings', 'Bi-weekly workshops', 'Casual weekend sessions']
};
