// Public-safe Thailand 2027 itinerary content.
// Source: Katie's "Thailand Trip Plan" doc, summarized for the public blog.
// Deliberately excludes hotel names/addresses, flight details, booking codes,
// prices, phone numbers, health/insurance and other private logistics.

export type Vibe = 'temples' | 'food' | 'moto' | 'ocean';
export type ChapterId = 'bangkok-arrival' | 'chiang-mai' | 'ayutthaya' | 'moto' | 'bangkok-return' | 'phuket';
export type StopId = 'bangkok' | 'chiang-mai' | 'ayutthaya' | 'kanchanaburi' | 'phuket';

export interface LinkRef { label: string; url: string; note?: string }
export interface Place { name: string; blurb: string; vibes: Vibe[]; links?: LinkRef[] }
export interface DayPlan { when: string; title: string; detail: string; vibes: Vibe[] }

export interface Chapter {
  id: ChapterId;
  stop: StopId;
  chapter: string;
  title: string;
  region: string;
  dates: string;
  emoji: string;
  tagline: string;
  summary: string;
  days: DayPlan[];
  places: Place[];
  vibes: Vibe[];
}

export const VIBES: { id: Vibe; label: string; emoji: string }[] = [
  { id: 'temples', label: 'Temples & Heritage', emoji: '🛕' },
  { id: 'food', label: 'Markets & Food', emoji: '🍜' },
  { id: 'moto', label: 'Motorcycle Adventure', emoji: '🏍️' },
  { id: 'ocean', label: 'Island & Ocean', emoji: '🌊' },
];

export const CHAPTER_FILTERS: { id: ChapterId | 'all'; label: string }[] = [
  { id: 'all', label: 'All chapters' },
  { id: 'bangkok-arrival', label: 'Bangkok' },
  { id: 'chiang-mai', label: 'Chiang Mai' },
  { id: 'ayutthaya', label: 'Ayutthaya' },
  { id: 'moto', label: 'Motorcycle Tour' },
  { id: 'phuket', label: 'South Phuket' },
];

const W = 'https://en.wikipedia.org/wiki/';

