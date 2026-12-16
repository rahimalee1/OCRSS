export interface Service {
  slug: string;
  title: string;
  photo: string;
  /** The story that goes with this service, shown at the end of its page. */
  guide: string;
  /** One line for lists. */
  short: string;
  intro: string;
  detail: string[];
  points: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "housing-support",
    guide: "blog_1",
    title: "Housing support",
    photo: "blossom",
    short: "Finding a safe, affordable home and understanding the lease.",
    intro: "We help newcomer families find a safe, affordable home as they begin their lives in Canada.",
    detail: [
      "Our settlement workers guide families through the rental process, explain what tenants can expect and what is expected of them, and connect them with subsidized housing programs where those are available.",
      "We also coordinate donated furniture and household essentials, so a new address can feel like home sooner. Families in crisis are referred to emergency shelters and transitional housing.",
    ],
    points: [
      "Help to find and secure rental housing in British Columbia",
      "Plain guidance on tenant rights, leases and talking with landlords",
      "Referrals to subsidized housing and emergency shelters",
      "Support with furnishing and settling in",
    ],
  },
  {
    slug: "orientation-for-newcomers",
    guide: "blog_2",
    title: "Orientation for newcomers",
    photo: "guidance",
    short: "Health care, school, banking, transit: how daily life here works.",
    intro: "Sessions that walk you through daily life in Canada, one practical step at a time.",
    detail: [
      "We cover what a newly arrived family needs to know: how to see a doctor, enrol children in school, use public transit, open a bank account and understand your legal rights.",
      "Each person receives a settlement plan that respects where they come from and builds the knowledge and confidence to live independently in British Columbia.",
    ],
    points: [
      "An introduction to Canadian culture, rights and responsibilities",
      "Guidance on health care, education, banking, transportation and government services",
      "One-on-one settlement plans for each family",
      "Information on legal rights, workplace standards and community resources",
    ],
  },
  {
    slug: "language-support",
    guide: "blog_3",
    title: "Language support",
    photo: "language",
    short: "Interpretation, translation and a way into English classes.",
    intro: "No one should miss out on a service because of a language gap.",
    detail: [
      "We provide interpretation and translation for medical appointments, legal consultations, school meetings and government offices.",
      "We also connect families with English as a Second Language programs, and offer our own language support to help adults and young people with everyday conversation.",
    ],
    points: [
      "Interpretation and translation for medical, legal and government appointments",
      "English learning resources and referrals to ESL programs",
      "Translation of immigration papers, school records and employment credentials",
      "Multilingual staff who know what newcomers face",
    ],
  },
  {
    slug: "cultural-lifestyle-support",
    guide: "blog_7",
    title: "Cultural lifestyle support",
    photo: "study",
    short: "Settling into a new culture without leaving your own behind.",
    intro: "Settling in does not mean leaving yourself behind. We help people do both.",
    detail: [
      "Our programs help newcomers understand Canadian social norms, workplace culture and community expectations, and make room for people to practise and share their own traditions.",
      "Through conversation events and community forums, neighbours of every background get to know one another.",
    ],
    points: [
      "Programs that bring cultures into conversation",
      "Support for keeping your cultural identity while building a Canadian life",
      "Community projects that build mutual respect",
      "Workshops on cultural differences at work, at school and in the neighbourhood",
    ],
  },
  {
    slug: "traditional-cultural-activities",
    guide: "blog_4",
    title: "Oromo culture and gatherings",
    photo: "pair",
    short: "Music, food, dance and Oromo language classes for the next generation.",
    intro: "Music, food, dance and storytelling that keep Oromo heritage alive in British Columbia.",
    detail: [
      "From cultural shows and traditional food to heritage language classes for children, these activities let people stay close to their roots while they build a life in Canada.",
      "They are open doors, too. All British Columbians are invited to learn about and celebrate the traditions of the Oromo people.",
    ],
    points: [
      "Festivals, traditional music, dance and storytelling",
      "Oromo language and heritage classes for children and youth",
      "Gatherings that hold the community together",
      "Public events that share Oromo culture with everyone",
    ],
  },
  {
    slug: "sponsorship-programs",
    guide: "blog_8",
    title: "Sponsorship programs",
    photo: "picnic",
    short: "Guidance for groups who want to sponsor a refugee family.",
    intro: "We connect refugees with sponsors, and stay with both through the arrival and after.",
    detail: [
      "We work with community groups, faith organizations and individuals who want to sponsor a refugee family. We explain the private sponsorship process, help groups form, and keep sponsors and families in touch so the welcome is ready on time.",
      "Once a family arrives, our settlement workers continue with housing, orientation, language and employment guidance.",
    ],
    points: [
      "Support with private sponsorship applications and sponsorship groups",
      "Coordination between sponsors and refugee families",
      "Orientation and settlement help after arrival",
      "Partnerships with faith groups, organizations and individuals who wish to sponsor",
    ],
  },
  {
    slug: "fundraising-programs",
    guide: "blog_6",
    title: "Fundraising programs",
    photo: "serving",
    short: "Campaigns, grants and partners that keep the programs running.",
    intro: "The programs on this site run because people and partners choose to support them.",
    detail: [
      "We organize community fundraising events, write grant proposals to government and private foundations, and build partnerships with businesses that share our values.",
      "The money raised supports programs that help refugees and newcomers settle, learn and work. We are committed to being open about how community funds are managed.",
    ],
    points: [
      "Community fundraising events and campaigns",
      "Grant applications to government and private foundations",
      "Partnerships with businesses and donors",
      "Open reporting on how funds are used",
    ],
  },
];

