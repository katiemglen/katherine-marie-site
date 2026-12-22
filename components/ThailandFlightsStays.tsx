import { Fragment } from 'react';

const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const;

type Leg = {
  airline: string;
  flight: string;
  note?: string;
  date: string;
  from: { code: string; city: string; time: string; tz: string; mn?: string };
  to: { code: string; city: string; time: string; tz: string; mn?: string; nextDay?: string };
  duration: string;
  /** FlightAware identifies flights by ICAO callsign (e.g. ASA387); the IATA form AS387 shows "Unknown flight". */
  track: string;
};

type Layover = { city: string; length: string };

type Group = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  route: string;
  items: (Leg | Layover)[];
};

const isLayover = (x: Leg | Layover): x is Layover => (x as Layover).length !== undefined && !(x as Leg).flight;

const GROUPS: Group[] = [
  {
    id: 'outbound',
    emoji: '🛫',
    title: 'Outbound',
    subtitle: 'Getting to Thailand',
    route: 'MSP → SEA → ICN → BKK',
    items: [
      {
        airline: 'Alaska Airlines',
        flight: 'AS 387',
        date: 'Thu, Dec 24',
        from: { code: 'MSP', city: 'Minneapolis', time: '6:00 AM', tz: 'CST' },
        to: { code: 'SEA', city: 'Seattle', time: '8:09 AM', tz: 'PST', mn: '10:09 AM CST' },
        duration: '3h 9m',
        track: 'ASA387',
      },
      { city: 'Seattle', length: '4h 31m' },
      {
        airline: 'Alaska Airlines',
        flight: 'AS 119',
        date: 'Thu, Dec 24',
        from: { code: 'SEA', city: 'Seattle', time: '12:40 PM', tz: 'PST', mn: '2:40 PM CST' },
        to: { code: 'ICN', city: 'Seoul Incheon', time: '5:35 PM', tz: 'KST', mn: '2:35 AM CST', nextDay: 'Fri, Dec 25' },
        duration: 'about 11h 55m',
        track: 'ASA119',
      },
      { city: 'Seoul Incheon', length: '2h 40m' },
      {
        airline: 'Korean Air',
        flight: 'KE 659',
        note: 'Booked through Alaska as AS 7803',
        date: 'Fri, Dec 25',
        from: { code: 'ICN', city: 'Seoul Incheon', time: '8:15 PM', tz: 'KST', mn: '5:15 AM CST' },
        to: { code: 'BKK', city: 'Bangkok Suvarnabhumi', time: '12:20 AM', tz: 'ICT', mn: '11:20 AM CST', nextDay: 'Sat, Dec 26' },
        duration: 'about 6h 5m',
        track: 'KAL659',
      },
    ],
  },
  {
    id: 'within',
    emoji: '🇹🇭',
    title: 'Flights Within Thailand',
    subtitle: 'Short hops between regions',
    route: 'BKK → CNX → DMK · BKK → HKT',
    items: [
      {
        airline: 'Thai AirAsia',
        flight: 'FD 4100',
        date: 'Mon, Dec 28',
        from: { code: 'BKK', city: 'Bangkok Suvarnabhumi', time: '7:05 AM', tz: 'ICT', mn: 'Sun 6:05 PM CST' },
        to: { code: 'CNX', city: 'Chiang Mai', time: '8:25 AM', tz: 'ICT', mn: 'Sun 7:25 PM CST' },
        duration: '1h 20m',
        track: 'AIQ4100',
      },
      {
        airline: 'Thai Lion Air',
        flight: 'SL 503',
        date: 'Mon, Jan 4',
        from: { code: 'CNX', city: 'Chiang Mai', time: '8:00 AM', tz: 'ICT', mn: 'Sun 7:00 PM CST' },
        to: { code: 'DMK', city: 'Bangkok Don Mueang', time: '9:15 AM', tz: 'ICT', mn: 'Sun 8:15 PM CST' },
        duration: '1h 15m',
        track: 'TLM503',
      },
      {
        airline: 'Thai AirAsia',
        flight: 'FD 4112',
        date: 'Mon, Jan 18',
        from: { code: 'BKK', city: 'Bangkok Suvarnabhumi', time: '2:35 PM', tz: 'ICT', mn: '1:35 AM CST' },
        to: { code: 'HKT', city: 'Phuket', time: '3:55 PM', tz: 'ICT', mn: '2:55 AM CST' },
        duration: '1h 20m',
        track: 'AIQ4112',
      },
    ],
  },
  {
    id: 'return',
    emoji: '🛬',
    title: 'Return',
    subtitle: 'Heading home',
    route: 'HKT → ICN → DFW → MSP',
    items: [
      {
        airline: 'Delta',
        flight: 'DL 7937',
        note: 'Flown by Korean Air',
        date: 'Mon, Jan 25',
        from: { code: 'HKT', city: 'Phuket', time: '10:55 PM', tz: 'ICT', mn: '9:55 AM CST' },
        to: { code: 'ICN', city: 'Seoul Incheon', time: '6:40 AM', tz: 'KST', mn: '3:40 PM CST', nextDay: 'Tue, Jan 26' },
        duration: 'about 5h 45m',
        track: 'DAL7937',
      },
      { city: 'Seoul Incheon', length: '3h 40m' },
      {
        airline: 'Delta',
        flight: 'DL 7869',
        note: 'Flown by Korean Air',
        date: 'Tue, Jan 26',
        from: { code: 'ICN', city: 'Seoul Incheon', time: '10:20 AM', tz: 'KST', mn: 'Mon 7:20 PM CST' },
        to: { code: 'DFW', city: 'Dallas–Fort Worth', time: '8:05 AM', tz: 'CST' },
        duration: 'about 12h 45m',
        track: 'DAL7869',
      },
      { city: 'Dallas–Fort Worth', length: '2h 41m' },
      {
        airline: 'Delta',
        flight: 'DL 2972',
        date: 'Tue, Jan 26',
        from: { code: 'DFW', city: 'Dallas–Fort Worth', time: '10:46 AM', tz: 'CST' },
        to: { code: 'MSP', city: 'Minneapolis', time: '1:16 PM', tz: 'CST' },
        duration: '2h 30m',
        track: 'DAL2972',
      },
    ],
  },
];