export const CHAPTERS: Chapter[] = [
  {
    id: 'bangkok-arrival',
    stop: 'bangkok',
    chapter: 'Chapter 1',
    title: 'Landing in Bangkok',
    region: 'Bangkok · near Suvarnabhumi Airport',
    dates: 'Dec 24–27, 2026',
    emoji: '✈️',
    tagline: 'Two long travel days, then a slow landing.',
    summary:
      'We leave Minnesota on Christmas Eve, cross the Pacific via Seattle and Seoul, and land in Bangkok in the middle of the night. The first days are all about rest, shaking off jet lag and packing light for the north.',
    days: [
      { when: 'Dec 24–25', title: 'The long way east', detail: 'Minneapolis → Seattle → Seoul → Bangkok, sleeping somewhere over the ocean.', vibes: [] },
      { when: 'Dec 26', title: 'Touchdown & rest', detail: 'Arrive in Bangkok, settle in near the airport, and take it easy. An optional Muay Thai gym session if jet lag allows.', vibes: [] },
      { when: 'Dec 27', title: 'Quiet day', detail: 'A slow day to recharge and pack backpacks for Chiang Mai, leaving the big bags behind in Bangkok.', vibes: [] },
    ],
    places: [
      { name: 'Bangkok', blurb: 'Thailand\'s capital and our gateway to the rest of the trip.', vibes: ['food', 'temples'], links: [{ label: 'About Bangkok', url: W + 'Bangkok' }] },
      { name: 'Muay Thai', blurb: 'Thailand\'s national sport — we\'d love to squeeze in a training session or two.', vibes: [], links: [{ label: 'About Muay Thai', url: W + 'Muay_Thai' }] },
    ],
    vibes: [],
  },
  {
    id: 'chiang-mai',
    stop: 'chiang-mai',
    chapter: 'Chapter 2',
    title: 'Chiang Mai & the Northern Mountains',
    region: 'Chiang Mai Old City, jungle & mountain roads',
    dates: 'Dec 28, 2026 – Jan 3, 2027',
    emoji: '🛕',
    tagline: 'Scooters, golden temples, elephants, flowers and a chicken crawl.',
    summary:
      'A week in the north: scootering around the walled Old City, hiking temple staircases, an overnight jungle and elephant adventure with a Karen village homestay, New Year\'s Eve, the winter flower festival, and big-bike rides into the mountains.',
    days: [
      { when: 'Dec 28', title: 'Scooters, koi & a temple hike', detail: 'Fly up to Chiang Mai and pick up scooters. Coffee and koi feeding at a koi-pond café, then hike the naga staircase up to Wat Phra That Doi Kham to meditate. Two stops on the Chiang Mai chicken route, a nap, and the Charming Chiang Mai Flower Festival by scooter in the evening.', vibes: ['moto', 'temples', 'food'] },
      { when: 'Dec 29', title: 'Temple Adventure Day', detail: 'Fresh fruit at Somphet Market, early-morning Old City temples and meditation (an optional Doi Suthep sunrise), a grilled-chicken face-off in Nimman, and a gong sound bath at The Butterfly Effect.', vibes: ['temples', 'food'] },
      { when: 'Dec 30', title: 'Into the jungle', detail: 'Chai Lai Orchid overnight: jungle trek, waterfall swim, a Karen village visit and dinner over an open fire.', vibes: ['temples'] },
      { when: 'Dec 31', title: 'Elephants & New Year\'s Eve', detail: 'Jungle breakfast, time with the elephants, riverside lunch and bamboo rafting, then back to Chiang Mai for New Year\'s Eve — Tha Phae Gate and the flower festival lights.', vibes: ['temples'] },
      { when: 'Jan 1', title: 'Big bikes: The Giant', detail: 'New Year\'s Day on two big adventure bikes, with a shakedown ride out to The Giant treehouse café in the Mae On hills.', vibes: ['moto'] },
      { when: 'Jan 2', title: 'The Samoeng Loop', detail: 'An all-day mountain loop of roughly 100–110 km through the Mae Sa Valley, past waterfalls and viewpoints, up to Samoeng village and back.', vibes: ['moto'] },
      { when: 'Jan 3', title: 'Last day in the north', detail: 'Return the bikes, soak up one last Chiang Mai evening, and maybe a massage or spa.', vibes: [] },
    ],
    places: [
      { name: 'Wat Phra That Doi Kham', blurb: 'Hilltop temple southwest of the city, reached by a naga (serpent) staircase — our first hike and meditation stop.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Phra_That_Doi_Kham' }] },
      { name: 'Charming Chiang Mai Flower Festival', blurb: 'Free winter flower festival at PAO Park with light shows, fireworks and Lanna food stalls, running through Jan 3.', vibes: ['food'], links: [{ label: 'Festival guide', url: 'https://viachiangmai.com/blog/charming-chiang-mai-flower-festival/' }] },
      { name: 'Somphet Market', blurb: 'Old City morning market, a short stroll from where we\'re staying — fresh fruit for breakfast.', vibes: ['food'] },
      { name: 'Wat Chedi Luang & Wat Phan Tao', blurb: 'A 600-year-old giant brick chedi beside a beautiful teak temple in the heart of the Old City.', vibes: ['temples'], links: [{ label: 'Wat Chedi Luang', url: W + 'Wat_Chedi_Luang' }, { label: 'Wat Phan Tao', url: W + 'Wat_Phan_Tao' }] },
      { name: 'Wat Phra Singh', blurb: 'Royal temple in the Old City, home of the revered Phra Singh Buddha.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Phra_Singh' }] },
      { name: 'Wat Chiang Man', blurb: 'Chiang Mai\'s oldest temple, founded in 1296.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Chiang_Man' }] },
      { name: 'Wat Phra That Doi Suthep', blurb: 'The golden mountaintop chedi above the city — a sunrise favorite.', vibes: ['temples', 'moto'], links: [{ label: 'About Doi Suthep', url: W + 'Wat_Phra_That_Doi_Suthep' }] },
      { name: 'Monk\'s Trail & Wat Pha Lat', blurb: 'A jungle hiking trail up the mountain to a mossy forest temple tucked beside a stream.', vibes: ['temples'], links: [{ label: 'Wat Pha Lat', url: W + 'Wat_Pha_Lat' }, { label: 'Doi Suthep–Pui National Park', url: W + 'Doi_Suthep%E2%80%93Pui_National_Park' }] },
      { name: 'Wat Umong', blurb: 'Forest temple with ancient meditation tunnels, west of the Old City near Nimman.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Umong' }] },
      { name: 'Wat Sri Suphan (Silver Temple)', blurb: 'Shimmering silver temple on Wualai Road, glowing at night — and a spot for traditional tok sen massage.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Sri_Suphan' }] },
      { name: 'The Chiang Mai Chicken Route', blurb: 'Our taste test: Kiat Ocha\'s khao man gai, Michelin Bib Gourmand SP Chicken, and charcoal-grilled Kai Yang Wichian Buri in Nimman.', vibes: ['food'], links: [{ label: 'SP Chicken write-up', url: 'https://www.eatingthaifood.com/restaurants/sp-chicken-chiang-mai/' }, { label: 'Milk Street on Chiang Mai chicken', url: 'https://www.177milkstreet.com/stories/chiang-mai-chicken' }] },
      { name: 'The Butterfly Effect', blurb: 'Sound bath and gong meditation in the Old City.', vibes: [], links: [{ label: 'Sound bath', url: 'https://www.tbe-organic.com/classes/sound-bath' }] },
      { name: 'Chai Lai Orchid elephant overnight', blurb: 'Jungle trek, waterfall, elephants, bamboo rafting and a Karen village homestay.', vibes: [], links: [{ label: 'The overnight experience', url: 'https://chailaiorchid.com/day-trips-and-elephant-experiences/elephant-sanctuary-waterfall-hike-bushcraft-khun-poi-village-stay/' }, { label: 'About the Karen people', url: W + 'Karen_people' }] },
      { name: 'Tha Phae Gate', blurb: 'The Old City\'s eastern gate and the heart of the free New Year\'s Eve celebrations.', vibes: ['temples'], links: [{ label: 'About the gate', url: W + 'Tha_Phae_Gate' }] },
      { name: 'The Giant treehouse café', blurb: 'Treehouse café in the Mae On hills east of the city, up a steep, narrow final stretch.', vibes: ['moto'], links: [{ label: 'Visitor guide', url: 'https://www.closerlives.com/blog/post/the-giant-chiang-mai-treehouse-cafe-an-epic-place-to-relax-and-enjoy-incredible-views' }] },
      { name: 'Samoeng Loop', blurb: 'Classic mountain ride: long climbs, tight bends and a high point over 1,100 m.', vibes: ['moto'], links: [{ label: 'Loop guide', url: 'https://motorbikerentchiangmai.com/samoeng-loop-motorbike-day-trip/' }, { label: 'Samoeng District', url: W + 'Samoeng_District' }] },
    ],
    vibes: ['temples', 'food', 'moto'],
  },
  {
    id: 'ayutthaya',
    stop: 'ayutthaya',
    chapter: 'Chapter 3',
    title: 'Ayutthaya Temple Treasure Hunt',
    region: 'Ayutthaya · UNESCO-listed ancient capital',
    dates: 'Jan 4–7, 2027',
    emoji: '🚲',
    tagline: 'Ruins, hidden crypts and bike rides between ancient temples.',
    summary:
      'From Chiang Mai we head south to Ayutthaya, the former royal capital, for a temple treasure hunt by bicycle: Buddha heads in tree roots, golden crypts, riverside ruins at sunset and a museum full of artifacts. On the way back to Bangkok we stop for Chinatown street food and a river boat ride.',
    days: [
      { when: 'Jan 4', title: 'Chiang Mai → Ayutthaya', detail: 'Travel south and settle in. Some temples are lit up at night — perfect for an evening wander.', vibes: ['temples'] },
      { when: 'Jan 5', title: 'Treasure hunt day 1', detail: 'Explore the Historical Park by bicycle: Wat Mahathat, Wat Ratchaburana and the three chedis of Wat Phra Si Sanphet.', vibes: ['temples'] },
      { when: 'Jan 6', title: 'Treasure hunt day 2', detail: 'The artifacts at Chao Sam Phraya National Museum, the reclining Buddha, and Wat Chaiwatthanaram at sunset.', vibes: ['temples'] },
      { when: 'Jan 7', title: 'Train to Bangkok', detail: 'Local train into Bangkok, oyster omelette lunch in Chinatown, and a Chao Phraya river boat ride before heading back out to the airport area to pack for the motorcycle tour.', vibes: ['food'] },
    ],
    places: [
      { name: 'Ayutthaya Historical Park', blurb: 'UNESCO World Heritage ruins of the Siamese kingdom\'s capital from 1351 to 1767.', vibes: ['temples'], links: [{ label: 'UNESCO listing', url: 'https://whc.unesco.org/en/list/576/' }, { label: 'About the park', url: W + 'Ayutthaya_Historical_Park' }] },
      { name: 'Wat Mahathat', blurb: 'Famous for the serene Buddha head cradled in the roots of a bodhi tree.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Mahathat_(Ayutthaya)' }] },
      { name: 'Wat Ratchaburana', blurb: 'Climb into the main prang to see the crypt where gold treasures were found in 1957.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Ratchaburana,_Ayutthaya' }] },
      { name: 'Chao Sam Phraya National Museum', blurb: 'Where the Wat Ratchaburana gold and other Ayutthaya artifacts are displayed.', vibes: ['temples'], links: [{ label: 'About the museum', url: W + 'Chao_Sam_Phraya_National_Museum' }] },
      { name: 'Wat Phra Si Sanphet', blurb: 'The three great chedis of the old royal palace temple.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Phra_Si_Sanphet' }] },
      { name: 'Wat Lokayasutharam', blurb: 'A huge reclining Buddha resting in the open air.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Lokayasutharam' }] },
      { name: 'Wat Chaiwatthanaram', blurb: 'Riverside Khmer-style temple, best at sunset.', vibes: ['temples'], links: [{ label: 'About the temple', url: W + 'Wat_Chaiwatthanaram' }] },
      { name: 'Wat Yai Chai Mongkhon & Wat Phanan Choeng', blurb: 'A big chedi with rows of Buddhas, and a giant seated Buddha, a short ride east across the river.', vibes: ['temples'], links: [{ label: 'Wat Yai Chai Mongkhon', url: W + 'Wat_Yai_Chai_Mongkhon' }, { label: 'Wat Phanan Choeng', url: W + 'Wat_Phanan_Choeng' }] },
      { name: 'Yaowarat (Bangkok Chinatown)', blurb: 'Street-food heaven — oyster omelettes, noodles and neon.', vibes: ['food'], links: [{ label: 'About Yaowarat', url: W + 'Yaowarat_Road' }] },
      { name: 'Chao Phraya river boats', blurb: 'Hop on a boat and watch Bangkok go by from the water.', vibes: [], links: [{ label: 'About the river boats', url: W + 'Chao_Phraya_Express_Boat' }] },
    ],
    vibes: ['temples', 'food'],
  },
  {
    id: 'moto',
    stop: 'kanchanaburi',
    chapter: 'Chapter 4 · Featured',
    title: 'Enduro Madness Wild West Motorcycle Tour',
    region: 'Kanchanaburi & Western Thailand',
    dates: 'Jan 8–16, 2027',
    emoji: '🏍️',
    tagline: 'Six days of off-road riding through jungles, rivers and border mountains.',
    summary:
      'The big adventure: a guided off-road enduro tour with Enduro Madness through the jungles, mountains and river valleys of Kanchanaburi — singletrack, river crossings, WWII history, old tin mines and jungle waterfalls. See the full spotlight below.',
    days: [
      { when: 'Jan 8', title: 'Bangkok → Kanchanaburi', detail: 'Picked up in Bangkok and transferred west. Lunch by the Bridge over the River Kwai, the Death Railway Museum and War Cemetery, then a welcome dinner.', vibes: ['moto', 'temples'] },
      { when: 'Jan 9', title: 'First ride day', detail: 'Backroads to a motocross track, sandy bush trails and a steep rocky climb, then an enduro loop and fire trails to a riverside stay beneath the Death Railway bridge.', vibes: ['moto'] },
      { when: 'Jan 10', title: 'Border mountains & jungle trails', detail: 'Deep jungle toward the Khao Pla Noi mountaintop lookout on the Burmese border: singletrack, river sections and creek crossings.', vibes: ['moto'] },
      { when: 'Jan 11', title: 'Bamboo jungle heading north', detail: 'Sai Yok Noi to Sai Yok Yai through dense bamboo jungle, a river or suspension-bridge crossing, an enduro loop and a secret waterfall.', vibes: ['moto'] },
      { when: 'Jan 12', title: 'Rest & adventure day', detail: 'Pool day, or hot springs, a bat cave and the Hellfire Pass museum — then a floating raft towed down the River Kwai by long-tail boat.', vibes: ['moto', 'temples', 'ocean'] },
      { when: 'Jan 13', title: 'Thong Pha Phum wilderness', detail: 'Ultra-remote jungle mountain singletrack inside Thong Pha Phum National Park.', vibes: ['moto'] },
      { when: 'Jan 14', title: 'Tin mines & a waterfall swim', detail: 'A multi-kilometre underground route through old tin mines, then a swim at Huay Mae Khamin Waterfall.', vibes: ['moto', 'ocean'] },
      { when: 'Jan 15', title: 'The grand finale', detail: 'Final ride back to Kanchanaburi — with an optional extreme hard-enduro track up to a viewpoint over the city.', vibes: ['moto'] },
      { when: 'Jan 16', title: 'Back to Bangkok', detail: 'Transfer back to Bangkok around midday.', vibes: ['moto'] },
    ],
    places: [
      { name: 'Bridge over the River Kwai & Death Railway', blurb: 'WWII history at the start and on the first ride day.', vibes: ['temples'], links: [{ label: 'Bridge on the River Kwai', url: W + 'Bridge_on_the_River_Kwai' }, { label: 'The Death Railway', url: W + 'Death_Railway' }] },
      { name: 'Hellfire Pass', blurb: 'WWII memorial and museum along the railway cutting.', vibes: ['temples'], links: [{ label: 'About Hellfire Pass', url: W + 'Hellfire_Pass' }] },
      { name: 'Sai Yok & the River Kwai', blurb: 'Riverside riding country in western Kanchanaburi.', vibes: ['moto'], links: [{ label: 'Sai Yok District', url: W + 'Sai_Yok_District' }, { label: 'Khwae Noi (River Kwai)', url: W + 'Khwae_Noi_River' }] },
      { name: 'Thong Pha Phum National Park', blurb: 'Remote jungle mountain singletrack near the border.', vibes: ['moto'], links: [{ label: 'About the park', url: W + 'Thong_Pha_Phum_National_Park' }] },
      { name: 'Huay Mae Khamin Waterfall', blurb: 'Tiered jungle waterfall with natural swimming pools.', vibes: ['ocean'], links: [{ label: 'Thailand\'s national parks', url: W + 'List_of_national_parks_of_Thailand' }] },
      { name: 'Kanchanaburi province', blurb: 'Rivers, caves, waterfalls and jungle along the western border.', vibes: ['moto'], links: [{ label: 'About Kanchanaburi', url: W + 'Kanchanaburi_province' }] },
    ],
    vibes: ['moto', 'temples'],
  },
  {
    id: 'bangkok-return',
    stop: 'bangkok',
    chapter: 'Chapter 5',
    title: 'Back in Bangkok',
    region: 'Bangkok & Samut Prakan',
    dates: 'Jan 16–18, 2027',
    emoji: '🛕',
    tagline: 'Palaces, river boats and a Muay Thai fight night.',
    summary:
      'A couple of days in the capital after the ride: the Grand Palace and Wat Phra Kaew, a river boat down the Chao Phraya, possibly Ancient City, and an evening of Muay Thai.',
    days: [
      { when: 'Jan 16', title: 'Tour drop-off', detail: 'Back in Bangkok. If we\'re back early enough: Ancient City (Muang Boran) in Samut Prakan, otherwise rest.', vibes: ['temples'] },
      { when: 'Jan 17', title: 'Grand Palace & river boat', detail: 'The Grand Palace and the Temple of the Emerald Buddha at opening, then a river boat down to Sathorn. Evening option: Muay Thai at Rajadamnern Stadium.', vibes: ['temples'] },
      { when: 'Jan 18', title: 'Bangkok → Phuket', detail: 'A morning Muay Thai training session, then fly south to Phuket.', vibes: [] },
    ],
    places: [
      { name: 'Grand Palace & Wat Phra Kaew', blurb: 'Bangkok\'s dazzling royal palace complex and the Temple of the Emerald Buddha.', vibes: ['temples'], links: [{ label: 'Official site', url: 'https://www.royalgrandpalace.th/en/home' }, { label: 'About the palace', url: W + 'Grand_Palace' }] },
      { name: 'Ancient City (Muang Boran)', blurb: 'An open-air museum recreating Thailand\'s historic monuments across a huge park.', vibes: ['temples'], links: [{ label: 'Official site', url: 'https://muangboranmuseum.com/' }, { label: 'About Ancient Siam', url: W + 'Ancient_Siam' }] },
      { name: 'Wat Arun', blurb: 'The Temple of Dawn on the riverbank, a classic Bangkok sight from the water.', vibes: ['temples'], links: [{ label: 'About Wat Arun', url: W + 'Wat_Arun' }] },
      { name: 'Rajadamnern Stadium', blurb: 'Historic Muay Thai stadium for a fight night.', vibes: [], links: [{ label: 'Official site', url: 'https://rajadamnern.com/' }] },
    ],
    vibes: ['temples'],
  },
  {
    id: 'phuket',
    stop: 'phuket',
    chapter: 'Chapter 6',
    title: 'South Phuket: Beaches & Snorkeling',
    region: 'Phuket · Nai Harn & the southern beaches',
    dates: 'Jan 18–25, 2027',
    emoji: '🌊',
    tagline: 'Scooters, shore snorkeling, limestone lagoons and sunsets.',
    summary:
      'The last week is island time based in the south of Phuket around Nai Harn: scootering between beaches, early-morning snorkeling straight off the shore, a limestone lagoon boat day, Muay Thai nights and slow beach days before flying home.',
    days: [
      { when: 'Jan 18', title: 'Arrive in Phuket', detail: 'Fly from Bangkok, settle into the south of the island and line up scooters.', vibes: ['moto'] },
      { when: 'Jan 19', title: 'Yanui & Koh Man', detail: 'Rent scooters and snorkel early at Yanui, kayaking out to Koh Man islet.', vibes: ['ocean', 'moto'] },
      { when: 'Jan 20', title: 'Ao Sane', detail: 'Early snorkel at Ao Sane, the best shore snorkel on Phuket. Options: Muay Thai training or tok sen massage.', vibes: ['ocean'] },
      { when: 'Jan 21', title: 'Merlin Snorkel Beach', detail: 'Snorkel at high tide, with an optional evening at Patong Boxing Stadium.', vibes: ['ocean'] },
      { when: 'Jan 22', title: 'Limestone lagoon boat day', detail: 'A boat day among tall limestone cliffs with hidden-lagoon kayaking and snorkeling.', vibes: ['ocean'] },
      { when: 'Jan 23', title: 'Beach day', detail: 'Nai Harn or the Kata Noi rocks, plus a massage or head spa.', vibes: ['ocean'] },
      { when: 'Jan 24', title: 'Easy day', detail: 'One last slow day by the sea.', vibes: ['ocean'] },
      { when: 'Jan 25–26', title: 'Homeward bound', detail: 'Fly home from Phuket via Seoul, landing back in Minneapolis on Jan 26.', vibes: [] },
    ],
    places: [
      { name: 'Nai Harn Beach', blurb: 'Our south Phuket base — a relaxed bay with rocks at both ends for snorkeling.', vibes: ['ocean'], links: [{ label: 'South Phuket snorkeling guide', url: 'https://www.phuket101.net/best-snorkeling-phuket/' }] },
      { name: 'Yanui Beach & Koh Man', blurb: 'Kayak from Yanui out to Koh Man islet for coral and fish.', vibes: ['ocean'], links: [{ label: 'Snorkeling guide', url: 'https://www.phuket101.net/best-snorkeling-phuket/' }] },
      { name: 'Ao Sane', blurb: 'Reef begins just meters from shore — rated the best shore snorkel on Phuket.', vibes: ['ocean'], links: [{ label: 'Snorkeling guide', url: 'https://www.phuket101.net/best-snorkeling-phuket/' }] },
      { name: 'Merlin Snorkel Beach (Tri Trang)', blurb: 'A small west-coast cove that\'s best around high tide.', vibes: ['ocean'], links: [{ label: 'Snorkeling guide', url: 'https://www.phuket101.net/best-snorkeling-phuket/' }] },
      { name: 'Kata Noi', blurb: 'Quieter beach next to Kata, with rocks at the south end on calm days.', vibes: ['ocean'], links: [{ label: 'About Kata Beach', url: W + 'Kata_Beach' }] },
      { name: 'Limestone lagoons', blurb: 'Towering karst cliffs, hidden lagoons and clear water — think Phang Nga Bay scenery.', vibes: ['ocean'], links: [{ label: 'About Phang Nga Bay', url: W + 'Phang_Nga_Bay' }] },
      { name: 'Phuket by scooter', blurb: 'Scooters are our plan for getting between beaches.', vibes: ['moto'], links: [{ label: 'About Phuket', url: W + 'Phuket_province' }] },
      { name: 'Muay Thai nights', blurb: 'Patong Boxing Stadium or local fight nights at Sinbi Stadium in the south.', vibes: [], links: [{ label: 'Sinbi Muay Thai', url: 'https://www.sinbimuaythai.com/' }, { label: 'About Patong', url: W + 'Patong' }] },
    ],
    vibes: ['ocean', 'moto'],
  },
];

