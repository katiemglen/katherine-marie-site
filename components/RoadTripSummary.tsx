'use client';

import { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { r2Image } from '@/lib/r2';
import { EAST_COAST_GEO, WEST_COAST_GEO } from '@/lib/roadTripMapGeo';
import {
  ROAD_TRIP_SUMMARIES,
  ROAD_VIBES,
  type RoadTripSlug,
  type RoadVibe,
  type RouteStop,
  type TripChapter,
} from '@/lib/roadTripSummaries';

export interface SummaryPostItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image?: string;
  imageCount: number;
}

function formatShortDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function VibeBadges({ vibes }: { vibes: RoadVibe[] }) {
  if (!vibes.length) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {vibes.map((v) => {
        const meta = ROAD_VIBES.find((x) => x.id === v)!;
        return (
          <span
            key={v}
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] tracking-wide"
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

function InteractiveRouteMap({
  tripSlug,
  activeStopId,
  onSelectStop,
}: {
  tripSlug: RoadTripSlug;
  activeStopId: string;
  onSelectStop: (stop: RouteStop) => void;
}) {
  const config = ROAD_TRIP_SUMMARIES[tripSlug];
  const { map } = config;

  const stopById = useMemo(() => {
    const m = new Map<string, RouteStop>();
    for (const s of map.stops) m.set(s.id, s);
    return m;
  }, [map.stops]);

  const segments = useMemo(() => {
    return map.routeOrder.slice(0, -1).map((fromId, i) => {
      const a = stopById.get(fromId)!;
      const b = stopById.get(map.routeOrder[i + 1])!;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const bend = Math.min(28, len * 0.16) * (i % 2 === 0 ? 1 : -1);
      const cx = mx + (-dy / len) * bend;
      const cy = my + (dx / len) * bend;
      return `M${a.x} ${a.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x} ${b.y}`;
    });
  }, [map.routeOrder, stopById]);

  const geo = tripSlug === 'east-coast-2019' ? EAST_COAST_GEO : WEST_COAST_GEO;
  const gradId = 'land-grad-' + tripSlug;
  const clipId = 'map-clip-' + tripSlug;
  const [, , vbW, vbH] = geo.viewBox.split(' ').map(Number);

  return (
    <svg
      viewBox={geo.viewBox}
      role="group"
      aria-label={map.ariaLabel}
      className="w-full h-auto mx-auto select-none block rounded-xl overflow-hidden"
      style={{ maxWidth: 620 }}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(var(--accent-rgb), 0.30)" />
          <stop offset="100%" stopColor="rgba(var(--accent-rgb), 0.16)" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="0" y="0" width={vbW} height={vbH} />
        </clipPath>
      </defs>

      <g clipPath={'url(#' + clipId + ')'}>
        {/* water */}
        <rect x="0" y="0" width={vbW} height={vbH} fill="rgba(96, 146, 166, 0.13)" />

        {/* neighboring countries (Mexico, Cuba, Bahamas) */}
        {geo.neighbors.map((d, i) => (
          <path
            key={'nb-' + i}
            d={d}
            fill="var(--section-alt-bg)"
            fillOpacity={0.85}
            stroke="var(--muted-text)"
            strokeOpacity={0.35}
            strokeWidth={0.6}
            strokeLinejoin="round"
          />
        ))}

        {/* Canada: soft parchment, slightly cooler than the US */}
        <path d={geo.canada} fill="var(--section-alt-bg)" stroke="none" />
        <path d={geo.canada} fill="rgba(128, 146, 128, 0.10)" stroke="none" />

        {/* United States: warm accent wash */}
        <path d={geo.usa} fill="var(--background)" stroke="none" />
        <path d={geo.usa} fill={'url(#' + gradId + ')'} stroke="none" />

        {/* visited states & provinces: subtle deeper tint */}
        {geo.states.map((st, i) =>
          st.visited ? (
            <path key={'v-' + i} d={st.d} fill="rgba(var(--accent-rgb), 0.17)" stroke="none" />
          ) : null
        )}

        {/* state & province borders */}
        {geo.states.map((st, i) => (
          <path
            key={'s-' + i}
            d={st.d}
            fill="none"
            stroke="var(--muted-text)"
            strokeOpacity={0.42}
            strokeWidth={0.55}
            strokeLinejoin="round"
          />
        ))}

        {/* Great Lakes & other large lakes */}
        {geo.lakes.map((d, i) => (
          <path
            key={'l-' + i}
            d={d}
            fill="rgba(96, 146, 166, 0.24)"
            stroke="rgba(96, 146, 166, 0.55)"
            strokeWidth={0.5}
            strokeLinejoin="round"
          />
        ))}

        {/* coastlines & country borders */}
        <path d={geo.canada} fill="none" stroke="var(--muted-text)" strokeOpacity={0.75} strokeWidth={0.9} strokeLinejoin="round" />
        <path d={geo.usa} fill="none" stroke="var(--accent)" strokeOpacity={0.8} strokeWidth={1} strokeLinejoin="round" />
      </g>

      {/* country & water labels */}
      {map.mapLabels.map((w) =>
        w.kind === 'country' ? (
          <text
            key={w.text}
            x={w.x}
            y={w.y}
            textAnchor="middle"
            fontSize="11"
            letterSpacing="2.6"
            fontWeight="600"
            fill="var(--muted-text)"
            opacity="0.62"
            style={{ paintOrder: 'stroke', stroke: 'var(--background)', strokeWidth: 3, strokeLinejoin: 'round' }}
          >
            {w.text}
          </text>
        ) : (
          <text
            key={w.text}
            x={w.x}
            y={w.y}
            textAnchor="middle"
            fontSize="10.5"
            fontStyle="italic"
            fill="var(--muted-text)"
            opacity="0.78"
          >
            {w.text}
          </text>
        )
      )}

      {segments.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2.1"
          strokeDasharray="5 5"
          strokeLinecap="round"
          opacity="0.82"
        >
          <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1.8s" repeatCount="indefinite" />
        </path>
      ))}

      {map.stops.map((s) => {
        const active = activeStopId === s.id;
        return (
          <g
            key={s.id}
            role="button"
            tabIndex={0}
            data-stop-id={s.id}
            aria-label={`${s.label} (${s.days})`}
            aria-pressed={active}
            onClick={() => onSelectStop(s)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectStop(s);
              }
            }}
            className="cursor-pointer outline-none"
          >
            {active && <circle cx={s.x} cy={s.y} r="17" fill="rgba(var(--accent-rgb), 0.25)" />}
            <circle
              cx={s.x}
              cy={s.y}
              r={active ? 10.5 : 8.5}
              fill={active ? 'var(--accent)' : 'var(--background)'}
              stroke="var(--accent)"
              strokeWidth="2.4"
            />
            <text
              x={s.x}
              y={s.y + 3.2}
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill={active ? '#fff' : 'var(--accent)'}
            >
              {s.pin}
            </text>
            <text
              x={s.x + s.labelDx}
              y={s.y + s.labelDy}
              textAnchor={s.labelAnchor}
              fontSize="10.5"
              fontWeight={active ? '700' : '600'}
              fill={active ? 'var(--accent)' : 'var(--heading-color)'}
              style={{ paintOrder: 'stroke', stroke: 'var(--background)', strokeWidth: 3.2, strokeLinejoin: 'round' }}
            >
              {s.shortLabel}
            </text>
            <circle cx={s.x} cy={s.y} r="19" fill="transparent" />
          </g>
        );
      })}
    </svg>
  );
}

