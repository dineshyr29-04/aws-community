export interface AgendaSession {
  id: string;
  timeIst: string;
  title: string;
  type: "Keynote" | "Talk" | "Workshop" | "Break" | "Expo";
  speaker: string;
  room: string;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  organization: string;
  bio: string;
}

export interface PartnerOrg {
  id: string;
  name: string;
  role: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const AGENDA_SESSIONS: AgendaSession[] = [
  {
    id: "ag-1",
    timeIst: "09:00 IST",
    title: "Registration, Welcome Kit & Snack Counter Opens",
    type: "Break",
    speaker: "Organising Team",
    room: "Main Atrium",
  },
  {
    id: "ag-2",
    timeIst: "10:00 IST",
    title: "Opening Keynote: Building Cloud-Native Systems",
    type: "Keynote",
    speaker: "Schedule TBA",
    room: "Main Auditorium",
  },
  {
    id: "ag-3",
    timeIst: "11:30 IST",
    title: "Hands-On Serverless & GenAI Architecture",
    type: "Workshop",
    speaker: "Schedule TBA",
    room: "Workshop Hall A",
  },
];

export const SPEAKERS: SpeakerProfile[] = [
  {
    id: "spk-1",
    name: "Speaker Lineup TBA",
    role: "AWS Community Speakers",
    organization: "Confirmed speakers will be published soon",
    bio: "Practicing cloud architects, AWS Community Builders, and industry engineers.",
  },
];

export const PARTNERS: PartnerOrg[] = [
  {
    id: "pt-1",
    name: "AWS Student Builder Group — Yenepoya University",
    role: "Organiser",
  },
  {
    id: "pt-2",
    name: "Yenepoya University, Deralakatte Campus",
    role: "Venue Host",
  },
];

export const FAQS: FaqEntry[] = [
  {
    id: "fq-1",
    question: "What does the ₹399 Student Pass include?",
    answer:
      "The Student Pass includes event entry, a snack kit (redeemable with your My Event snack coupon), and a goodie kit with an event ID card. Lunch is self-arranged.",
  },
  {
    id: "fq-2",
    question: "Which email should I use on KonfHub checkout?",
    answer:
      "Use the exact same verified email you signed in with on this website so your booking automatically unlocks your Welcome Pass, snack coupon, and LinkedIn poster.",
  },
  {
    id: "fq-3",
    question: "Where do I get my official entry QR code?",
    answer:
      "KonfHub sends your official entry ticket by email. Venue entry staff scan the KonfHub QR code, while snack counters scan your website food coupon.",
  },
];