export const STOPS: { id: StopId; label: string; sub: string; x: number; y: number; chapters: ChapterId[]; labelSide: 'left' | 'right'; pin: number; labelDx?: number; labelDy?: number }[] = [
  { id: 'chiang-mai', label: 'Chiang Mai', sub: 'Dec 28 – Jan 3', x: 74, y: 103.3, chapters: ['chiang-mai'], labelSide: 'right', pin: 2 },
  { id: 'ayutthaya', label: 'Ayutthaya', sub: 'Jan 4 – 7', x: 121.9, y: 243.2, chapters: ['ayutthaya'], labelSide: 'right', pin: 3, labelDx: 14, labelDy: -10 },
  { id: 'bangkok', label: 'Bangkok', sub: 'Dec 26–27 · Jan 7–8 · 16–18', x: 119.8, y: 261.8, chapters: ['bangkok-arrival', 'bangkok-return'], labelSide: 'right', pin: 1, labelDx: 14, labelDy: 10 },
  { id: 'kanchanaburi', label: 'Kanchanaburi', sub: 'Wild West tour · Jan 8 – 16', x: 90.6, y: 253.5, chapters: ['moto'], labelSide: 'left', pin: 4 },
  { id: 'phuket', label: 'Phuket', sub: 'Jan 18 – 25', x: 55, y: 444, chapters: ['phuket'], labelSide: 'right', pin: 5 },
];

