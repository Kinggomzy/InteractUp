// Photos from Unsplash (free to use under the Unsplash License), stored in /public/images/stock.
const p = (f: string) => `/images/stock/${f}.jpg`;
export const photo = {
  speakerCrowd: { src: p('speaker-crowd'), alt: 'A speaker addressing a crowd' },
  speakerStage: { src: p('speaker-stage'), alt: 'A woman speaking into a microphone on stage' },
  speakerTheatre: { src: p('speaker-theatre'), alt: 'A speaker presenting to a theatre audience' },
  presenting: { src: p('presenting'), alt: 'A man presenting to colleagues in a brick-walled workspace' },
  studentsMeeting: { src: p('students-meeting'), alt: 'Students meeting around a table' },
  studentHand: { src: p('student-hand'), alt: 'A student raising their hand in class' },
  startupTable: { src: p('startup-table'), alt: 'A team working at a table with pens and notes' },
  startupGroup: { src: p('startup-group'), alt: 'A group of people in a meeting' },
  audience: { src: p('audience'), alt: 'An audience seated in a room' },
  panel: { src: p('panel'), alt: 'A panel discussion with speakers and audience' },
  standingRoom: { src: p('standing-room'), alt: 'People talking at a networking event' },
  stageSilhouette: { src: p('stage-silhouette'), alt: 'Silhouettes of three performers on stage' },
  curtain: { src: p('curtain'), alt: 'A red theatre curtain' },
  indiaGate: { src: p('india-gate'), alt: 'India Gate in New Delhi under a pink sky' },
  humayun: { src: p('humayun'), alt: "Humayun's Tomb in Delhi at sunrise" },
  laughing: { src: p('laughing'), alt: 'Two women talking and laughing' },
  talking: { src: p('talking'), alt: 'People talking beside a table' },
  laptopWomen: { src: p('laptop-women'), alt: 'Two women collaborating at a laptop' },
  painting: { src: p('painting'), alt: 'People gesturing during a creative workshop' },
  meetingRoom: { src: p('meeting-room'), alt: 'People meeting in a room' }
};
export const slugPhoto: Record<string, { src: string; alt: string }> = {
  immersion: photo.indiaGate, booth: photo.speakerCrowd, gallery: photo.audience, streak: photo.speakerStage, matchmaker: photo.talking,
  announcements: photo.panel, committee: photo.studentsMeeting, startup: photo.startupGroup, nutrients: photo.meetingRoom, impact: photo.presenting,
  'live-projects': photo.laptopWomen, applications: photo.studentHand, professionals: photo.standingRoom
};
export const initiativePhoto: Record<string, { src: string; alt: string }> = {
  'Core Student Community': photo.studentsMeeting, 'InteractUp Professionals': photo.panel, 'Fluency & Weekend Sessions': photo.speakerStage,
  'Mind Nutrients': photo.meetingRoom, 'Live Projects': photo.laptopWomen, InspireTalk: photo.speakerCrowd, 'Theatre Group': photo.stageSilhouette,
  'LinkedIn Personal Branding': photo.presenting, 'Blueprint Syndicate': photo.startupTable, 'Start-Up Group': photo.startupGroup,
  'Connect Circle': photo.laughing, 'InteractUp Social': photo.painting, 'InteractUp International': photo.talking
};

/** Responsive WebP candidates generated next to each stock JPG (-640, -1000, -1400). */
import { url } from '../lib/url';
export const srcset = (src: string) => { const b = url(src.replace(/\.jpg$/, '')); return `${b}-640.webp 640w, ${b}-1000.webp 1000w, ${b}-1400.webp 1400w`; };