function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
    </svg>
  );
}

function TimeBlock({ side, t }: { side: 'from' | 'to'; t: Leg['from'] & { nextDay?: string } }) {
  const align = side === 'from' ? 'text-left items-start' : 'text-right items-end';
  return (
    <div className={`flex flex-col min-w-0 ${align}`}>
      <span className="text-2xl font-bold leading-none tracking-tight" style={{ color: 'var(--heading-color)' }}>
        {t.code}
      </span>
      <span className="text-[11px] leading-tight mt-1" style={{ color: 'var(--muted-text)' }}>
        {t.city}
      </span>
      <span className="text-base font-semibold mt-2 leading-tight" style={{ color: 'var(--foreground)' }}>
        {t.time} <span className="text-xs font-bold" style={{ color: 'var(--accent)' }}>{t.tz}</span>
      </span>
      {t.nextDay && (
        <span className="text-[11px] font-semibold leading-tight mt-0.5" style={{ color: 'var(--accent)' }}>
          {t.nextDay}
        </span>
      )}
      {t.mn && (
        <span
          className="text-[11px] leading-tight mt-1 rounded-md px-1.5 py-0.5"
          style={{ color: 'var(--muted-text)', background: 'rgba(var(--accent-rgb), 0.10)' }}
        >
          {t.mn} MN time
        </span>
      )}
    </div>
  );
}

