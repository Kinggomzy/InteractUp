export type Opportunity = { title: string; type: 'Speak' | 'Build' | 'Lead' | 'Belong'; description: string; time: string; link: string; image: string; imageAlt: string };
export const opportunities: Opportunity[] = [
  { title: 'Find Your Circle', type: 'Belong', description: 'Meet a community that fits your energy.', time: '5 min to begin', link: '/matchmaker', image: '/images/stock/talking.jpg', imageAlt: 'Students in a campus conversation circle' },
  { title: 'Speaker Booth', type: 'Speak', description: 'Practice your voice in a low-stakes room.', time: 'Practice anytime', link: '/booth', image: '/images/stock/speaker-stage.jpg', imageAlt: 'Student speaking into a microphone' },
  { title: 'Campus Showcase', type: 'Lead', description: 'Bring a student-led idea into the room.', time: 'Campus-led', link: '/campuses', image: '/images/stock/presenting.jpg', imageAlt: 'Students organising a campus event' },
  { title: 'Startup Launchpad', type: 'Build', description: 'Take an idea through its first experiment.', time: 'Explore the track', link: '/startup', image: '/images/stock/startup-table.jpg', imageAlt: 'Students collaborating on a prototype' },
  { title: 'Mind Nutrients', type: 'Belong', description: 'Find conversation, reflection and new people.', time: 'Apply to participate', link: '/nutrients', image: '/images/stock/talking.jpg', imageAlt: 'Students connecting in a campus courtyard' },
  { title: 'University Immersion', type: 'Lead', description: 'Step into a multi-day learning experience.', time: 'Institutional programme', link: '/immersion', image: '/images/stock/presenting.jpg', imageAlt: 'Students collaborating at a campus showcase' }
];
