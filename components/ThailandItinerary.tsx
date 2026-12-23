'use client';

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { TRIP_GUIDE_TAB_EVENT, type TripGuideTab } from '@/components/TripJumpBar';
import ThailandHistory from '@/components/ThailandHistory';
import { ThailandFlights, ThailandStays } from '@/components/ThailandFlightsStays';
import ThailandFollowTeaser from '@/components/ThailandFollowTeaser';
import {
  NEIGHBOR_MYANMAR_PATH,
  NEIGHBOR_LAOS_PATH,
  NEIGHBOR_CAMBODIA_PATH,
  NEIGHBOR_MALAYSIA_PATH,
  NEIGHBOR_VIETNAM_PATH,
  THAILAND_PATH,
} from '@/lib/thailandMapGeo';
import {
  CHAPTERS,
  CHAPTER_FILTERS,
  MOTO_DAYS,
  MOTO_LINKS,
  ROUTE_ORDER,
  STOPS,
  VIBES,
  type Chapter,
  type ChapterId,
  type LinkRef,
  type StopId,
  type Vibe,
} from '@/lib/thailandItinerary';

const EXT = { target: '_blank', rel: 'noopener noreferrer' } as const;

function ExternalLink({ link, compact }: { link: LinkRef; compact?: boolean }) {
  return (
    <a
      href={link.url}
      {...EXT}
      className={`inline-flex items-center gap-1.5 rounded-full border transition-colors hover:opacity-80 ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'
      }`}
      style={{
        borderColor: 'var(--category-border)',
        background: 'var(--category-bg)',
        color: 'var(--category-text)',
      }}
    >
      <span>{link.label}</span>
      <span aria-hidden="true">↗</span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function VibeTags({ vibes }: { vibes: Vibe[] }) {
  if (!vibes.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {vibes.map((v) => {
        const meta = VIBES.find((x) => x.id === v)!;
        return (
          <span
            key={v}
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] tracking-wide"
            style={{ background: 'var(--category-bg)', color: 'var(--muted-text)' }}
          >
            <span aria-hidden="true">{meta.emoji}</span>
            {meta.label}
          </span>
        );
      })}
    </div>
  );
}

function RouteMap({
  activeStop,
  onSelect,
}: {
  activeStop: StopId | null;
  onSelect: (stop: StopId) => void;
}) {
  const pos = (id: StopId) => STOPS.find((s) => s.id === id)!;
  const segments = ROUTE_ORDER.slice(0, -1).map((from, i) => {
    const a = pos(from);
    const b = pos(ROUTE_ORDER[i + 1]);
    // Curve repeated legs between the same pair so they stay visible.
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const bend = Math.min(40, len * 0.18) * (i % 2 === 0 ? 1 : -1);
    const cx = mx + (-dy / len) * bend;
    const cy = my + (dx / len) * bend;
    return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
  });

  return (
    <svg
      viewBox="0 0 300 560"
      role="group"
      aria-label="Map of Thailand showing our route. Tap a stop to jump to that chapter."
      className="w-full h-auto max-w-[320px] mx-auto select-none rounded-xl overflow-hidden"
    >
      <defs>
        <linearGradient id="th-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(var(--accent-rgb), 0.22)" />
          <stop offset="100%" stopColor="rgba(var(--accent-rgb), 0.08)" />
        </linearGradient>
      </defs>
      <defs>
        <clipPath id="th-map-clip">
          <rect x="0" y="0" width="300" height="560" />
        </clipPath>
      </defs>
      <g clipPath="url(#th-map-clip)">
        {/* sea */}
        <rect x="0" y="0" width="300" height="560" fill="rgba(96, 146, 166, 0.11)" />
        {/* neighboring countries, muted so Thailand stands out */}
        {[
          NEIGHBOR_MYANMAR_PATH,
          NEIGHBOR_LAOS_PATH,
          NEIGHBOR_CAMBODIA_PATH,
          NEIGHBOR_MALAYSIA_PATH,
          NEIGHBOR_VIETNAM_PATH,
        ].map((d, i) => (
          <path
            key={'nb-' + i}
            d={d}
            fill="var(--section-alt-bg)"
            stroke="var(--muted-text)"
            strokeOpacity={0.38}
            strokeWidth={0.6}
            strokeLinejoin="round"
          />
        ))}
        <path
          d={THAILAND_PATH}
          fill="url(#th-land)"
          stroke="rgba(var(--accent-rgb), 0.75)"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
      {/* neighbor labels */}
      {[
        { text: 'MYANMAR', x: 30, y: 118 },
        { text: 'LAOS', x: 222, y: 104 },
        { text: 'CAMBODIA', x: 262, y: 290 },
        { text: 'MALAYSIA', x: 160, y: 524 },
      ].map((n) => (
        <text
          key={n.text}
          x={n.x}
          y={n.y}
          textAnchor="middle"
          fontSize="8.5"
          letterSpacing="1.6"
          fontWeight="600"
          fill="var(--muted-text)"
          opacity="0.6"
        >
          {n.text}
        </text>
      ))}
      {/* sea labels */}
      <text x="150" y="364" textAnchor="middle" fontSize="10" fill="var(--muted-text)" opacity="0.75" fontStyle="italic">
        Gulf of
      </text>
      <text x="150" y="376" textAnchor="middle" fontSize="10" fill="var(--muted-text)" opacity="0.75" fontStyle="italic">
        Thailand
      </text>
      <text x="24" y="420" textAnchor="middle" fontSize="10" fill="var(--muted-text)" opacity="0.75" fontStyle="italic">
        Andaman
      </text>
      <text x="24" y="432" textAnchor="middle" fontSize="10" fill="var(--muted-text)" opacity="0.75" fontStyle="italic">
        Sea
      </text>
      {segments.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.85"
        >
          <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.6s" repeatCount="indefinite" />
        </path>
      ))}
      {STOPS.map((s, i) => {
        const active = activeStop === s.id;
        const left = s.labelSide === 'left';
        return (
          <g
            key={s.id}
            role="button"
            tabIndex={0}
            aria-label={`${s.label}, ${s.sub}`}
            aria-pressed={active}
            onClick={() => onSelect(s.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(s.id);
              }
            }}
            className="cursor-pointer outline-none"
          >
            {active && <circle cx={s.x} cy={s.y} r="16" fill="rgba(var(--accent-rgb), 0.25)" />}
            <circle
              cx={s.x}
              cy={s.y}
              r={active ? 10 : 8}
              fill={active ? 'var(--accent)' : 'var(--background)'}
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <text
              x={s.x}
              y={s.y + 3.5}
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill={active ? '#fff' : 'var(--accent)'}
            >
              {s.pin}
            </text>
            {/* larger invisible tap target */}
            <circle cx={s.x} cy={s.y} r="20" fill="transparent" />
            <text
              x={left ? s.x - 14 : s.x + (s.labelDx ?? 14)}
              y={s.y + (s.labelDy ?? 0) + 1}
              textAnchor={left ? 'end' : 'start'}
              fontSize="12"
              fontWeight={active ? 700 : 600}
              fill="var(--heading-color)"
              style={{ paintOrder: 'stroke', stroke: 'var(--background)', strokeWidth: 3, strokeLinejoin: 'round' }}
            >
              {s.label}
            </text>
            <text
              x={left ? s.x - 14 : s.x + (s.labelDx ?? 14)}
              y={s.y + (s.labelDy ?? 0) + 14}
              textAnchor={left ? 'end' : 'start'}
              fontSize="8.5"
              fill="var(--muted-text)"
            >
              {s.id === 'bangkok' ? 'Dec 26 · hub' : s.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function ChapterCard({
  chapter,
  index,
  open,
  onToggle,
  vibe,
  highlighted,
  registerRef,
}: {
  chapter: Chapter;
  index: number;
  open: boolean;
  onToggle: () => void;
  vibe: Vibe | null;
  highlighted: boolean;
  registerRef: (el: HTMLElement | null) => void;
}) {
  const [placesOpen, setPlacesOpen] = useState(false);
  const days = vibe ? chapter.days.filter((d) => d.vibes.includes(vibe)) : chapter.days;
  const places = vibe ? chapter.places.filter((p) => p.vibes.includes(vibe)) : chapter.places;
  const showPlaces = placesOpen || (!!vibe && places.length > 0);
  const featured = chapter.id === 'moto';

  return (
    <article
      ref={registerRef}
      id={`chapter-${chapter.id}`}
      className="trip-anchor-deep rounded-2xl border overflow-hidden transition-shadow"
      style={{
        background: 'var(--card-bg)',
        borderColor: highlighted || featured ? 'var(--accent)' : 'var(--card-border)',
        boxShadow: highlighted ? '0 0 0 3px rgba(var(--accent-rgb), 0.25)' : undefined,
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`chapter-body-${chapter.id}`}
        className="w-full text-left px-5 py-5 md:px-7 md:py-6 flex items-start gap-4"
      >
        <span
          className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center text-xl"
          style={{ background: 'rgba(var(--accent-rgb), 0.15)' }}
          aria-hidden="true"
        >
          {chapter.emoji}
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] tracking-[0.22em] uppercase" style={{ color: 'var(--accent)' }}>
            <span>{chapter.chapter}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.dates}</span>
          </span>
          <span
            className="block font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mt-1 leading-tight"
            style={{ color: 'var(--heading-color)' }}
          >
            {chapter.title}
          </span>
          <span className="block text-sm mt-1" style={{ color: 'var(--muted-text)' }}>
            📍 {chapter.region}
          </span>
          <span className="block text-sm md:text-base mt-2 italic" style={{ color: 'var(--foreground)' }}>
            {chapter.tagline}
          </span>
        </span>
        <span
          className="shrink-0 mt-1 w-8 h-8 rounded-full border flex items-center justify-center transition-transform"
          style={{
            borderColor: 'var(--category-border)',
            color: 'var(--accent)',
            transform: open ? 'rotate(180deg)' : 'none',
          }}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>

      {open && (
        <div id={`chapter-body-${chapter.id}`} className="px-5 pb-6 md:px-7 md:pb-7">
          <p className="text-base leading-relaxed mb-5" style={{ color: 'var(--foreground)' }}>
            {chapter.summary}
          </p>

          {days.length > 0 && (
            <ol className="relative border-l ml-2 space-y-4 mb-5" style={{ borderColor: 'rgba(var(--accent-rgb), 0.35)' }}>
              {days.map((d, i) => (
                <li key={i} className="pl-5 relative">
                  <span
                    className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rounded-full"
                    style={{ background: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                  <p className="text-xs tracking-[0.18em] uppercase" style={{ color: 'var(--accent)' }}>
                    {d.when}
                  </p>
                  <p className="font-semibold mt-0.5" style={{ color: 'var(--heading-color)' }}>
                    {d.title}
                  </p>
                  <p className="text-sm mt-0.5 leading-relaxed" style={{ color: 'var(--muted-text)' }}>
                    {d.detail}
                  </p>
                </li>
              ))}
            </ol>
          )}

          {featured && (
            <a
              href="#motorcycle-spotlight"
              className="inline-flex items-center gap-2 mb-5 text-sm font-semibold"
              style={{ color: 'var(--accent)' }}
            >
              🏍️ Jump to the full motorcycle adventure spotlight ↓
            </a>
          )}

          {places.length > 0 && (
            <div className="rounded-xl border" style={{ borderColor: 'var(--card-border)' }}>
              <button
                type="button"
                onClick={() => setPlacesOpen((v) => !v)}
                aria-expanded={showPlaces}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="text-sm font-semibold" style={{ color: 'var(--heading-color)' }}>
                  ✨ Potential places we might explore{' '}
                  <span style={{ color: 'var(--muted-text)' }}>({places.length})</span>
                </span>
                <span
                  className="transition-transform"
                  style={{ color: 'var(--accent)', transform: showPlaces ? 'rotate(180deg)' : 'none' }}
                  aria-hidden="true"
                >
                  ▾
                </span>
              </button>
              {showPlaces && (
                <ul className="px-4 pb-4 grid gap-3 sm:grid-cols-2">
                  {places.map((p) => (
                    <li
                      key={p.name}
                      className="rounded-lg p-3"
                      style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
                    >
                      <p className="font-semibold text-sm" style={{ color: 'var(--heading-color)' }}>
                        {p.name}
                      </p>
                      <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--muted-text)' }}>
                        {p.blurb}
                      </p>
                      {p.links && p.links.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {p.links.map((l) => (
                            <ExternalLink key={l.url + l.label} link={l} compact />
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          <span className="sr-only">Chapter {index + 1}</span>
        </div>
      )}
    </article>
  );
}

function MotorcycleSpotlight() {
  const [showAllDays, setShowAllDays] = useState(true);
  return (
    <section
      id="motorcycle-spotlight"
      className="trip-anchor relative overflow-hidden rounded-3xl border px-5 py-8 md:px-10 md:py-12"
      style={{
        borderColor: 'rgba(var(--accent-rgb), 0.45)',
        background:
          'radial-gradient(ellipse at 85% 0%, rgba(var(--accent-rgb), 0.22) 0%, transparent 55%), var(--section-alt-bg)',
      }}
    >
      <p className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>
        Featured Adventure · Jan 8–16, 2027
      </p>
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl mt-2 leading-tight"
        style={{ color: 'var(--heading-color)' }}
      >
        🏍️ The Wild West Motorcycle Adventure
      </h2>
      <p className="mt-3 text-base md:text-lg max-w-3xl leading-relaxed" style={{ color: 'var(--foreground)' }}>
        For nine days we trade temples for trail dust on the <strong>Enduro Madness Wild West Tour</strong>, a guided
        off-road enduro adventure through the jungles, mountains and river valleys of <strong>Kanchanaburi</strong> in
        western Thailand.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
        {[
          ['9 days', 'Jan 8 – 16'],
          ['6 ride days', 'plus a rest & adventure day'],
          ['90–165 km', 'of trails per ride day'],
          ['Honda CRF', 'modified enduro bikes'],
        ].map(([big, small]) => (
          <div
            key={big}
            className="rounded-xl p-3 text-center border"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          >
            <p className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl" style={{ color: 'var(--accent)' }}>
              {big}
            </p>
            <p className="text-xs mt-0.5" style={{ color: 'var(--muted-text)' }}>
              {small}
            </p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-3" style={{ color: 'var(--heading-color)' }}>
            The terrain
          </h3>
          <ul className="space-y-2 text-sm md:text-base" style={{ color: 'var(--foreground)' }}>
            {[
              'Epic singletrack threading through dense jungle and bamboo forest',
              'River and creek crossings, from sandy shallows to rocky fords',
              'Sandy bush trails, rocky hill climbs and remote border mountains',
              'A multi-kilometre underground route through old tin mines',
              'Support truck with spares, tools, water and trail lunches',
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span style={{ color: 'var(--accent)' }} aria-hidden="true">◆</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-3" style={{ color: 'var(--heading-color)' }}>
            Tour highlights
          </h3>
          <ul className="space-y-2 text-sm md:text-base" style={{ color: 'var(--foreground)' }}>
            {[
              'Bridge over the River Kwai, the Death Railway Museum & War Cemetery',
              'Khao Pla Noi — Burmese border mountaintop lookout',
              'Hellfire Pass WWII historical site',
              'Thong Pha Phum National Park wilderness riding',
              'Huay Mae Khamin Waterfall swim',
              'Hot springs, a bat cave & a long-tail floating raft trip on the River Kwai',
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span style={{ color: 'var(--accent)' }} aria-hidden="true">◆</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => setShowAllDays((v) => !v)}
          aria-expanded={showAllDays}
          className="flex items-center gap-2 font-[family-name:var(--font-playfair)] text-2xl"
          style={{ color: 'var(--heading-color)' }}
        >
          Day by day on the trail
          <span
            className="text-base transition-transform"
            style={{ color: 'var(--accent)', transform: showAllDays ? 'rotate(180deg)' : 'none' }}
            aria-hidden="true"
          >
            ▾
          </span>
        </button>
        {showAllDays && (
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {MOTO_DAYS.map((d) => (
              <li
                key={d.day}
                className="rounded-xl p-4 border"
                style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
              >
                <p className="text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
                  {d.day} · {d.date}
                  {d.km ? ` · ${d.km}` : ''}
                </p>
                <p className="font-semibold mt-1" style={{ color: 'var(--heading-color)' }}>
                  {d.title}
                </p>
                <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--muted-text)' }}>
                  {d.detail}
                </p>
              </li>
            ))}
          </ol>
        )}
        <p className="text-xs mt-3" style={{ color: 'var(--muted-text)' }}>
          Route based on the operator&apos;s published Wild West itinerary; daily routes can change with trail and river conditions.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-2" style={{ color: 'var(--heading-color)' }}>
          More riding along the way
        </h3>
        <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--foreground)' }}>
          The dirt bikes aren&apos;t our only two wheels. In <strong>Chiang Mai</strong> we&apos;ll scoot around the Old City
          (Dec 28–29), then switch to big adventure bikes for a New Year&apos;s Day ride to The Giant treehouse café and an
          all-day <strong>Samoeng Loop</strong> through the mountains (Jan 1–3). In <strong>Phuket</strong> we&apos;ll rent
          scooters to hop between the southern snorkeling beaches.
        </p>
      </div>

      <div className="mt-8">
        <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-3" style={{ color: 'var(--heading-color)' }}>
          Official links & references
        </h3>
        <ul className="grid gap-2 md:grid-cols-2">
          {MOTO_LINKS.map((l) => (
            <li key={l.url} className="flex flex-col gap-1">
              <ExternalLink link={l} />
              {l.note && (
                <span className="text-xs pl-1" style={{ color: 'var(--muted-text)' }}>
                  {l.note}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReaderGuide() {
  const groups = CHAPTERS.map((c) => ({
    title: c.title,
    links: c.places.flatMap((p) => (p.links ?? []).map((l) => ({ ...l, place: p.name }))),
  }));
  return (
    <section id="reader-guide" className="trip-anchor">
      <p className="text-xs tracking-[0.3em] uppercase text-center" style={{ color: 'var(--accent)' }}>
        Explore Along With Us
      </p>
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-center mt-2 mb-3"
        style={{ color: 'var(--heading-color)' }}
      >
        Reader&apos;s Guide & References
      </h2>
      <p className="text-center max-w-2xl mx-auto mb-8" style={{ color: 'var(--muted-text)' }}>
        Curious about a temple, market or trail? Here are all the places and references from our plan in one spot.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <details
            key={g.title}
            className="rounded-xl border px-4 py-3 group"
            style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
          >
            <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold" style={{ color: 'var(--heading-color)' }}>
              <span>{g.title}</span>
              <span className="text-sm whitespace-nowrap shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true">
                {g.links.length} links ▾
              </span>
            </summary>
            <ul className="mt-3 space-y-2">
              {g.links.map((l, i) => (
                <li key={l.url + i} className="text-sm">
                  <a href={l.url} {...EXT} className="underline underline-offset-2 hover:opacity-80" style={{ color: 'var(--accent)' }}>
                    {l.place} — {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <details
          className="rounded-xl border px-4 py-3"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
        >
          <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-semibold" style={{ color: 'var(--heading-color)' }}>
            <span>🏍️ Wild West Motorcycle Tour</span>
            <span className="text-sm whitespace-nowrap shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true">
              {MOTO_LINKS.length} links ▾
            </span>
          </summary>
          <ul className="mt-3 space-y-2">
            {MOTO_LINKS.map((l) => (
              <li key={l.url} className="text-sm">
                <a href={l.url} {...EXT} className="underline underline-offset-2 hover:opacity-80" style={{ color: 'var(--accent)' }}>
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}

const GUIDE_TABS: { id: TripGuideTab; label: string; emoji: string; hash: string }[] = [
  { id: 'flights', label: 'Flights', emoji: '✈️', hash: 'track-us-in-the-air' },
  { id: 'hotels', label: 'Hotels', emoji: '🏨', hash: 'where-were-staying' },
  { id: 'history', label: 'History', emoji: '🏯', hash: 'thailand-history' },
];

/**
 * Tabbed Trip Guide: Flights · Hotels · History & Culture, right below the route map.
 * All three panels stay mounted (inactive ones are hidden) so every detail is preserved.
 */
function ThailandTripGuide() {
  const [tab, setTab] = useState<TripGuideTab>('flights');
  const tabRefs = useRef<Partial<Record<TripGuideTab, HTMLButtonElement | null>>>({});

  useEffect(() => {
    const onTab = (e: Event) => {
      const detail = (e as CustomEvent<{ tab: TripGuideTab }>).detail;
      if (detail && GUIDE_TABS.some((t) => t.id === detail.tab)) setTab(detail.tab);
    };
    window.addEventListener(TRIP_GUIDE_TAB_EVENT, onTab);

    // Deep links such as #thailand-history or #where-were-staying open the matching tab.
    const fromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (!hash) return;
      const match = GUIDE_TABS.find((t) => t.hash === hash || hash.startsWith(t.hash + '-') || (t.id === 'flights' && hash.startsWith('flights-')));
      if (!match) return;
      setTab(match.id);
      window.setTimeout(() => {
        const el = document.getElementById(hash) ?? document.getElementById('trip-guide');
        (hash === match.hash ? document.getElementById('trip-guide') : el)?.scrollIntoView({ block: 'start' });
      }, 80);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => {
      window.removeEventListener(TRIP_GUIDE_TAB_EVENT, onTab);
      window.removeEventListener('hashchange', fromHash);
    };
  }, []);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = GUIDE_TABS[(i + (e.key === 'ArrowRight' ? 1 : GUIDE_TABS.length - 1)) % GUIDE_TABS.length].id;
    setTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div id="trip-guide" className="trip-anchor pt-14 md:pt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <p className="text-xs tracking-[0.3em] uppercase text-center" style={{ color: 'var(--accent)' }}>
          Trip Guide
        </p>
        <h2
          className="font-[family-name:var(--font-playfair)] text-2xl md:text-4xl text-center mt-2 mb-5"
          style={{ color: 'var(--heading-color)' }}
        >
          Flights, Hotels &amp; History
        </h2>
        <div
          role="tablist"
          aria-label="Trip guide sections"
          className="trip-guide-tabs mx-auto grid max-w-xl grid-cols-3 gap-1 rounded-full p-1"
        >
          {GUIDE_TABS.map((t, i) => {
            const on = tab === t.id;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[t.id] = el;
                }}
                type="button"
                role="tab"
                id={`trip-guide-tab-${t.id}`}
                aria-selected={on}
                aria-controls={`trip-guide-panel-${t.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="trip-guide-tab inline-flex items-center justify-center gap-1.5 rounded-full px-2 py-2 text-sm font-semibold sm:text-base"
              >
                <span aria-hidden="true">{t.emoji}</span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        role="tabpanel"
        id="trip-guide-panel-flights"
        aria-labelledby="trip-guide-tab-flights"
        hidden={tab !== 'flights'}
        className="trip-guide-panel"
      >
        <ThailandFlights />
      </div>
      <div
        role="tabpanel"
        id="trip-guide-panel-hotels"
        aria-labelledby="trip-guide-tab-hotels"
        hidden={tab !== 'hotels'}
        className="trip-guide-panel"
      >
        <ThailandStays />
      </div>
      <div
        role="tabpanel"
        id="trip-guide-panel-history"
        aria-labelledby="trip-guide-tab-history"
        hidden={tab !== 'history'}
        className="trip-guide-panel"
      >
        <div className="max-w-5xl mx-auto px-5 md:px-6 pt-10">
          <ThailandHistory />
        </div>
      </div>
    </div>
  );
}

export default function ThailandItinerary() {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [vibe, setVibe] = useState<Vibe | null>(null);
  const [openIds, setOpenIds] = useState<Set<ChapterId>>(new Set<ChapterId>(['bangkok-arrival']));
  const [activeStop, setActiveStop] = useState<StopId | null>(null);
  const [highlight, setHighlight] = useState<ChapterId | null>(null);
  const refs = useRef<Partial<Record<ChapterId, HTMLElement | null>>>({});
  const filterRef = useRef<HTMLDivElement>(null);

  // Publish the sticky chapter-filter height so chapter cards scroll clear of it.
  useEffect(() => {
    const el = filterRef.current;
    if (!el) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty('--trip-filter-h', `${Math.round(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--trip-filter-h');
    };
  }, []);

  const visible = useMemo(() => {
    return CHAPTERS.filter((c) => {
      if (chapterFilter !== 'all') {
        if (chapterFilter === 'bangkok-arrival') {
          if (c.stop !== 'bangkok') return false;
        } else if (c.id !== chapterFilter) return false;
      }
      if (vibe) {
        const has = c.vibes.includes(vibe) || c.days.some((d) => d.vibes.includes(vibe)) || c.places.some((p) => p.vibes.includes(vibe));
        if (!has) return false;
      }
      return true;
    });
  }, [chapterFilter, vibe]);

  const toggle = (id: ChapterId) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const scrollToChapter = (id: ChapterId) => {
    setOpenIds((prev) => new Set(prev).add(id));
    requestAnimationFrame(() => {
      refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    setHighlight(id);
    window.setTimeout(() => setHighlight((h) => (h === id ? null : h)), 2200);
  };

  const selectStop = (stop: StopId) => {
    setActiveStop(stop);
    setVibe(null);
    const s = STOPS.find((x) => x.id === stop)!;
    setChapterFilter(stop === 'bangkok' ? 'bangkok-arrival' : s.chapters[0]);
    window.setTimeout(() => scrollToChapter(s.chapters[0]), 60);
  };

  const allOpen = visible.length > 0 && visible.every((c) => openIds.has(c.id));

  return (
    <div>
      {/* Overview */}
      <section id="map" className="trip-anchor max-w-6xl mx-auto px-5 md:px-6 pt-14 md:pt-20">
        <p className="text-xs tracking-[0.3em] uppercase text-center" style={{ color: 'var(--accent)' }}>
          Our Route · Dec 24, 2026 – Jan 26, 2027
        </p>
        <h2
          className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl text-center mt-2"
          style={{ color: 'var(--heading-color)' }}
        >
          Thailand Trip Details
        </h2>
        <p className="text-center max-w-2xl mx-auto mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--muted-text)' }}>
          Five weeks, five regions: Bangkok, the mountains of Chiang Mai, the ancient ruins of Ayutthaya, an off-road
          motorcycle adventure through western Thailand, and the beaches of south Phuket. Tap a stop on the map to jump
          into that chapter.
        </p>

        <div className="grid md:grid-cols-[minmax(0,380px)_1fr] gap-8 items-center mt-10">
          <div
            className="rounded-3xl border p-4 md:p-6"
            style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
          >
            <RouteMap activeStop={activeStop} onSelect={selectStop} />
          </div>
          <ol className="grid gap-3">
            {[
              ['bangkok', '✈️', 'Bangkok arrival', 'Dec 26–27'],
              ['chiang-mai', '🛕', 'Chiang Mai & the north', 'Dec 28 – Jan 3'],
              ['ayutthaya', '🚲', 'Ayutthaya temple treasure hunt', 'Jan 4–7'],
              ['kanchanaburi', '🏍️', 'Wild West motorcycle tour', 'Jan 8–16'],
              ['bangkok', '🛕', 'Back in Bangkok', 'Jan 16–18'],
              ['phuket', '🌊', 'South Phuket beaches & snorkeling', 'Jan 18–25'],
            ].map(([stop, emoji, label, dates], i) => (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStop(stop as StopId);
                    setVibe(null);
                    setChapterFilter(stop === 'bangkok' ? 'bangkok-arrival' : STOPS.find((s) => s.id === stop)!.chapters[0]);
                    const target: ChapterId =
                      i === 0 ? 'bangkok-arrival' : i === 4 ? 'bangkok-return' : STOPS.find((s) => s.id === stop)!.chapters[0];
                    window.setTimeout(() => scrollToChapter(target), 60);
                  }}
                  className="w-full flex items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors hover:opacity-90"
                  style={{
                    background: 'var(--card-bg)',
                    borderColor: activeStop === stop ? 'var(--accent)' : 'var(--card-border)',
                  }}
                >
                  <span
                    className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'rgba(var(--accent-rgb), 0.15)', color: 'var(--accent)' }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-lg" aria-hidden="true">{emoji}</span>
                  <span className="flex-1 font-semibold" style={{ color: 'var(--heading-color)' }}>
                    {label}
                  </span>
                  <span className="text-xs whitespace-nowrap" style={{ color: 'var(--muted-text)' }}>
                    {dates}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ThailandTripGuide />

      <ThailandFollowTeaser />

      {/* Filters + chapters */}
      <section id="itinerary" className="trip-anchor max-w-4xl mx-auto px-5 md:px-6 pt-16">
        <div
          ref={filterRef}
          className="trip-sticky-under-jump sticky z-20 -mx-2 px-2 py-3 rounded-2xl backdrop-blur"
          style={{ background: 'var(--nav-bg)' }}
        >
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" role="group" aria-label="Filter by chapter">
            {CHAPTER_FILTERS.map((f) => {
              const on = chapterFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setChapterFilter(f.id);
                    setActiveStop(null);
                    if (f.id !== 'all') setOpenIds((p) => new Set(p).add(f.id === 'bangkok-arrival' ? 'bangkok-arrival' : (f.id as ChapterId)));
                  }}
                  className="shrink-0 rounded-full px-3.5 py-1.5 text-sm border transition-colors"
                  style={{
                    background: on ? 'var(--accent)' : 'transparent',
                    color: on ? '#fff' : 'var(--foreground)',
                    borderColor: on ? 'var(--accent)' : 'var(--category-border)',
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <div className="flex gap-2 overflow-x-auto [scrollbar-width:none]" role="group" aria-label="Filter by vibe">
            {VIBES.map((v) => {
              const on = vibe === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setVibe(on ? null : v.id)}
                  className="shrink-0 rounded-full px-3 py-1 text-xs border transition-colors"
                  style={{
                    background: on ? 'rgba(var(--accent-rgb), 0.18)' : 'transparent',
                    color: on ? 'var(--accent)' : 'var(--muted-text)',
                    borderColor: on ? 'var(--accent)' : 'var(--category-border)',
                  }}
                >
                  <span aria-hidden="true">{v.emoji}</span> {v.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 mb-4 text-sm" style={{ color: 'var(--muted-text)' }}>
          <span>
            {visible.length} {visible.length === 1 ? 'chapter' : 'chapters'}
            {vibe ? ` · ${VIBES.find((v) => v.id === vibe)!.label}` : ''}
          </span>
          <button
            type="button"
            onClick={() =>
              setOpenIds((prev) => {
                const next = new Set(prev);
                visible.forEach((c) => (allOpen ? next.delete(c.id) : next.add(c.id)));
                return next;
              })
            }
            className="underline underline-offset-2"
            style={{ color: 'var(--accent)' }}
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="space-y-4">
          {visible.map((c, i) => (
            <ChapterCard
              key={c.id}
              chapter={c}
              index={i}
              open={openIds.has(c.id)}
              onToggle={() => toggle(c.id)}
              vibe={vibe}
              highlighted={highlight === c.id}
              registerRef={(el) => {
                refs.current[c.id] = el;
              }}
            />
          ))}
          {visible.length === 0 && (
            <p className="text-center py-10" style={{ color: 'var(--muted-text)' }}>
              No chapters match that combination.{' '}
              <button
                type="button"
                className="underline"
                style={{ color: 'var(--accent)' }}
                onClick={() => {
                  setChapterFilter('all');
                  setVibe(null);
                }}
              >
                Show everything
              </button>
            </p>
          )}
        </div>
        <p className="text-xs text-center mt-6" style={{ color: 'var(--muted-text)' }}>
          Plans can change on the road — that&apos;s half the adventure. Follow along as we post stories from each stop.
        </p>
      </section>

      <div className="max-w-5xl mx-auto px-5 md:px-6 pt-16">
        <MotorcycleSpotlight />
      </div>

      <div className="max-w-5xl mx-auto px-5 md:px-6 pt-16">
        <ReaderGuide />
      </div>
    </div>
  );
}