// Order of travel, used to draw the route line on the map.
export const ROUTE_ORDER: StopId[] = ['bangkok', 'chiang-mai', 'ayutthaya', 'bangkok', 'kanchanaburi', 'bangkok', 'phuket'];

export const MOTO_LINKS: LinkRef[] = [
  { label: 'Enduro Madness — official site', url: 'https://www.enduro-madness.com/', note: 'The tour operator, based in Pattaya and running tours since 2008.' },
  { label: 'Wild West Thailand Loop — official tour page', url: 'https://www.enduro-madness.com/tours/wild-west-thailand-enduro-tour', note: 'Day-by-day route, highlights and terrain.' },
  { label: 'Riding the Wild West: Kanchanaburi trail guide', url: 'https://www.enduro-madness.com/blog/riding-the-wild-west-kanchanaburi-enduro-trail-guide', note: 'Enduro Madness blog on the region\'s trails.' },
  { label: 'Enduro Madness fleet', url: 'https://www.enduro-madness.com/information/our-fleet', note: 'The modified Honda CRF enduro bikes used on tour.' },
  { label: 'Rider levels explained', url: 'https://www.enduro-madness.com/information/rider-levels', note: 'How Enduro Madness rates rider skill.' },
  { label: 'Wild West tour video (YouTube)', url: 'https://www.youtube.com/watch?v=CiC4bEJst_Y', note: 'Official Enduro Madness video of the tour.' },
  { label: 'Samoeng Loop guide (Chiang Mai)', url: 'https://motorbikerentchiangmai.com/samoeng-loop-motorbike-day-trip/', note: 'The mountain loop on our Chiang Mai big-bike days.' },
  { label: 'The Giant treehouse café (Chiang Mai)', url: 'https://www.closerlives.com/blog/post/the-giant-chiang-mai-treehouse-cafe-an-epic-place-to-relax-and-enjoy-incredible-views', note: 'Our New Year\'s Day shakedown ride.' },
  { label: 'Phuket shore snorkeling guide', url: 'https://www.phuket101.net/best-snorkeling-phuket/', note: 'Scooter-to-snorkel beaches in the south of Phuket.' },
];

