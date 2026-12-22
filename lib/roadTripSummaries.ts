export type RoadTripSlug = 'east-coast-2019' | 'west-coast-2016';

export type RoadVibe = 'nature' | 'cities' | 'food' | 'coast' | 'carlife';

export const ROAD_VIBES: { id: RoadVibe; label: string; emoji: string }[] = [
  { id: 'nature', label: 'Nature & Parks', emoji: '⛰️' },
  { id: 'cities', label: 'Cities & History', emoji: '🏙️' },
  { id: 'food', label: 'Food & Coffee', emoji: '🍽️' },
  { id: 'coast', label: 'Coast & Beaches', emoji: '🌊' },
  { id: 'carlife', label: 'Car-Camp Life', emoji: '🚗' },
];

export interface TripStatCard {
  value: string;
  label: string;
  sub: string;
}

export interface RouteStop {
  id: string;
  pin: string;
  label: string;
  shortLabel: string;
  region: string;
  days: string;
  chapterId: string;
  x: number;
  y: number;
  labelDx: number;
  labelDy: number;
  labelAnchor: 'start' | 'middle' | 'end';
  summary: string;
  featuredSlugs: string[];
  heroImage: string;
}

export interface TripChapter {
  id: string;
  number: string;
  title: string;
  days: string;
  regions: string;
  summary: string;
  vibes: RoadVibe[];
  highlights: string[];
  stopIds: string[];
  postSlugs: string[];
}

export interface RoadTripSummaryConfig {
  slug: RoadTripSlug;
  eyebrow: string;
  headline: string;
  intro: string;
  dateSpan: string;
  statsSlug: string;
  statsCtaLabel: string;
  finalStats: TripStatCard[];
  map: {
    viewBox: string;
    ariaLabel: string;
    landPaths: string[];
    waterLabels: { text: string; x: number; y: number }[];
    stops: RouteStop[];
    routeOrder: string[];
  };
  chapters: TripChapter[];
  spotlight:
    | {
        kind: 'east-2019';
        eyebrow: string;
        title: string;
        intro: string;
        costBreakdown: { label: string; amount: number; pct: number; color: string }[];
        foodBreakdown: { label: string; amount: number; pct: number; icon: string }[];
        sleepingSpaces: { label: string; count: number }[];
        quickFacts: { icon: string; label: string; value: string; sub: string }[];
      }
    | {
        kind: 'west-2016';
        eyebrow: string;
        title: string;
        intro: string;
        carVsRoof: { carNights: number; roofNights: number; totalNights: number };
        funStats: { icon: string; label: string; value: string; sub?: string }[];
      };
}

