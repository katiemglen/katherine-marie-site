/* Content for the "History & Culture of Thailand" section on the Thailand 2027 trip page. */

export interface HistoryEra {
  id: string;
  emoji: string;
  name: string;
  years: string;
  headline: string;
  body: string;
  highlights: string[];
}

export interface CultureItem {
  emoji: string;
  title: string;
  thai?: string;
  body: string;
}

export interface HistoryVideo {
  id: string;
  title: string;
  channel: string;
  duration: string;
  angle: string;
  takeaway: string;
  thumbnail: string;
}

export const HISTORY_ERAS: HistoryEra[] = [
  {
    id: 'early',
    emoji: '🌾',
    name: 'Early Kingdoms',
    years: 'Before 1238',
    headline: 'Tai peoples, river valleys and early Buddhist cities',
    body:
      'Long before there was a Thailand, Mon and Khmer kingdoms such as Dvaravati and Lopburi flourished across the central plains, while the north grew into the Lanna Kingdom around Chiang Mai. Tai-speaking peoples gradually moved south into these valleys, bringing their language and rice-farming traditions with them.',
    highlights: ['Dvaravati & Lopburi', 'Lanna Kingdom in the north', 'Tai migration south'],
  },
  {
    id: 'sukhothai',
    emoji: '🪷',
    name: 'Sukhothai',
    years: '1238 – 1438',
    headline: 'The "dawn of happiness" and the roots of Thai writing',
    body:
      'Sukhothai is traditionally seen as the first great Thai kingdom. Under King Ramkhamhaeng, a script that became the basis of modern Thai writing was developed, and Theravada Buddhism took deep root. Its graceful walking Buddhas and lotus-bud stupas still draw visitors today.',
    highlights: ['King Ramkhamhaeng', 'Early Thai script', 'Classic Sukhothai Buddha statues'],
  },
  {
    id: 'ayutthaya',
    emoji: '⛵',
    name: 'Ayutthaya Golden Age',
    years: '1351 – 1767',
    headline: 'A glittering trading capital known across Asia and Europe',
    body:
      'For over 400 years Ayutthaya was one of the richest cities in Asia, trading with China, India, Persia, Japan and Europe. Wars with Burma wore the kingdom down, and in 1767 the capital fell and was burned. Its brick prangs and headless Buddhas are the ruins we explore on our Ayutthaya chapter.',
    highlights: ['Global trading hub', '400+ years of power', 'Fell to Burma in 1767'],
  },
  {
    id: 'bangkok',
    emoji: '👑',
    name: 'Thonburi & Bangkok',
    years: '1767 – 1932',
    headline: 'Rebuilding the kingdom and the start of the Chakri dynasty',
    body:
      'King Taksin rallied the kingdom from Thonburi, across the river from today\'s Bangkok. In 1782 King Rama I founded Bangkok as the new capital and began the Chakri dynasty, which still reigns. Later kings, especially Rama IV (Mongkut) and Rama V (Chulalongkorn), modernized the country and used careful diplomacy to keep it independent while neighbors became European colonies.',
    highlights: ['King Taksin', 'Bangkok founded 1782', 'Diplomacy kept Siam independent'],
  },
  {
    id: 'modern',
    emoji: '🇹🇭',
    name: 'Modern Thailand',
    years: '1932 – Today',
    headline: 'From absolute monarchy to constitutional monarchy',
    body:
      'In 1932 a peaceful revolution ended absolute monarchy. In 1939 the country\'s name officially changed from Siam to Thailand, "Land of the Free." Today Thailand is a constitutional monarchy with the king as head of state, famous for its temples, food, festivals and warm welcome.',
    highlights: ['1932 revolution', 'Siam renamed Thailand in 1939', 'Constitutional monarchy'],
  },
];

export const CULTURE_GUIDE: CultureItem[] = [
  {
    emoji: '🙏',
    title: 'The wai greeting',
    thai: 'ไหว้',
    body:
      'Thai people greet each other by pressing their palms together at the chest and bowing slightly. The higher the hands, the more respect shown. A smile and a small wai back is always appreciated.',
  },
  {
    emoji: '😄',
    title: 'Sanuk & mai pen rai',
    thai: 'สนุก · ไม่เป็นไร',
    body:
      'Sanuk means fun: life and even work should have joy in it. Mai pen rai means "no worries" or "never mind," the easygoing spirit behind Thailand\'s "Land of Smiles" nickname.',
  },
  {
    emoji: '🛕',
    title: 'Theravada Buddhism & wats',
    thai: 'วัด',
    body:
      'Most Thai people follow Theravada Buddhism, and nearly every community has a wat (temple). Dress modestly, cover shoulders and knees, slip off your shoes before entering, and never point your feet at a Buddha image.',
  },
  {
    emoji: '👑',
    title: 'Respect for the monarchy',
    thai: 'พระมหากษัตริย์',
    body:
      'The king is deeply revered. The national anthem plays in public places at 8 AM and 6 PM, and everyone pauses respectfully. Speak kindly about the royal family.',
  },
  {
    emoji: '🍜',
    title: 'Street food & markets',
    thai: 'อาหารริมทาง',
    body:
      'Eating is a social event built around sweet, sour, salty and spicy flavors shared family-style. Night markets, floating markets and sizzling street stalls are the heart of daily life, and a friendly "aroi!" (delicious) goes a long way.',
  },
  {
    emoji: '🧭',
    title: 'Three Thailands in one trip',
    body:
      'The north around Chiang Mai carries Lanna culture, with its own dialect, cuisine like khao soi, and gentler pace. Bangkok is the royal, fast-moving capital. The south mixes beach island life with Malay and Muslim influences, seen in its spicier curries.',
  },
];

export const HISTORY_VIDEOS: HistoryVideo[] = [
  {
    id: 'OfOMEP_7AJM',
    title: 'The History of Thailand Explained in 5 minutes',
    channel: 'Epimetheus',
    duration: '5:36',
    angle: 'Quick overview',
    takeaway:
      'A speedy animated map tour from the earliest kingdoms through Sukhothai, Ayutthaya and the Chakri dynasty to modern Thailand.',
    thumbnail: '/images/thailand-history/OfOMEP_7AJM.jpg',
  },
  {
    id: 'zo1e7XUWkME',
    title: 'THE HISTORY OF THAILAND in 10 minutes',
    channel: 'Knowledgia',
    duration: '10:44',
    angle: 'Deeper dive',
    takeaway:
      'A colorful illustrated history that adds more detail on the rise and fall of Ayutthaya, Siam\'s kings and the road to modern Thailand.',
    thumbnail: '/images/thailand-history/zo1e7XUWkME.jpg',
  },
  {
    id: '8i9Rg1rmyb8',
    title: "Why wasn't Thailand Colonized?",
    channel: 'Knowledgia',
    duration: '11:54',
    angle: 'Land of the Free',
    takeaway:
      'An animated look at how Siam stayed independent while British and French colonies surrounded it, which is how it became the "Land of the Free."',
    thumbnail: '/images/thailand-history/8i9Rg1rmyb8.jpg',
  },
];