export const MOTO_DAYS: { day: string; date: string; title: string; km?: string; detail: string }[] = [
  { day: 'Day 1', date: 'Fri Jan 8', title: 'Arrival in Kanchanaburi', detail: 'Bangkok hotel pickup, transfer west, lunch beside the Bridge over the River Kwai, the Death Railway Museum and War Cemetery, welcome dinner.' },
  { day: 'Day 2', date: 'Sat Jan 9', title: 'First ride day', km: '125 km', detail: 'Motocross track warm-up and rider assessment, sandy bush trails, a steep rocky climb, a 30 km enduro loop, then fire trails to a riverside stay under the Death Railway bridge.' },
  { day: 'Day 3', date: 'Sun Jan 10', title: 'Border mountains & jungle trails', km: '160 km', detail: 'Singletrack, river sections and creek crossings toward the Khao Pla Noi mountaintop lookout on the Burmese border.' },
  { day: 'Day 4', date: 'Mon Jan 11', title: 'Dense bamboo jungle north', km: '130 km', detail: 'Sai Yok Noi to Sai Yok Yai through bamboo jungle, a river or suspension-bridge crossing, an enduro loop and a secret waterfall.' },
  { day: 'Day 5', date: 'Tue Jan 12', title: 'Rest & adventure day', detail: 'Relax, or visit hot springs, a bat cave and Hellfire Pass — then float down the River Kwai on a raft towed by a long-tail boat.' },
  { day: 'Day 6', date: 'Wed Jan 13', title: 'Thong Pha Phum wilderness', km: '120 km', detail: 'Ultra-remote jungle mountain singletrack in Thong Pha Phum National Park.' },
  { day: 'Day 7', date: 'Thu Jan 14', title: 'Derelict tin mines & waterfall swim', km: '165 km', detail: 'A multi-kilometre underground route through old tin mines, then Huay Mae Khamin Waterfall.' },
  { day: 'Day 8', date: 'Fri Jan 15', title: 'The grand finale', km: '120 km', detail: 'Ride back to Kanchanaburi, with an optional 12 km extreme hard-enduro track to a city viewpoint.' },
  { day: 'Day 9', date: 'Sat Jan 16', title: 'Departure', detail: 'Mid-morning transfer back to Bangkok.' },
];
