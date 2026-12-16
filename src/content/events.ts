export interface CommunityEvent {
  slug: string;
  host: string;
  title: string;
  /** ISO date, or null for a weekly gathering. */
  date: string | null;
  when: string;
  time: string;
  place: string;
  topic: string;
  summary: string;
  detail: string[];
  points?: string[];
}

/**
 * Events run by partner and neighbouring organizations that OCRSS shares with its community.
 * To add one, copy a block and change the fields. Dated events move to "Past" by themselves.
 */
export const EVENTS: CommunityEvent[] = [
  {
    slug: "chai-time-community-gathering",
    host: "MOSAIC",
    title: "Chai Time",
    date: null,
    when: "Every Tuesday",
    time: "12:30 to 2:00 PM",
    place: "5575 Boundary Road, Vancouver, V5R 2P9",
    topic: "Community",
    summary: "A cup of chai, good company and answers to your questions. No registration, just drop in.",
    detail: [
      "MOSAIC hosts this weekly gathering for refugee claimants in Vancouver. Come to meet other newcomers, ask questions and hear about services and supports in a relaxed setting.",
      "Sessions are held in Farsi and Dari, and interpretation may be available. They are open to naturalized citizens, study permit holders, open work permit holders and refugee claimants, whether you are new to Canada or have been here for a while.",
    ],
  },
  {
    slug: "bc-safe-haven-teacher-training",
    host: "AMSSA",
    title: "Trauma-informed teaching for BC Safe Haven",
    date: "2026-03-03",
    when: "March 3, 2026",
    time: "1:30 to 3:30 PM",
    place: "Online (Zoom)",
    topic: "Training",
    summary: "Training for language instructors who teach refugee claimants.",
    detail: [
      "The BC Safe Haven Resource Network invited language instructors to a session on teaching learners who come to the classroom with a history of trauma, and on building and keeping a supportive classroom.",
      "Drs. Amea Wilbur and Brianna Strumm of the University of the Fraser Valley presented the principles and strategies, followed by questions and a group activity in breakout rooms.",
    ],
  },
  {
    slug: "legal-aid-refugee-claimants-webinar",
    host: "BC Refugee Hub",
    title: "Legal aid for refugee claimants",
    date: "2026-02-23",
    when: "February 23, 2026",
    time: "1:00 to 2:30 PM",
    place: "Online (Zoom)",
    topic: "Legal",
    summary: "What legal aid covers for refugee claimants in BC, and where to turn when it does not.",
    detail: [
      "A practical session for settlement workers, health professionals and community partners who support refugee claimants in British Columbia. The speaker was Chad Gautreau of Legal Aid BC.",
    ],
    points: [
      "Eligibility and how to apply",
      "Coverage at each stage: claim, appeal, PRRA and removal",
      "Common questions from frontline workers",
      "Options when legal aid is not available, including low-cost and pro bono help",
    ],
  },
  {
    slug: "trauma-informed-leadership-training",
    host: "VAST and BC Refugee Hub",
    title: "Trauma-informed leadership and well-being at work",
    date: "2026-01-20",
    when: "January 20, 2026",
    time: "10:30 AM to 2:30 PM",
    place: "Online (Zoom)",
    topic: "Mental health",
    summary: "For coordinators, managers and directors at BC Safe Haven funded organizations.",
    detail: [
      "The BC Refugee Hub and VAST (Vancouver Association for Survivors of Torture) held this training in two parts, with a lunch break between them.",
    ],
    points: [
      "Trauma-informed practice across a whole organization",
      "Leading teams through trauma and vicarious trauma",
      "Tools for self-care, stress and coping",
      "Assessing and improving well-being at work",
    ],
  },
  {
    slug: "irpa-section-91-webinar",
    host: "AMSSA",
    title: "IRPA Section 91: information or advice?",
    date: "2026-01-16",
    when: "January 16, 2026",
    time: "10:00 AM to 12:00 PM",
    place: "Online (Zoom)",
    topic: "Legal",
    summary: "Where immigration information ends and immigration advice begins.",
    detail: [
      "Section 91 of the Immigration and Refugee Protection Act limits who may advise or represent someone on an immigration matter. In October 2024, IRCC adopted a different interpretation for salaried staff at non-profit organizations who are not paid by the client.",
      "Will Tao, founder and principal lawyer at Heron Law Offices, explained the difference between information and advice using case studies from the BC Newcomer Service Program and BC Safe Haven.",
    ],
  },
  {
    slug: "mental-health-training-workshops",
    host: "BC Refugee Hub and VAST",
    title: "Mental health crisis training workshops",
    date: "2025-03-06",
    when: "March 6, 2025",
    time: "5 hours",
    place: "Several locations in BC, and online",
    topic: "Mental health",
    summary: "Practical crisis planning for organizations that support refugee claimants.",
    detail: [
      "In-person and online workshops for frontline workers, held in the Fraser Valley, the Interior and North, Metro Vancouver and on Vancouver Island. VAST speakers covered cross-cultural support, expressive art techniques and trauma-informed practice.",
      "They were developed with VAST as part of the BC Safe Haven Resource Network, led by AMSSA and funded by the Province of British Columbia.",
    ],
  },
  {
    slug: "arrival-statistics-trends-webinar",
    host: "BC Refugee Hub",
    title: "Refugee arrivals: statistics and trends",
    date: "2024-06-18",
    when: "June 18, 2024",
    time: "10:30 AM to 12:00 PM",
    place: "Online (Zoom)",
    topic: "Research",
    summary: "Who is arriving, from where, and what that means for British Columbia.",
    detail: [
      "Held for World Refugee Day 2024, this webinar looked at arrivals and displacement from local, national and international points of view.",
      "The speakers were Michael Casasola, Senior Resettlement and Complementary Pathways Officer at UNHCR, and Jennifer York, Director of Refugee Services at ISSofBC.",
    ],
  },
];

/** Vancouver's calendar date, so an event stays current until its day has ended there. */
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Vancouver" });

export const currentEvents = () =>
  EVENTS.filter((e) => !e.date || e.date >= today()).sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""));

export const pastEvents = () =>
  EVENTS.filter((e) => e.date && e.date < today()).sort((a, b) => b.date!.localeCompare(a.date!));