/** The society's purposes, summarized from its constitution. */
const PURPOSES: [title: string, text: string][] = [
  ["Settlement and housing", "Social, educational, employment and settlement services, including housing support, for refugees and immigrants of every background."],
  ["Language and information", "Interpretation, translation, information, referrals and Canadian life skills."],
  ["Newcomer orientation", "Sessions on Canadian culture, rights, responsibilities, health care, education and daily life."],
  ["Cultural understanding", "Community development and a shared understanding of Canadian multiculturalism."],
  ["Fundraising and partnerships", "Private and government support that widens opportunity for our communities."],
  ["Active participation", "Helping immigrants and refugees play a full part in Canadian society."],
  ["Community network", "Close work with associations, community organizations and settlement agencies."],
  ["Youth and families", "Workshops, leadership training, family counselling, parenting programs and youth development."],
  ["Education", "Programs, classes and learning resources in study skills, language, culture and community knowledge."],
  ["Relief of poverty", "Basic necessities and support for individuals and families in hardship."],
  ["Community well-being", "Activities for newcomers, youth, seniors and anyone who might otherwise be left out."],
  ["Sponsorship and resettlement", "Connecting refugees with sponsors, and coordinating the groups who welcome them."],
];

/** The twelve purposes under four plain headings. Every purpose appears once. */
export const PROMISES = (
  [
    ["Settling in", "Settlement and housing", "Newcomer orientation", "Sponsorship and resettlement"],
    ["Learning", "Language and information", "Education", "Youth and families"],
    ["Belonging", "Cultural understanding", "Community network", "Active participation"],
    ["Looking after each other", "Relief of poverty", "Community well-being", "Fundraising and partnerships"],
  ] as const
).map(([theme, ...titles]) => ({ theme, items: titles.map((t) => PURPOSES.find(([title]) => title === t)!) }));

export const FACTS: [number: string, label: string][] = [
  ["50+", "volunteers"],
  ["20+", "community events"],
  ["7", "programs"],
];

export const VOICES: { name: string; role: string; quote: string }[] = [
  {
    name: "Alawy Sharifa",
    role: "Founder",
    quote:
      "I founded OCRSS to create a welcoming place where refugees and newcomers could find settlement support, education, and community. Our mission is to help every family build a safe, dignified life in British Columbia. I am proud of what we have achieved together with our team and community.",
  },
  {
    name: "Fatima Abdi",
    role: "Newcomer family",
    quote:
      "When we first arrived in Canada, everything felt overwhelming. OCRSS helped us with orientation, connected us to English classes, and even helped my husband find work. They treated us like family and gave us hope for a better future.",
  },
  {
    name: "Muhammad Rahim",
    role: "Volunteer and supporter",
    quote:
      "Volunteering with OCRSS has been one of the most rewarding experiences. The organization genuinely cares about empowering newcomers through education, mentorship, and cultural connection. Their impact on the community is remarkable.",
  },
];