function ChapterCard({
  chapter,
  posts,
  isOpen,
  isHighlighted,
  onToggle,
}: {
  chapter: TripChapter;
  posts: SummaryPostItem[];
  isOpen: boolean;
  isHighlighted: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      id={chapter.id}
      className="trip-anchor rounded-2xl border transition-all duration-300 overflow-hidden"
      style={{
        borderColor: isHighlighted ? 'var(--accent)' : 'var(--glass-border)',
        background: 'var(--glass-bg)',
        boxShadow: isHighlighted ? '0 0 0 2px rgba(var(--accent-rgb), 0.25)' : undefined,
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-left px-5 py-5 md:px-7 md:py-6 flex items-start justify-between gap-4 hover:opacity-95 transition-opacity cursor-pointer"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.2em] uppercase">
            <span style={{ color: 'var(--accent)' }} className="font-semibold">
              {chapter.number}
            </span>
            <span style={{ color: 'var(--muted-text)' }}>·</span>
            <span style={{ color: 'var(--muted-text)' }}>{chapter.days}</span>
          </div>
          <h3
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mt-1.5 leading-snug"
            style={{ color: 'var(--heading-color)' }}
          >
            {chapter.title}
          </h3>
          <p className="text-xs md:text-sm mt-1" style={{ color: 'var(--muted-text)' }}>
            {chapter.regions}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <VibeBadges vibes={chapter.vibes} />
            <span
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium"
              style={{
                background: 'rgba(var(--accent-rgb), 0.14)',
                color: 'var(--accent)',
              }}
            >
              {posts.length} {posts.length === 1 ? 'Story' : 'Stories'}
            </span>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 w-9 h-9 rounded-full border flex items-center justify-center text-sm transition-transform duration-200 mt-1"
          style={{
            borderColor: 'var(--glass-border)',
            color: 'var(--accent)',
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          ▾
        </span>
      </button>

      {isOpen && (
        <div
          className="px-5 pb-6 md:px-7 md:pb-7 border-t"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <p
            className="mt-4 text-sm md:text-base leading-relaxed max-w-3xl"
            style={{ color: 'var(--foreground)' }}
          >
            {chapter.summary}
          </p>

          {chapter.highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {chapter.highlights.map((hl) => (
                <span
                  key={hl}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs"
                  style={{
                    borderColor: 'var(--category-border)',
                    background: 'var(--category-bg)',
                    color: 'var(--category-text)',
                  }}
                >
                  <span aria-hidden="true">✦</span>
                  {hl}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group rounded-xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--glass-border)',
                  background: 'var(--background)',
                }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/10">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center text-xs uppercase tracking-widest"
                      style={{ color: 'var(--muted-text)' }}
                    >
                      Journal Story
                    </div>
                  )}
                  {post.imageCount > 0 && (
                    <span
                      className="absolute bottom-2 right-2 rounded-full px-2 py-0.5 text-[11px] font-medium text-white"
                      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
                    >
                      📷 {post.imageCount}
                    </span>
                  )}
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent)' }}>
                    {formatShortDate(post.date)}
                  </p>
                  <h4
                    className="font-[family-name:var(--font-playfair)] text-lg leading-snug mt-1 group-hover:underline"
                    style={{ color: 'var(--heading-color)' }}
                  >
                    {post.title}
                  </h4>
                  {post.excerpt && (
                    <p
                      className="text-xs leading-relaxed mt-2 line-clamp-2 flex-1"
                      style={{ color: 'var(--muted-text)' }}
                    >
                      {post.excerpt}
                    </p>
                  )}
                  <span
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium tracking-wide"
                    style={{ color: 'var(--accent)' }}
                  >
                    Read story →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

export default function RoadTripSummary({
  tripSlug,
  posts,
}: {
  tripSlug: RoadTripSlug;
  posts: SummaryPostItem[];
}) {
  const config = ROAD_TRIP_SUMMARIES[tripSlug];
  const [activeStopId, setActiveStopId] = useState<string>(config.map.stops[0].id);
  const [selectedVibe, setSelectedVibe] = useState<RoadVibe | 'all'>('all');
  const [highlightedChapter, setHighlightedChapter] = useState<string | null>(null);
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const ch of config.chapters) init[ch.id] = true;
    return init;
  });

  const chaptersRef = useRef<HTMLDivElement>(null);

  const postsBySlug = useMemo(() => {
    const m = new Map<string, SummaryPostItem>();
    for (const p of posts) m.set(p.slug, p);
    return m;
  }, [posts]);

  const activeStop = useMemo(
    () => config.map.stops.find((s) => s.id === activeStopId) ?? config.map.stops[0],
    [config.map.stops, activeStopId]
  );

  const activeStopPosts = useMemo(
    () => activeStop.featuredSlugs.map((slug) => postsBySlug.get(slug)).filter(Boolean) as SummaryPostItem[],
    [activeStop, postsBySlug]
  );

  const visibleChapters = useMemo(() => {
    if (selectedVibe === 'all') return config.chapters;
    return config.chapters.filter((ch) => ch.vibes.includes(selectedVibe));
  }, [config.chapters, selectedVibe]);

  // Safety check: include any post not explicitly mapped in a chapter so zero posts can ever be orphaned
  const unmappedPosts = useMemo(() => {
    const mapped = new Set<string>();
    for (const ch of config.chapters) {
      for (const s of ch.postSlugs) mapped.add(s);
    }
    return posts.filter((p) => !mapped.has(p.slug));
  }, [config.chapters, posts]);

  const handleSelectStop = (stop: RouteStop) => {
    setActiveStopId(stop.id);
    setSelectedVibe('all');
    setOpenChapters((prev) => ({ ...prev, [stop.chapterId]: true }));
    setHighlightedChapter(stop.chapterId);
  };

  const jumpToChapter = (chapterId: string) => {
    setSelectedVibe('all');
    setOpenChapters((prev) => ({ ...prev, [chapterId]: true }));
    setHighlightedChapter(chapterId);
    const el = document.getElementById(chapterId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const allExpanded = visibleChapters.every((ch) => openChapters[ch.id]);
  const toggleAllChapters = () => {
    const next = !allExpanded;
    const updated: Record<string, boolean> = { ...openChapters };
    for (const ch of visibleChapters) updated[ch.id] = next;
    setOpenChapters(updated);
  };

  const visibleStoryCount = useMemo(() => {
    const slugs = new Set<string>();
    for (const ch of visibleChapters) {
      for (const s of ch.postSlugs) {
        if (postsBySlug.has(s)) slugs.add(s);
      }
    }
    return slugs.size;
  }, [visibleChapters, postsBySlug]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16 space-y-16">
      {/* 1. Editorial Intro & Verified Final Stats */}
      <section id="trip-overview" aria-labelledby="trip-final-stats-heading" className="trip-anchor">
        <div className="max-w-3xl">
          <p className="text-xs tracking-[0.28em] uppercase" style={{ color: 'var(--accent)' }}>
            {config.eyebrow}
          </p>
          <h2
            id="trip-final-stats-heading"
            className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl mt-2 leading-tight"
            style={{ color: 'var(--heading-color)' }}
          >
            {config.headline}
          </h2>
          <p className="mt-4 text-base md:text-lg leading-relaxed" style={{ color: 'var(--foreground)' }}>
            {config.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {config.finalStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-0.5"
              style={{
                borderColor: 'var(--glass-border)',
                background: 'var(--glass-bg)',
              }}
            >
              <div
                className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl font-bold"
                style={{ color: 'var(--accent)' }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs sm:text-sm font-semibold tracking-wide uppercase mt-1"
                style={{ color: 'var(--heading-color)' }}
              >
                {stat.label}
              </div>
              <div className="text-xs mt-1 leading-snug" style={{ color: 'var(--muted-text)' }}>
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive Route Map */}
      <section
        id="interactive-route-map"
        aria-labelledby="route-map-heading"
        className="trip-anchor rounded-3xl border p-5 sm:p-7 md:p-9"
        style={{
          borderColor: 'var(--glass-border)',
          background: 'var(--section-alt-bg)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase" style={{ color: 'var(--accent)' }}>
              Interactive Route Map
            </p>
            <h2
              id="route-map-heading"
              className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl mt-1"
              style={{ color: 'var(--heading-color)' }}
            >
              Every Stop Along the Loop
            </h2>
          </div>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--muted-text)' }}>
            Tap any pin or stop button to explore its stories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div
            className="lg:col-span-7 rounded-2xl border p-3 sm:p-4"
            style={{
              borderColor: 'var(--glass-border)',
              background: 'var(--background)',
            }}
          >
            <InteractiveRouteMap
              tripSlug={tripSlug}
              activeStopId={activeStop.id}
              onSelectStop={handleSelectStop}
            />
          </div>

          {/* Active Stop Detail Panel */}
          <div
            className="lg:col-span-5 rounded-2xl border overflow-hidden flex flex-col"
            style={{
              borderColor: 'rgba(var(--accent-rgb), 0.4)',
              background: 'var(--background)',
            }}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/10">
              <img
                src={r2Image(activeStop.heroImage)}
                alt={activeStop.label}
                className="w-full h-full object-cover"
              />
              <span
                className="absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)' }}
              >
                Stop {activeStop.pin} · {activeStop.days}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-xs uppercase tracking-[0.2em]" style={{ color: 'var(--accent)' }}>
                {activeStop.region}
              </p>
              <h3
                className="font-[family-name:var(--font-playfair)] text-2xl mt-1"
                style={{ color: 'var(--heading-color)' }}
              >
                {activeStop.label}
              </h3>
              <p className="text-sm leading-relaxed mt-2" style={{ color: 'var(--foreground)' }}>
                {activeStop.summary}
              </p>

              {activeStopPosts.length > 0 && (
                <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--glass-border)' }}>
                  <p className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: 'var(--muted-text)' }}>
                    Featured Stories From This Stop
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeStopPosts.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/posts/${p.slug}`}
                        className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-opacity hover:opacity-80"
                        style={{
                          borderColor: 'var(--category-border)',
                          background: 'var(--category-bg)',
                          color: 'var(--category-text)',
                        }}
                      >
                        <span>{p.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => jumpToChapter(activeStop.chapterId)}
                className="mt-5 w-full rounded-xl py-2.5 px-4 text-sm font-medium transition-opacity hover:opacity-90 cursor-pointer"
                style={{
                  background: 'var(--accent)',
                  color: '#ffffff',
                }}
              >
                Jump to Chapter Below ↓
              </button>
            </div>
          </div>
        </div>

        {/* Quick-Jump Stop Pills (easy mobile tapping at 375px!) */}
        <div className="mt-6 flex flex-wrap gap-2" role="list" aria-label="Quick jump route stops">
          {config.map.stops.map((stop) => {
            const isActive = stop.id === activeStop.id;
            return (
              <button
                key={stop.id}
                type="button"
                onClick={() => handleSelectStop(stop)}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={{
                  borderColor: isActive ? 'var(--accent)' : 'var(--glass-border)',
                  background: isActive ? 'var(--accent)' : 'var(--background)',
                  color: isActive ? '#ffffff' : 'var(--foreground)',
                }}
              >
                <span className="opacity-80">{stop.pin}.</span>
                <span>{stop.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive Chapters & Complete Story Archive */}
      <section ref={chaptersRef} id="chapters" aria-labelledby="chapters-heading" className="trip-anchor">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.28em] uppercase" style={{ color: 'var(--accent)' }}>
              Story Archive · Chronological Chapters
            </p>
            <h2
              id="chapters-heading"
              className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mt-1"
              style={{ color: 'var(--heading-color)' }}
            >
              Read the Trip Leg by Leg
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.18em]" style={{ color: 'var(--muted-text)' }}>
              Showing {visibleStoryCount} of {posts.length} stories
            </span>
            <button
              type="button"
              onClick={toggleAllChapters}
              className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-80 cursor-pointer"
              style={{
                borderColor: 'var(--glass-border)',
                background: 'var(--glass-bg)',
                color: 'var(--heading-color)',
              }}
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Vibe Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter trip chapters by vibe">
          <button
            type="button"
            onClick={() => setSelectedVibe('all')}
            aria-pressed={selectedVibe === 'all'}
            className="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
            style={{
              borderColor: selectedVibe === 'all' ? 'var(--accent)' : 'var(--glass-border)',
              background: selectedVibe === 'all' ? 'var(--accent)' : 'var(--glass-bg)',
              color: selectedVibe === 'all' ? '#ffffff' : 'var(--foreground)',
            }}
          >
            All Legs ({config.chapters.length})
          </button>
          {ROAD_VIBES.map((vibe) => {
            const count = config.chapters.filter((ch) => ch.vibes.includes(vibe.id)).length;
            if (count === 0) return null;
            const active = selectedVibe === vibe.id;
            return (
              <button
                key={vibe.id}
                type="button"
                onClick={() => setSelectedVibe(vibe.id)}
                aria-pressed={active}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
                style={{
                  borderColor: active ? 'var(--accent)' : 'var(--glass-border)',
                  background: active ? 'var(--accent)' : 'var(--glass-bg)',
                  color: active ? '#ffffff' : 'var(--foreground)',
                }}
              >
                <span aria-hidden="true">{vibe.emoji}</span>
                <span>{vibe.label}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-5">
          {visibleChapters.map((chapter) => {
            const chapterPosts = chapter.postSlugs
              .map((slug) => postsBySlug.get(slug))
              .filter(Boolean) as SummaryPostItem[];
            return (
              <ChapterCard
                key={chapter.id}
                chapter={chapter}
                posts={chapterPosts}
                isOpen={!!openChapters[chapter.id]}
                isHighlighted={highlightedChapter === chapter.id}
                onToggle={() =>
                  setOpenChapters((prev) => ({ ...prev, [chapter.id]: !prev[chapter.id] }))
                }
              />
            );
          })}

          {unmappedPosts.length > 0 && (
            <div className="rounded-2xl border p-6" style={{ borderColor: 'var(--glass-border)', background: 'var(--glass-bg)' }}>
              <h3 className="font-[family-name:var(--font-playfair)] text-2xl mb-4" style={{ color: 'var(--heading-color)' }}>
                More Stories From This Trip
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {unmappedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/posts/${post.slug}`}
                    className="rounded-xl border p-4 block hover:underline"
                    style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
                  >
                    <p className="text-xs" style={{ color: 'var(--accent)' }}>{formatShortDate(post.date)}</p>
                    <p className="font-[family-name:var(--font-playfair)] text-lg mt-1" style={{ color: 'var(--heading-color)' }}>{post.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. By the Numbers Road-Life Spotlight */}
      <section
        id="by-the-numbers"
        aria-labelledby="spotlight-heading"
        className="trip-anchor relative overflow-hidden rounded-3xl border px-5 py-8 sm:px-8 sm:py-10 md:px-10 md:py-12"
        style={{
          borderColor: 'rgba(var(--accent-rgb), 0.45)',
          background:
            'radial-gradient(ellipse at 85% 0%, rgba(var(--accent-rgb), 0.2) 0%, transparent 55%), var(--section-alt-bg)',
        }}
      >
        <p className="text-xs tracking-[0.28em] uppercase" style={{ color: 'var(--accent)' }}>
          {config.spotlight.eyebrow}
        </p>
        <h2
          id="spotlight-heading"
          className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mt-2 leading-tight"
          style={{ color: 'var(--heading-color)' }}
        >
          {config.spotlight.title}
        </h2>
        <p className="mt-3 text-sm md:text-base max-w-3xl leading-relaxed" style={{ color: 'var(--foreground)' }}>
          {config.spotlight.intro}
        </p>

        {config.spotlight.kind === 'east-2019' ? (
          <div className="mt-8 space-y-8">
            {/* Cost Breakdown */}
            <div>
              <h3 className="text-xs uppercase tracking-[0.22em] mb-3" style={{ color: 'var(--muted-text)' }}>
                Budget Breakdown ($4,424 Total)
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {config.spotlight.costBreakdown.map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border p-4"
                    style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
                  >
                    <div
                      className="font-[family-name:var(--font-playfair)] text-2xl font-bold"
                      style={{ color: c.color }}
                    >
                      ${c.amount.toLocaleString()}
                    </div>
                    <div className="text-sm font-medium mt-0.5" style={{ color: 'var(--heading-color)' }}>
                      {c.label}
                    </div>
                    <div className="w-full h-2 rounded-full bg-black/10 overflow-hidden mt-2">
                      <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: c.color }} />
                    </div>
                    <div className="text-[11px] mt-1" style={{ color: 'var(--muted-text)' }}>
                      {c.pct}% of spend
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sleeping Spaces + Quick Facts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                className="lg:col-span-7 rounded-2xl border p-5"
                style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
              >
                <h3 className="text-xs uppercase tracking-[0.22em] mb-4" style={{ color: 'var(--muted-text)' }}>
                  Favorite Car-Camping Sleeping Spaces (45 Nights)
                </h3>
                <div className="space-y-2.5">
                  {config.spotlight.sleepingSpaces.map((s) => (
                    <div key={s.label} className="flex items-center gap-3">
                      <span className="w-28 text-xs sm:text-sm text-right shrink-0" style={{ color: 'var(--muted-text)' }}>
                        {s.label}
                      </span>
                      <div className="flex-1 h-5 rounded-full bg-black/10 overflow-hidden">
                        <div
                          className="h-full rounded-full flex items-center justify-end pr-2 text-[11px] font-bold text-white"
                          style={{
                            width: `${Math.max(14, (s.count / 16) * 100)}%`,
                            background: 'var(--accent)',
                          }}
                        >
                          {s.count}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {config.spotlight.quickFacts.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-2xl border p-4 flex items-center gap-3.5"
                    style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
                  >
                    <span className="text-2xl shrink-0" aria-hidden="true">
                      {f.icon}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span
                          className="font-[family-name:var(--font-playfair)] text-xl font-bold"
                          style={{ color: 'var(--accent)' }}
                        >
                          {f.value}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--heading-color)' }}>
                          {f.label}
                        </span>
                      </div>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--muted-text)' }}>
                        {f.sub}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* Car vs Roof split bar */}
            <div
              className="rounded-2xl border p-5"
              style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-sm">
                <span className="font-semibold" style={{ color: 'var(--heading-color)' }}>
                  🚗 {config.spotlight.carVsRoof.carNights} Nights Car Camping (65%)
                </span>
                <span style={{ color: 'var(--muted-text)' }}>
                  🏠 {config.spotlight.carVsRoof.roofNights} Nights Under a Roof (35%)
                </span>
              </div>
              <div className="w-full h-3.5 rounded-full bg-black/10 overflow-hidden flex">
                <div
                  className="h-full"
                  style={{ width: '65%', background: 'var(--accent)' }}
                />
                <div
                  className="h-full"
                  style={{ width: '35%', background: 'rgba(var(--accent-rgb), 0.35)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {config.spotlight.funStats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border p-4 sm:p-5"
                  style={{ borderColor: 'var(--glass-border)', background: 'var(--background)' }}
                >
                  <div className="text-2xl mb-1.5" aria-hidden="true">
                    {item.icon}
                  </div>
                  <div
                    className="font-[family-name:var(--font-playfair)] text-2xl font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {item.value}
                  </div>
                  <div className="text-sm font-semibold mt-0.5" style={{ color: 'var(--heading-color)' }}>
                    {item.label}
                  </div>
                  {item.sub && (
                    <div className="text-xs mt-1" style={{ color: 'var(--muted-text)' }}>
                      {item.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
          <Link
            href={`/posts/${config.statsSlug}`}
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent)', color: '#ffffff' }}
          >
            <span>{config.statsCtaLabel}</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