function LegCard({ leg }: { leg: Leg }) {
  return (
    <article
      className="rounded-2xl border p-4"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>
            {leg.airline}
          </p>
          {leg.note && (
            <p className="text-[11px] leading-tight mt-0.5" style={{ color: 'var(--muted-text)' }}>
              {leg.note}
            </p>
          )}
        </div>
        <span
          className="shrink-0 rounded-lg px-2.5 py-1 text-sm font-extrabold tracking-wide"
          style={{ background: 'var(--accent)', color: '#fff' }}
        >
          {leg.flight}
        </span>
      </div>

      <p className="text-xs font-semibold mt-3 uppercase tracking-[0.15em]" style={{ color: 'var(--muted-text)' }}>
        {leg.date}
      </p>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mt-2">
        <TimeBlock side="from" t={leg.from} />
        <div className="flex flex-col items-center px-1" aria-hidden="true">
          <div className="flex items-center gap-1" style={{ color: 'var(--accent)' }}>
            <span className="block w-3 border-t border-dashed" style={{ borderColor: 'var(--accent)' }} />
            <PlaneIcon className="w-5 h-5 rotate-90" />
            <span className="block w-3 border-t border-dashed" style={{ borderColor: 'var(--accent)' }} />
          </div>
          <span className="text-[10px] mt-1 whitespace-nowrap" style={{ color: 'var(--muted-text)' }}>
            {leg.duration}
          </span>
        </div>
        <TimeBlock side="to" t={leg.to} />
      </div>

      <a
        href={`https://www.flightaware.com/live/flight/${leg.track}`}
        {...EXT}
        aria-label={`Track ${leg.airline} flight ${leg.flight} live on FlightAware (opens in a new tab)`}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-opacity hover:opacity-90"
        style={{ background: 'rgba(var(--accent-rgb), 0.16)', color: 'var(--accent)', border: '1px solid rgba(var(--accent-rgb), 0.5)' }}
      >
        <PlaneIcon className="w-4 h-4 rotate-45" />
        Track Live on FlightAware ↗
      </a>
    </article>
  );
}

function LayoverRow({ l }: { l: Layover }) {
  return (
    <div className="flex items-center gap-3 px-2" role="note">
      <span className="flex-1 border-t border-dashed" style={{ borderColor: 'var(--card-border)' }} />
      <span
        className="rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap"
        style={{ borderColor: 'rgba(var(--accent-rgb), 0.45)', color: 'var(--muted-text)', background: 'var(--section-alt-bg)' }}
      >
        ⏱ Layover in {l.city} · {l.length}
      </span>
      <span className="flex-1 border-t border-dashed" style={{ borderColor: 'var(--card-border)' }} />
    </div>
  );
}

