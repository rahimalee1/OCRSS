// Photos in /public/photos, each saved at several widths. credit is a record for us and is not
// shown on the site: null means a photo supplied by OCRSS, the rest are from Unsplash.
export interface LocalPhoto { w: number; h: number; widths: number[]; alt: string; focus: string; credit: string | null }

export const PHOTOS: Record<string, LocalPhoto> = {
  gathering: {"w":1200,"h":1370,"widths":[480,640,800,1200],"alt":"Three women in marigold, crimson and indigo Oromo dress under a very large tree in a park","focus":"50% 78%","credit":null},
  sisters: {"w":1200,"h":1600,"widths":[480,640,800,1200],"alt":"Three women in marigold, crimson and indigo Oromo dress, smiling arm in arm in a park","focus":"50% 62%","credit":null},
  pair: {"w":1200,"h":1600,"widths":[480,640,800,1200],"alt":"Two women in Oromo dress laughing together under a tree","focus":"50% 55%","credit":null},
  seated: {"w":1200,"h":1600,"widths":[480,640,800,1200],"alt":"Three women in Oromo dress sitting together in the shade of a park shelter","focus":"50% 55%","credit":null},
  canopy: {"w":1800,"h":1349,"widths":[480,640,800,1200,1500,1800],"alt":"Looking up into the branches of a sycamore tree","focus":"50% 40%","credit":"Peter Hoffmann"},
  support: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Two women talking across a round table in a bright office","focus":"40% 50%","credit":"Christina @ wocintechchat.com M"},
  language: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"An adult learner working through a page with a tutor","focus":"60% 50%","credit":"Monica Melton"},
  coffee: {"w":1800,"h":1200,"widths":[480,800,1200,1800],"alt":"Coffee being poured from a clay jebena into rows of small cups","focus":"50% 60%","credit":"Zeynep S."},
  jebena: {"w":1800,"h":2700,"widths":[480,640,800,1200,1800],"alt":"Coffee poured from a clay jebena into a small cup","focus":"50% 55%","credit":"Amanuel Kebede"},
  oak: {"w":1800,"h":1350,"widths":[480,640,800,1200,1500,1800],"alt":"People standing beneath one broad, spreading tree in a field","focus":"50% 60%","credit":"Janet Hermans"},
  city: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Vancouver and the North Shore mountains behind a line of trees","focus":"50% 60%","credit":"Alex"},
  guidance: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Two people working through a form together at a table","focus":"60% 50%","credit":"The Jopwell Collection"},
  study: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Three women talking on a sofa in a living room","focus":"60% 50%","credit":"Iwaria Inc."},
  picnic: {"w":1800,"h":1350,"widths":[480,640,800,1200,1800],"alt":"Friends around a picnic table in a park","focus":"50% 50%","credit":"Olek Buzunov"},
  reading: {"w":1800,"h":1198,"widths":[480,640,800,1200,1800],"alt":"A girl reading aloud from a book on a stage","focus":"46% 50%","credit":"Kabila Haile Soboka"},
  harbour: {"w":1800,"h":1202,"widths":[480,640,800,1200,1800],"alt":"The Vancouver skyline across False Creek","focus":"50% 60%","credit":"Luke Lawreszuk"},
  table: {"w":1800,"h":2397,"widths":[480,800,1200,1800],"alt":"A group gathered around a table in a park","focus":"50% 75%","credit":"Clara Dickieson"},
  portrait: {"w":1800,"h":2700,"widths":[480,640,800,1200,1800],"alt":"A young woman looking up and smiling","focus":"50% 30%","credit":"Gift Habeshaw"},
  blossom: {"w":1800,"h":2400,"widths":[480,640,800,1200,1800],"alt":"A cherry tree in bloom on the lawn of a house","focus":"60% 45%","credit":"Nataliia Kvitovska"},
  homes: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Family homes with a city skyline and snowy mountains behind them","focus":"55% 60%","credit":"Herman Mahal"},
  serving: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Hands setting out baked food on a long shared table","focus":"60% 60%","credit":"Dahlia E. Akhaine"},
  workshop: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"A younger and an older woman laughing together over a table of paints","focus":"55% 50%","credit":"Centre for Ageing Better"},
  talk: {"w":1800,"h":1200,"widths":[480,640,800,1200,1800],"alt":"Neighbours talking around an outdoor table","focus":"45% 55%","credit":"AllGo"},
};

export const photoUrl = (name: string, width = 1200) => `/photos/${name}-${Math.min(width, Math.max(...PHOTOS[name].widths))}.webp`;