export const ROAD_TRIP_SUMMARIES: Record<RoadTripSlug, RoadTripSummaryConfig> = {
  'east-coast-2019': {
    slug: 'east-coast-2019',
    eyebrow: '#EastCoastJetta · April 1 – May 15, 2019',
    headline: '45 Days Around the Eastern Seaboard & Canada',
    intro:
      'From Woodbury, Minnesota down through Texas, across the Gulf Coast to the Florida Keys, up the entire Atlantic seaboard to Nova Scotia, and back home through Quebec, Ontario, and Chicago—all out of a trusty Volkswagen Jetta.',
    dateSpan: 'April 1 – May 15, 2019',
    statsSlug: '2019-trip-stats',
    statsCtaLabel: 'Open Full 2019 Infographic & Stats Post',
    finalStats: [
      { value: '45', label: 'Days on the Road', sub: 'April 1 – May 15, 2019' },
      { value: '9,281', label: 'Miles Driven', sub: '34 MPG USA · 41 MPG Canada' },
      { value: '29 + 4', label: 'States & Provinces', sub: '29 US states, D.C. & 4 Canadian provinces' },
      { value: '$4,424', label: 'Total Trip Spend', sub: 'Food, gas, parking & fun combined' },
      { value: '52', label: 'Journal Stories', sub: 'Every stop logged from launch to home' },
      { value: '2,103', label: 'Photos Captured', sub: 'Beaches, cities, lighthouses & road life' },
    ],
    map: {
      viewBox: '0 0 480 420',
      ariaLabel:
        'Interactive route map of the 2019 East Coast Road Trip across the central and eastern United States and eastern Canada. Select any stop to view its stories and jump to that chapter.',
      landPaths: [
        // Stylized Eastern/Central North America silhouette (MN/Plains -> TX -> Gulf -> FL -> Atlantic Coast -> Maine -> Nova Scotia -> Quebec/Ontario -> Great Lakes)
        'M62 88 L112 76 L158 84 L188 74 L224 88 L252 96 L284 82 L322 66 L360 50 L398 54 L424 72 L438 92 L418 112 L396 116 L380 132 L364 156 L346 176 L332 198 L314 218 L296 244 L276 268 L266 292 L268 326 L278 358 L268 378 L252 374 L242 344 L234 316 L216 306 L186 308 L156 318 L130 342 L106 346 L86 322 L76 286 L68 238 L60 176 L56 124 Z',
        // Stylized Great Lakes hint
        'M168 122 Q186 114 206 124 Q194 136 174 132 Z',
        'M212 132 Q232 128 248 138 Q232 148 214 144 Z',
      ],
      waterLabels: [
        { text: 'Atlantic Ocean', x: 352, y: 326 },
        { text: 'Gulf of Mexico', x: 162, y: 364 },
      ],
      stops: [
        {
          id: 'mn',
          pin: '1',
          label: 'Woodbury, MN',
          shortLabel: 'Minnesota',
          region: 'Start & Finish',
          days: 'Prep · Day 1 & Day 46',
          chapterId: 'east-ch1',
          x: 118,
          y: 110,
          labelDx: -12,
          labelDy: -12,
          labelAnchor: 'end',
          summary:
            'Packing the Jetta with a custom plywood sleep platform, visiting Grandma on Day 1, and finally rolling back home after 9,281 miles.',
          featuredSlugs: ['where-to-begin-a-trip', 'grandmas-house', 'vacation-at-home'],
          heroImage: '/images/grandmas-house/20190401_141236-copy.jpg',
        },
        {
          id: 'plains',
          pin: '2',
          label: 'Kansas City & OKC',
          shortLabel: 'KC & OKC',
          region: 'MO · KS · OK',
          days: 'Days 2–4',
          chapterId: 'east-ch1',
          x: 114,
          y: 196,
          labelDx: -14,
          labelDy: 4,
          labelAnchor: 'end',
          summary:
            'Getting back into the car-camping groove with Kansas City coffee shops, murals, and an evening stroll along Oklahoma City’s Bricktown Canals.',
          featuredSlugs: ['wandering-kansas-city', 'kc-coffee-conversations', 'bricktown-canals'],
          heroImage: '/images/wandering-kansas-city/20190402_141550.jpg',
        },
        {
          id: 'texas',
          pin: '3',
          label: 'Dallas, Austin & Houston',
          shortLabel: 'Texas',
          region: 'Texas Loop',
          days: 'Days 5–10',
          chapterId: 'east-ch2',
          x: 116,
          y: 288,
          labelDx: -14,
          labelDy: 4,
          labelAnchor: 'end',
          summary:
            'Stormy lightning in Dallas, electric scooters at the farmers market, green parks in Austin, catching up with southern friends, and an easy day in Houston.',
          featuredSlugs: ['next-stop-dallas', 'austin-texas-is-green', 'houston'],
          heroImage: '/images/austin-texas-is-green/20190408_192039.jpg',
        },
        {
          id: 'nola',
          pin: '4',
          label: 'New Orleans, LA',
          shortLabel: 'New Orleans',
          region: 'Louisiana Gulf Coast',
          days: 'Days 11–13',
          chapterId: 'east-ch3',
          x: 186,
          y: 294,
          labelDx: 0,
          labelDy: 22,
          labelAnchor: 'middle',
          summary:
            'Ferry waves, po’boys and boudin balls, a deeply moving day at the National WWII Museum, and live street music in the French Quarter.',
          featuredSlugs: ['ferry-waves-southern-grub', 'new-orleans-wwii-museum', 'new-orleans-food-music'],
          heroImage: '/images/new-orleans-food-music/20190413_105116.jpg',
        },
        {
          id: 'florida',
          pin: '5',
          label: 'Florida & The Keys',
          shortLabel: 'Florida Keys',
          region: 'Gulf Coast · Keys · St. Augustine',
          days: 'Days 14–22',
          chapterId: 'east-ch4',
          x: 262,
          y: 356,
          labelDx: 14,
          labelDy: 4,
          labelAnchor: 'start',
          summary:
            'Nine sun-soaked days from Panama City Beach and St. Pete showers to Myakka State Park, Bonita Springs, a Key West day trip, and historic St. Augustine.',
          featuredSlugs: ['sea-life-beach-towns-sunsets', 'florida-keys-day-trip', 'st-augustine-beaches'],
          heroImage: '/images/florida-keys-day-trip/20190420_172742.jpg',
        },
        {
          id: 'south',
          pin: '6',
          label: 'Savannah & Charleston',
          shortLabel: 'Savannah & SC',
          region: 'Georgia · South Carolina',
          days: 'Days 23–25',
          chapterId: 'east-ch5',
          x: 292,
          y: 262,
          labelDx: 14,
          labelDy: 4,
          labelAnchor: 'start',
          summary:
            'Spanish moss, historic squares, Southern hospitality, and lush coastal landscaping across Savannah and Charleston.',
          featuredSlugs: ['welcome-to-savannah', 'charleston-landscaping', 'shrimp-salad'],
          heroImage: '/images/welcome-to-savannah/20190423_111333.jpg',
        },
        {
          id: 'blueridge',
          pin: '7',
          label: 'Biltmore & Blue Ridge',
          shortLabel: 'Blue Ridge',
          region: 'North Carolina · Virginia',
          days: 'Days 26–28',
          chapterId: 'east-ch5',
          x: 268,
          y: 214,
          labelDx: -14,
          labelDy: -6,
          labelAnchor: 'end',
          summary:
            'Touring America’s largest home at the Gilded Age Biltmore Estate, ziplining through the Blue Ridge Mountains, and hiking to Virginia waterfalls.',
          featuredSlugs: ['welcome-to-the-gilded-age', 'blue-ridge', 'civil-war'],
          heroImage: '/images/civil-war/20190428_130157.jpg',
        },
        {
          id: 'capitals',
          pin: '8',
          label: 'D.C., Philly & NYC',
          shortLabel: 'DC · Philly · NYC',
          region: 'DC · PA · NY',
          days: 'Days 29–32',
          chapterId: 'east-ch6',
          x: 330,
          y: 180,
          labelDx: 14,
          labelDy: 6,
          labelAnchor: 'start',
          summary:
            'Monuments along the National Mall, Philly cheesesteaks and Independence Hall, and sunny miles walking Manhattan in search of the best bagel.',
          featuredSlugs: ['national-mall', 'independence', 'philly-part-2', 'sunny-manhattan'],
          heroImage: '/images/sunny-manhattan/20190502_125427.jpg',
        },
        {
          id: 'newengland',
          pin: '9',
          label: 'Boston, Maine & Acadia',
          shortLabel: 'New England',
          region: 'MA · ME',
          days: 'Days 33–37',
          chapterId: 'east-ch6',
          x: 374,
          y: 132,
          labelDx: 14,
          labelDy: 6,
          labelAnchor: 'start',
          summary:
            'Ferrying to Martha’s Vineyard, pastries in Boston, fresh Maine lobster, small-town coastal calm, and hot showers at Acadia National Park.',
          featuredSlugs: ['marthas-vineyard', 'boston-tea-party', 'hot-showers-in-acadia-national-park'],
          heroImage: '/images/marthas-vineyard/20190503_160521.jpg',
        },
        {
          id: 'canada',
          pin: '10',
          label: 'Nova Scotia, Quebec & Home',
          shortLabel: 'Canada & Midwest',
          region: 'NS · QC · ON · IL · WI',
          days: 'Days 38–45',
          chapterId: 'east-ch7',
          x: 416,
          y: 86,
          labelDx: -14,
          labelDy: -12,
          labelAnchor: 'end',
          summary:
            'Reaching the eastern turning point at Peggy’s Cove, strolling Old Quebec, Montreal, Ottawa, Toronto, rainy Niagara Falls, Chicago hot dogs, and Milwaukee’s Harley Museum.',
          featuredSlugs: ['peggys-cove', 'old-city-of-quebec', 'rainy-niagara-falls', 'chicago-has-great-hot-dogs'],
          heroImage: '/images/peggys-cove/20190509_125233.jpg',
        },
      ],
      routeOrder: ['mn', 'plains', 'texas', 'nola', 'florida', 'south', 'blueridge', 'capitals', 'newengland', 'canada', 'mn'],
    },
    chapters: [
      {
        id: 'east-ch1',
        number: 'Leg 01',
        title: 'Midwest Launch & The Plains',
        days: 'Prep & Days 1–4 · Mar 31 – Apr 4',
        regions: 'Minnesota · Iowa · Missouri · Kansas · Oklahoma',
        summary:
          'How you turn a Volkswagen Jetta into a month-and-a-half rolling home—starting with a visit to Grandma, coffee conversations in Kansas City, and neon-lit Bricktown Canals in Oklahoma City.',
        vibes: ['carlife', 'cities', 'food'],
        highlights: ['Custom plywood Jetta bed', 'Kansas City coffee crawl', 'Bricktown Canals at dusk'],
        stopIds: ['mn', 'plains'],
        postSlugs: [
          'where-to-begin-a-trip',
          'grandmas-house',
          'wandering-kansas-city',
          'kc-coffee-conversations',
          'bricktown-canals',
        ],
      },
      {
        id: 'east-ch2',
        number: 'Leg 02',
        title: 'Big Texas & Southern Friends',
        days: 'Days 5–10 · Apr 5 – Apr 10',
        regions: 'Dallas · Austin · Houston, Texas',
        summary:
          'Six full days crossing the Lone Star State—dodging Texas thunderstorms in Dallas, zipping through farmers markets on scooters, discovering how green Austin really is, and catching up with friends.',
        vibes: ['cities', 'food', 'carlife'],
        highlights: ['Dallas lightning storms', 'Scootering the farmers market', 'Austin parks & coffee'],
        stopIds: ['texas'],
        postSlugs: [
          'next-stop-dallas',
          'lightening-dallas',
          'scootering',
          'austin-texas-is-green',
          'southern-friends-trees-coffee',
          'houston',
        ],
      },
      {
        id: 'east-ch3',
        number: 'Leg 03',
        title: 'Gulf Coast & New Orleans',
        days: 'Days 11–13 · Apr 11 – Apr 14',
        regions: 'Texas Coast · Baton Rouge · New Orleans, Louisiana',
        summary:
          'Where the East Coast loop truly kicked into gear: coastal ferry rides, po’boys and boudin balls, an unforgettable day at the National WWII Museum, and live jazz in New Orleans.',
        vibes: ['food', 'cities', 'coast'],
        highlights: ['Galveston ferry waves', 'National WWII Museum', 'French Quarter music & food'],
        stopIds: ['nola'],
        postSlugs: ['ferry-waves-southern-grub', 'new-orleans-wwii-museum', 'new-orleans-food-music'],
      },
      {
        id: 'east-ch4',
        number: 'Leg 04',
        title: 'Florida Beaches & The Keys',
        days: 'Days 14–22 · Apr 15 – Apr 23',
        regions: 'Panama City · Tampa · St. Pete · Myakka · Bonita Springs · Florida Keys · St. Augustine',
        summary:
          'Nine sunny days looping the entire Florida peninsula—loose chickens in Tampa, sunset beach towns, gators and big cats near Myakka, a bucket-list drive down to the Keys, and Easter by the ocean.',
        vibes: ['coast', 'nature', 'carlife'],
        highlights: ['Florida Keys Overseas Highway', 'Myakka State Park wildlife', 'St. Augustine coastal history'],
        stopIds: ['florida'],
        postSlugs: [
          'panama-city-beach-fl',
          'tampas-chickens',
          'hello-st-pete-showers',
          'sea-life-beach-towns-sunsets',
          'myakka-state-park-cats',
          'hello-coffee-hi-bonita-springs',
          'happy-birthday-connie',
          'florida-keys-day-trip',
          'easter-sunday',
          'st-augustine-beaches',
        ],
      },
      {
        id: 'east-ch5',
        number: 'Leg 05',
        title: 'Southern Charm & Blue Ridge Peaks',
        days: 'Days 23–28 · Apr 24 – Apr 29',
        regions: 'Savannah, GA · Charleston, SC · Asheville, NC · Blue Ridge, VA',
        summary:
          'Trading palm trees for Spanish moss and Appalachian ridgelines—wandering Savannah and Charleston before stepping into the Gilded Age at Biltmore, flying on a Blue Ridge zipline, and chasing Virginia waterfalls.',
        vibes: ['nature', 'cities', 'food'],
        highlights: ['Biltmore Estate (148 photos!)', 'Blue Ridge Mountain zipline', 'Civil War sites & waterfalls'],
        stopIds: ['south', 'blueridge'],
        postSlugs: [
          'welcome-to-savannah',
          'charleston-landscaping',
          'shrimp-salad',
          'welcome-to-the-gilded-age',
          'blue-ridge',
          'civil-war',
        ],
      },
      {
        id: 'east-ch6',
        number: 'Leg 06',
        title: 'Historic Capitals & New England Coast',
        days: 'Days 29–37 · Apr 30 – May 8',
        regions: 'Washington, D.C. · Philadelphia · Manhattan · Martha’s Vineyard · Boston · Maine · Acadia',
        summary:
          'A whirlwind sprint through American history and iconic coastal towns—monuments on the National Mall, Philly cheesesteaks, Manhattan bagels, Martha’s Vineyard cottages, Boston pastries, Maine lobster, and Acadia.',
        vibes: ['cities', 'food', 'coast', 'nature'],
        highlights: ['National Mall memorials', 'Philly cheesesteaks & NYC bagels', 'Martha’s Vineyard & Acadia'],
        stopIds: ['capitals', 'newengland'],
        postSlugs: [
          'national-mall',
          'the-nations-front-lawn',
          'philly-part-2',
          'independence',
          'best-bagel-in-manhattan',
          'sunny-manhattan',
          'marthas-vineyard',
          'boston-tea-party',
          'maine-lobster',
          'maine-small-town',
          'hot-showers-in-acadia-national-park',
        ],
      },
      {
        id: 'east-ch7',
        number: 'Leg 07',
        title: 'Canadian Maritimes, Great Lakes & Home',
        days: 'Days 38–46 & Final Stats · May 9 – May 27',
        regions: 'Nova Scotia · Maine Border · Quebec · Montreal · Ottawa · Toronto · Niagara · Chicago · Milwaukee · MN',
        summary:
          'Reaching the farthest east turning point at Peggy’s Cove, touching America’s First Mile in Maine, exploring European-style Old Quebec and bustling Canadian cities, braving rainy Niagara Falls, and rolling home via Chicago and Milwaukee.',
        vibes: ['coast', 'cities', 'food', 'carlife'],
        highlights: ['Peggy’s Cove lighthouse', 'Old City of Quebec', 'Niagara Falls & Harley Museum'],
        stopIds: ['canada', 'mn'],
        postSlugs: [
          'nova-scotia',
          'peggys-cove',
          'americas-first-mile',
          'old-city-of-quebec',
          'montreal-ottawa-day-trip',
          'trial-errors-in-toronto',
          'rainy-niagara-falls',
          'chicago-has-great-hot-dogs',
          'h-o-g-s',
          'vacation-at-home',
          '2019-trip-stats',
        ],
      },
    ],
    spotlight: {
      kind: 'east-2019',
      eyebrow: 'Verified Road-Life Numbers · #EastCoastJetta',
      title: 'By the Numbers: How 45 Days in a Jetta Really Added Up',
      intro:
        'Every dollar, every Cracker Barrel parking lot, and every gallon of diesel—straight from Katie’s final 2019 Trip Stats wrap-up.',
      costBreakdown: [
        { label: 'Food', amount: 2384, pct: 57.6, color: '#c4882a' },
        { label: 'Entertainment', amount: 855, pct: 20.2, color: '#4d9ca1' },
        { label: 'Gas', amount: 665, pct: 16.2, color: '#cf6d49' },
        { label: 'Parking', amount: 270, pct: 6.1, color: '#8b73c7' },
      ],
      foodBreakdown: [
        { label: 'Restaurants', amount: 1880, pct: 79, icon: '🍽️' },
        { label: 'Grocery Stores', amount: 287, pct: 12, icon: '🛒' },
        { label: 'Coffee Shops', amount: 217, pct: 9, icon: '☕' },
      ],
      sleepingSpaces: [
        { label: 'Cracker Barrel', count: 16 },
        { label: 'Wal-Mart', count: 9 },
        { label: 'Truck Stop', count: 8 },
        { label: 'Costco', count: 4 },
        { label: 'Real Bed', count: 3 },
        { label: 'Bass Pro', count: 2 },
        { label: 'Other', count: 2 },
        { label: 'Lowe’s', count: 1 },
      ],
      quickFacts: [
        { icon: '🚿', label: 'Showers Taken', value: '9 / 8', sub: 'Katie 9 · Chad 8 · Longest stretch: 9 days' },
        { icon: '⛽', label: 'Fuel Economy', value: '34 / 41', sub: '34 AVG MPG in USA · 41 AVG MPG in Canada' },
        { icon: '👕', label: 'Laundry Trips', value: '3', sub: 'Across 45 days & 9,281 miles' },
        { icon: '🚨', label: 'Kicked Out of a Lot', value: '1', sub: 'Only once in 42 nights of car camping!' },
      ],
    },
  },

  'west-coast-2016': {
    slug: 'west-coast-2016',
    eyebrow: '#WestCoastAdventure · Dec 17, 2016 – Jan 5, 2017',
    headline: '20 Winter Days Across the American West',
    intro:
      'The trip that started it all: three winter weeks in a manual-transmission diesel Jetta—crossing three mountain ranges, sleeping in the car 13 nights, chasing snowstorms from the Rockies to the Redwoods, and driving 6,636 miles with zero arguments.',
    dateSpan: 'December 17, 2016 – January 5, 2017',
    statsSlug: '2016-trip-stats',
    statsCtaLabel: 'Open Full 2016 Trip Stats Post',
    finalStats: [
      { value: '20', label: 'Days on the Road', sub: 'Dec 17, 2016 – Jan 5, 2017' },
      { value: '6,636', label: 'Miles Driven', sub: 'Starting odometer: 82,656 mi' },
      { value: '13', label: 'States Visited', sub: 'Across 3 major mountain ranges' },
      { value: '13 / 7', label: 'Car vs. Roof Nights', sub: '13 car-camping · 7 under a roof' },
      { value: '21', label: 'Journal Stories', sub: 'Every snowy pass & coastal mile' },
      { value: '187', label: 'Photos Captured', sub: 'Red rocks, redwoods & road life' },
    ],
    map: {
      viewBox: '0 0 480 370',
      ariaLabel:
        'Interactive route map of the 2016 West Coast Road Trip across the central and western United States. Select any stop to view its stories and jump to that chapter.',
      landPaths: [
        // Stylized Western & Central US silhouette (WA/OR/CA Pacific coast -> AZ/NM border -> Plains -> MN -> MT/ID/WA northern border)
        'M82 54 L148 56 L224 58 L302 62 L378 68 L412 88 L416 144 L402 204 L380 264 L346 286 L296 292 L248 296 L204 294 L166 286 L128 272 L106 250 L92 214 L76 174 L68 128 L72 86 Z',
      ],
      waterLabels: [
        { text: 'Pacific Ocean', x: 14, y: 226 },
        { text: 'Rocky Mountains', x: 220, y: 122 },
      ],
      stops: [
        {
          id: 'mn',
          pin: '1',
          label: 'Woodbury, MN',
          shortLabel: 'Minnesota',
          region: 'Start & Finish',
          days: 'Day 1 & Day 20',
          chapterId: 'west-ch1',
          x: 384,
          y: 102,
          labelDx: -12,
          labelDy: -12,
          labelAnchor: 'end',
          summary:
            'Trying to get Chad into the car in freezing December—then rolling back into Woodbury 20 days and 6,636 miles later.',
          featuredSlugs: ['chad-is-stubborn', 'lets-drive-all-of-the-miles'],
          heroImage: '/images/chad-is-stubborn/img_4082.jpg',
        },
        {
          id: 'colorado',
          pin: '2',
          label: 'Colorado Rockies',
          shortLabel: 'Colorado',
          region: 'Parker · Colorado Springs · Keystone · Grand Junction',
          days: 'Days 2–4',
          chapterId: 'west-ch1',
          x: 266,
          y: 180,
          labelDx: 14,
          labelDy: -6,
          labelAnchor: 'start',
          summary:
            'Reuniting with friends in Parker, admiring Garden of the Gods, skiing Keystone, and tackling snowy switchbacks in a stick-shift Jetta.',
          featuredSlugs: ['that-is-what-mountains-look-like', 'mountain-slopes-snatchbacks-and-manual-driving'],
          heroImage: '/images/that-is-what-mountains-look-like/20161219_145852.jpg',
        },
        {
          id: 'utah-vegas',
          pin: '3',
          label: 'Utah & Las Vegas',
          shortLabel: 'Utah & Vegas',
          region: 'Utah Highways · Las Vegas, NV',
          days: 'Days 5–6',
          chapterId: 'west-ch2',
          x: 184,
          y: 204,
          labelDx: 14,
          labelDy: -8,
          labelAnchor: 'start',
          summary:
            'Wide-open Utah desert vistas followed by a rare rainy night on the Las Vegas Strip—and a real hotel bed at Treasure Island.',
          featuredSlugs: ['do-people-actually-live-in-utah', 'it-does-rain-in-las-vegas'],
          heroImage: '/images/do-people-actually-live-in-utah/20161221_095351.jpg',
        },
        {
          id: 'grand-canyon',
          pin: '4',
          label: 'Grand Canyon & Flagstaff',
          shortLabel: 'Grand Canyon',
          region: 'Northern Arizona',
          days: 'Days 7–8',
          chapterId: 'west-ch2',
          x: 204,
          y: 238,
          labelDx: 14,
          labelDy: -2,
          labelAnchor: 'start',
          summary:
            'A freshly snow-blanketed Flagstaff morning and a blizzard-shrouded trek to the Grand Canyon rim that turned into one of the trip’s best stories.',
          featuredSlugs: ['attractions-that-could-have-been-done-at-home', 'our-not-so-grand-trip-to-the-grand-canyon'],
          heroImage: '/images/our-not-so-grand-trip-to-the-grand-canyon/20161224_160647.jpg',
        },
        {
          id: 'sedona-tucson',
          pin: '5',
          label: 'Sedona & Tucson, AZ',
          shortLabel: 'Sedona & Tucson',
          region: 'Red Rocks · Jerome · Sabino Canyon',
          days: 'Days 9–12',
          chapterId: 'west-ch3',
          x: 210,
          y: 274,
          labelDx: 14,
          labelDy: 6,
          labelAnchor: 'start',
          summary:
            'Christmas hiking among Sedona’s glowing red rocks, joining the car-camper club, winding through a hillside ghost town, and creek-hopping in Sabino Canyon.',
          featuredSlugs: ['hiking-in-a-spiritual-place', 'car-campers-unite', 'visiting-a-ghost-town', 'hiking-prepared-to-get-wet-in-the-dessert'],
          heroImage: '/images/hiking-in-a-spiritual-place/20161225_164809.jpg',
        },
        {
          id: 'sandiego',
          pin: '6',
          label: 'San Diego & Hwy 101',
          shortLabel: 'San Diego',
          region: 'Southern & Coastal California',
          days: 'Days 13–15',
          chapterId: 'west-ch4',
          x: 124,
          y: 266,
          labelDx: -14,
          labelDy: 10,
          labelAnchor: 'end',
          summary:
            'Surviving Southern California rush hour, sharing road-trip hygiene secrets, tackling the San Diego Zoo, and ringing in New Year’s along Highway 101.',
          featuredSlugs: ['rush-hour-truly-is-horrible', 'saturday-is-not-chads-best-day', 'not-a-typical-new-year-celebration'],
          heroImage: '/images/rush-hour-truly-is-horrible/20161229_095121.jpg',
        },
        {
          id: 'sf-redwoods',
          pin: '7',
          label: 'San Francisco & Redwoods',
          shortLabel: 'SF & Redwoods',
          region: 'Bay Area · Fort Bragg · Northern CA',
          days: 'Days 16–17',
          chapterId: 'west-ch5',
          x: 86,
          y: 176,
          labelDx: 14,
          labelDy: 4,
          labelAnchor: 'start',
          summary:
            'Exploring San Francisco, waking up on a foggy Fort Bragg cliffside, and driving through towering ancient coastal redwoods.',
          featuredSlugs: ['san-fran-is-the-place-to-be', 'a-drive-through-a-giants-land'],
          heroImage: '/images/a-drive-through-a-giants-land/20170102_1154131.jpg',
        },
        {
          id: 'pnw-home',
          pin: '8',
          label: 'Oregon, Washington & Home',
          shortLabel: 'PNW & Home',
          region: 'OR · WA · ID · MT · ND · MN',
          days: 'Days 17–20',
          chapterId: 'west-ch5',
          x: 112,
          y: 92,
          labelDx: 14,
          labelDy: -4,
          labelAnchor: 'start',
          summary:
            'Getting trapped in deep mountain snow near Grants Pass, eating the best darn clam chowder in the Pacific Northwest, and making a heroic 1,997-mile sprint back to Minnesota.',
          featuredSlugs: ['trapped-on-a-mountain', '1997-miles-to-go', '2016-trip-stats'],
          heroImage: '/images/trapped-on-a-mountain/20170102_1326401.jpg',
        },
      ],
      routeOrder: ['mn', 'colorado', 'utah-vegas', 'grand-canyon', 'sedona-tucson', 'sandiego', 'sf-redwoods', 'pnw-home', 'mn'],
    },
    chapters: [
      {
        id: 'west-ch1',
        number: 'Leg 01',
        title: 'Midwest Escape & Colorado Rockies',
        days: 'Days 1–4 · Dec 15 – Dec 22, 2016',
        regions: 'Minnesota · Iowa · Nebraska · Colorado',
        summary:
          'Starting with Chad refusing to get in the car until everything was spotless, braving icy plains highways, and hitting Colorado’s snow-packed mountain passes and ski slopes.',
        vibes: ['nature', 'carlife'],
        highlights: ['Des Moines strip-mall ice scraping', 'Garden of the Gods & Keystone', 'Manual driving on mountain switchbacks'],
        stopIds: ['mn', 'colorado'],
        postSlugs: [
          'chad-is-stubborn',
          'lets-drive-all-of-the-miles',
          'that-is-what-mountains-look-like',
          'mountain-slopes-snatchbacks-and-manual-driving',
        ],
      },
      {
        id: 'west-ch2',
        number: 'Leg 02',
        title: 'Utah Highways, Vegas Lights & Snowy Grand Canyon',
        days: 'Days 5–8 · Dec 23 – Dec 26, 2016',
        regions: 'Grand Junction, CO · Utah · Las Vegas, NV · Flagstaff & Grand Canyon, AZ',
        summary:
          'Crossing vast Utah stretches, getting caught in desert rain on the Las Vegas Strip, and hiking into a whiteout snowstorm at the Grand Canyon.',
        vibes: ['nature', 'cities', 'carlife'],
        highlights: ['Empty Utah red-rock highways', 'Rainy night in Las Vegas', 'Snow-covered Grand Canyon rim'],
        stopIds: ['utah-vegas', 'grand-canyon'],
        postSlugs: [
          'do-people-actually-live-in-utah',
          'it-does-rain-in-las-vegas',
          'attractions-that-could-have-been-done-at-home',
          'our-not-so-grand-trip-to-the-grand-canyon',
        ],
      },
      {
        id: 'west-ch3',
        number: 'Leg 03',
        title: 'Red Rocks of Sedona & Desert Trails of Tucson',
        days: 'Days 9–12 · Dec 26 – Dec 30, 2016',
        regions: 'Sedona · Jerome · Tucson & Sabino Canyon, Arizona',
        summary:
          'Four unforgettable Arizona days: spiritual red-rock hikes in Sedona, bonding with fellow car campers, winding through a hillside ghost town, and wading chilly desert creeks in Sabino Canyon.',
        vibes: ['nature', 'carlife'],
        highlights: ['Sedona red-rock vistas', 'Car Campers Unite morning', 'Sabino Canyon with John & Dana'],
        stopIds: ['sedona-tucson'],
        postSlugs: [
          'hiking-in-a-spiritual-place',
          'car-campers-unite',
          'visiting-a-ghost-town',
          'hiking-prepared-to-get-wet-in-the-dessert',
        ],
      },
      {
        id: 'west-ch4',
        number: 'Leg 04',
        title: 'California Coast — San Diego to San Francisco',
        days: 'Days 13–16 · Jan 6 – Jan 17, 2017',
        regions: 'San Diego · Highway 101 · San Francisco · Fort Bragg, California',
        summary:
          'Reaching the Pacific Ocean: braving legendary traffic, spilling Katie’s car-camping hygiene playbook, exploring San Diego, celebrating New Year’s on Highway 101, and falling for San Francisco.',
        vibes: ['coast', 'cities', 'carlife', 'food'],
        highlights: ['Road-trip staying-clean guide', 'New Year’s Eve on Highway 101', 'San Francisco & Fort Bragg coast'],
        stopIds: ['sandiego', 'sf-redwoods'],
        postSlugs: [
          'rush-hour-truly-is-horrible',
          'tips-for-staying-clean-on-a-road-trip',
          'saturday-is-not-chads-best-day',
          'not-a-typical-new-year-celebration',
          'san-fran-is-the-place-to-be',
        ],
      },
      {
        id: 'west-ch5',
        number: 'Leg 05',
        title: 'Redwoods, Mountain Rescue & 1,997 Miles Home',
        days: 'Days 17–20 & Final Stats · Jan 17 – Jan 18, 2017',
        regions: 'Redwood Forest, CA · Grants Pass & Portland, OR · WA · ID · MT · ND · MN',
        summary:
          'Cruising beneath ancient redwoods before getting stranded on a snowy Oregon mountain pass—then powering across six northern states in a 1,997-mile dash back to Woodbury.',
        vibes: ['nature', 'coast', 'food', 'carlife'],
        highlights: ['Avenue of the Giants redwoods', 'Trapped on a snowy mountain', '1,997-mile push home & final stats'],
        stopIds: ['sf-redwoods', 'pnw-home', 'mn'],
        postSlugs: [
          'a-drive-through-a-giants-land',
          'trapped-on-a-mountain',
          '1997-miles-to-go',
          '2016-trip-stats',
        ],
      },
    ],
    spotlight: {
      kind: 'west-2016',
      eyebrow: 'Verified Road-Life Numbers · #WestCoastAdventure',
      title: 'By the Numbers: 20 Winter Days in a Stick-Shift Jetta',
      intro:
        'Three mountain ranges, 13 nights sleeping in the back seat, and every hilarious tally Katie tracked for her final 2016 Trip Stats post.',
      carVsRoof: { carNights: 13, roofNights: 7, totalNights: 20 },
      funStats: [
        { icon: '🤝', label: 'Arguments Between Katie & Chad', value: 'Zero' },
        { icon: '⛰️', label: 'Mountain Ranges Crossed', value: '3', sub: 'Rockies · Sierra Nevada · Cascades' },
        { icon: '🚿', label: 'Longest Without a Shower', value: '6 Days' },
        { icon: '🛣️', label: 'Longest Non-Stop Stretch', value: '6 States', sub: 'Without stopping to camp' },
        { icon: '🚗', label: 'Manual Car Stalls', value: '14 vs. 4', sub: 'Katie: 14 · Chad: 4' },
        { icon: '👫', label: 'Sets of Friends Visited', value: '3', sub: 'Plus countless strangers along the way' },
      ],
    },
  },
};