export function ThailandFlights() {
  return (
    <section id="track-us-in-the-air" className="max-w-6xl mx-auto px-5 md:px-6 pt-16 scroll-mt-24">
      <p className="text-xs tracking-[0.3em] uppercase text-center" style={{ color: 'var(--accent)' }}>
        Flight Tracker · 9 flights
      </p>
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl text-center mt-2"
        style={{ color: 'var(--heading-color)' }}
      >
        ✈️ Track Us in the Air
      </h2>
      <p className="text-center max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--muted-text)' }}>
        Made for Dad (and anyone who wants to watch our little plane cross the Pacific) — tap any flight to see us live
        in the air.
      </p>

      <nav aria-label="Jump to flight group" className="flex flex-wrap justify-center gap-2 mt-5">
        {GROUPS.map((g) => (
          <a
            key={g.id}
            href={`#flights-${g.id}`}
            className="rounded-full border px-3.5 py-1.5 text-sm font-semibold"
            style={{ borderColor: 'var(--category-border)', color: 'var(--foreground)', background: 'var(--card-bg)' }}
          >
            <span aria-hidden="true">{g.emoji}</span> {g.title}
          </a>
        ))}
      </nav>

      <div className="grid gap-6 mt-8 lg:grid-cols-3 lg:items-start">
        {GROUPS.map((g) => (
          <div
            key={g.id}
            id={`flights-${g.id}`}
            className="scroll-mt-24 rounded-3xl border p-4 md:p-5"
            style={{ borderColor: 'rgba(var(--accent-rgb), 0.35)', background: 'var(--section-alt-bg)' }}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className="font-[family-name:var(--font-playfair)] text-2xl"
                style={{ color: 'var(--heading-color)' }}
              >
                <span aria-hidden="true">{g.emoji}</span> {g.title}
              </h3>
            </div>
            <p className="text-sm mt-0.5" style={{ color: 'var(--muted-text)' }}>
              {g.subtitle}
            </p>
            <p className="text-xs font-bold tracking-[0.12em] mt-1" style={{ color: 'var(--accent)' }}>
              {g.route}
            </p>
            <div className="grid gap-3 mt-4">
              {g.items.map((item, i) => (
                <Fragment key={i}>
                  {isLayover(item) ? <LayoverRow l={item} /> : <LegCard leg={item} />}
                </Fragment>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-center mt-5 leading-relaxed" style={{ color: 'var(--muted-text)' }}>
        All times are local to that airport: CST = Minnesota time (Central), PST = Seattle (Pacific), KST = Seoul, ICT =
        Thailand. Schedules can shift, so the live tracker always has the latest.
      </p>
    </section>
  );
}

type Stay = {
  name: string;
  place: string;
  dates: string[];
  blurb: string;
  photo?: string;
  photoAlt?: string;
  photoPosition?: string;
  maps: string;
};

const R2 = 'https://pub-5b1b8645ad1d4a73b3f1ce9c53f6aa22.r2.dev/thailand-2027/hotels';
const mapsQuery = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const STAYS: Stay[] = [
  {
    name: 'Mariya Boutique Residence',
    place: 'Lat Krabang, Bangkok · near Suvarnabhumi Airport',
    dates: ['Dec 25–28', 'Jan 7–8', 'Jan 16–18'],
    blurb: 'Our cozy Bangkok home base near the airport, and where our airport shuttle picks us up after landing.',
    photo: `${R2}/mariya-boutique-residence.jpg`,
    photoAlt: 'The entrance and sign of Mariya Boutique Residence in Lat Krabang, Bangkok',
    photoPosition: 'center 40%',
    maps: mapsQuery('13.722704,100.771933'),
  },
  {
    name: 'Jaidee Bamboo Huts',
    place: 'Old City, Chiang Mai',
    dates: ['Dec 28–30'],
    blurb: 'Wooden bungalows tucked inside the Old City walls, a short stroll from Tha Phae Gate.',
    photo: `${R2}/jaidee-bamboo-huts.jpg`,
    photoAlt: 'The garden courtyard and wooden huts at Jaidee Bamboo Huts in Chiang Mai at night',
    maps: mapsQuery('Jaidee Bamboo Huts, 12 Moon Muang Road Lane 6, Chiang Mai'),
  },
  {
    name: 'Chai Lai Orchid',
    place: 'Khun Poi village, Mae Sapok · mountains outside Chiang Mai',
    dates: ['Dec 30–31'],
    blurb: 'An overnight elephant sanctuary and village homestay in the hills, with a waterfall hike and bushcraft.',
    photo: `${R2}/chai-lai-orchid.jpg`,
    photoAlt: 'A guest feeding an elephant from the porch of a bamboo bungalow at Chai Lai Orchid',
    maps: mapsQuery('Chai Lai Orchid, 172 Moo 5, Mae Sapok, Chiang Mai'),
  },
  {
    name: 'Lanna Dusita Riverside Boutique Resort',
    place: 'On the Ping River, Chiang Mai',
    dates: ['Dec 31 – Jan 4'],
    blurb: 'A peaceful riverside resort with a garden pool, ringing in the New Year in Chiang Mai.',
    photo: `${R2}/lanna-dusita-riverside.jpg`,
    photoAlt: 'The riverside garden, pond and yellow umbrellas at Lanna Dusita Riverside Boutique Resort',
    maps: mapsQuery('Lanna Dusita Riverside Boutique Resort, 146 Pa Tan Road, Chiang Mai'),
  },
  {
    name: 'Krodyle Mindfulness House',
    place: 'Ayutthaya',
    dates: ['Jan 4–7'],
    blurb: 'A calm garden guesthouse with free bicycles for exploring the ancient temple ruins.',
    photo: `${R2}/krodyle-mindfulness-house.jpg`,
    photoAlt: 'The garden and white buildings of Krodyle Mindfulness House in Ayutthaya',
    maps: mapsQuery('Krodyle Mindfulness House, 23/2-5 U Thong Rd, Ayutthaya'),
  },
  {
    name: 'Enduro Madness Wild West Tour lodging',
    place: 'Kanchanaburi & western Thailand',
    dates: ['Jan 8–16'],
    blurb: 'For nine days our beds are wherever the tour takes us. Lodging is arranged by Enduro Madness along the route.',
    maps: mapsQuery('Kanchanaburi, Thailand'),
  },
  {
    name: 'Phuket La Siesta',
    place: 'Nai Harn, Rawai · south Phuket',
    dates: ['Jan 18–25'],
    blurb: 'Our beach-week stay near Nai Harn Beach before the flight home.',
    photo: `${R2}/phuket-la-siesta.jpg`,
    photoAlt: 'A private pool villa at Phuket La Siesta near Nai Harn Beach',
    maps: mapsQuery('Phuket La Siesta, 3/256 Soi Suan Wat, Rawai, Phuket'),
  },
];

export function ThailandStays() {
  return (
    <section id="where-were-staying" className="max-w-6xl mx-auto px-5 md:px-6 pt-16 scroll-mt-24">
      <p className="text-xs tracking-[0.3em] uppercase text-center" style={{ color: 'var(--accent)' }}>
        Our Stays · Dec 25, 2026 – Jan 25, 2027
      </p>
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl text-center mt-2"
        style={{ color: 'var(--heading-color)' }}
      >
        🏡 Where We&apos;re Staying
      </h2>
      <p className="text-center max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--muted-text)' }}>
        Every place we&apos;ll call home along the way, in order. Tap <strong>Open in Google Maps</strong> to see exactly
        where each one is.
      </p>

      <ol className="grid gap-5 mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {STAYS.map((s, i) => (
          <li
            key={s.name}
            className="flex flex-col overflow-hidden rounded-3xl border"
            style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ background: 'var(--section-alt-bg)' }}>
              {s.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={s.photo}
                  alt={s.photoAlt || s.name}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: s.photoPosition || 'center' }}
                />
              ) : (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 0%, rgba(var(--accent-rgb), 0.25) 0%, transparent 65%), var(--section-alt-bg)',
                  }}
                >
                  <span className="text-4xl" aria-hidden="true">🏍️</span>
                  <span className="text-sm font-semibold" style={{ color: 'var(--heading-color)' }}>
                    Tour lodging arranged by Enduro Madness
                  </span>
                </div>
              )}
              <span
                className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shadow"
                style={{ background: 'var(--accent)', color: '#fff' }}
              >
                {i + 1}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-4 md:p-5">
              <div className="flex flex-wrap gap-1.5">
                {s.dates.map((d) => (
                  <span
                    key={d}
                    className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{ background: 'rgba(var(--accent-rgb), 0.16)', color: 'var(--accent)' }}
                  >
                    {d}
                  </span>
                ))}
              </div>
              <h3
                className="font-[family-name:var(--font-playfair)] text-xl mt-2 leading-snug"
                style={{ color: 'var(--heading-color)' }}
              >
                {s.name}
              </h3>
              <p className="text-xs mt-1" style={{ color: 'var(--muted-text)' }}>
                📍 {s.place}
              </p>
              <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--foreground)' }}>
                {s.blurb}
              </p>
              <a
                href={s.maps}
                {...EXT}
                aria-label={`Open ${s.name} in Google Maps (opens in a new tab)`}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-opacity hover:opacity-90"
                style={{ background: 'rgba(var(--accent-rgb), 0.16)', color: 'var(--accent)', border: '1px solid rgba(var(--accent-rgb), 0.5)' }}
              >
                📍 Open in Google Maps ↗
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
