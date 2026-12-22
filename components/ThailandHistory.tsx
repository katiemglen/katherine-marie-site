'use client';

import { useId, useRef, useState } from 'react';
import { CULTURE_GUIDE, HISTORY_ERAS, HISTORY_VIDEOS, type HistoryVideo } from '@/lib/thailandHistory';

function SectionHeading({ eyebrow, title, blurb }: { eyebrow: string; title: string; blurb?: string }) {
  return (
    <div className="text-center">
      <p className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>
        {eyebrow}
      </p>
      <h3
        className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl mt-2"
        style={{ color: 'var(--heading-color)' }}
      >
        {title}
      </h3>
      {blurb && (
        <p className="max-w-2xl mx-auto mt-3 text-sm md:text-base leading-relaxed" style={{ color: 'var(--muted-text)' }}>
          {blurb}
        </p>
      )}
    </div>
  );
}

function QuickTimeline() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const era = HISTORY_ERAS[active];

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % HISTORY_ERAS.length;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + HISTORY_ERAS.length) % HISTORY_ERAS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = HISTORY_ERAS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="mt-14">
      <SectionHeading
        eyebrow="Quick Timeline"
        title="⏳ Thailand Through the Ages"
        blurb="Tap an era to travel through time, from the earliest kingdoms to today."
      />

      <div
        role="tablist"
        aria-label="Eras of Thai history"
        className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 md:gap-3"
      >
        {HISTORY_ERAS.map((e, i) => {
          const on = i === active;
          return (
            <button
              key={e.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${e.id}`}
              aria-selected={on}
              aria-controls={`${baseId}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(ev) => onKeyDown(ev, i)}
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 text-center transition-colors hover:opacity-90 ${
                i === HISTORY_ERAS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
              style={{
                background: on ? 'rgba(var(--accent-rgb), 0.15)' : 'var(--card-bg)',
                borderColor: on ? 'var(--accent)' : 'var(--card-border)',
              }}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                style={{
                  background: on ? 'var(--accent)' : 'rgba(var(--accent-rgb), 0.15)',
                  color: on ? 'var(--background)' : 'var(--accent)',
                }}
                aria-hidden="true"
              >
                {i + 1}
              </span>
              <span className="text-sm font-semibold leading-tight" style={{ color: 'var(--heading-color)' }}>
                <span aria-hidden="true">{e.emoji}</span> {e.name}
              </span>
              <span className="text-[11px] whitespace-nowrap" style={{ color: 'var(--muted-text)' }}>
                {e.years}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${era.id}`}
        className="mt-4 rounded-2xl border p-5 md:p-7"
        style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
      >
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <p className="text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
            Era {active + 1} of {HISTORY_ERAS.length} · {era.years}
          </p>
        </div>
        <h4
          className="font-[family-name:var(--font-playfair)] text-xl md:text-2xl mt-1"
          style={{ color: 'var(--heading-color)' }}
        >
          <span aria-hidden="true">{era.emoji}</span> {era.name}: {era.headline}
        </h4>
        <p className="mt-3 text-sm md:text-base leading-relaxed" style={{ color: 'var(--foreground)' }}>
          {era.body}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {era.highlights.map((h) => (
            <span
              key={h}
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] tracking-wide"
              style={{ background: 'rgba(var(--accent-rgb), 0.12)', color: 'var(--muted-text)' }}
            >
              ◆ {h}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between mt-5 pt-4 border-t" style={{ borderColor: 'var(--card-border)' }}>
          <button
            type="button"
            onClick={() => setActive((a) => Math.max(0, a - 1))}
            disabled={active === 0}
            className="text-sm underline underline-offset-2 disabled:opacity-40 disabled:no-underline"
            style={{ color: 'var(--accent)' }}
          >
            ← Earlier era
          </button>
          <button
            type="button"
            onClick={() => setActive((a) => Math.min(HISTORY_ERAS.length - 1, a + 1))}
            disabled={active === HISTORY_ERAS.length - 1}
            className="text-sm underline underline-offset-2 disabled:opacity-40 disabled:no-underline"
            style={{ color: 'var(--accent)' }}
          >
            Next era →
          </button>
        </div>
      </div>
    </div>
  );
}

function CultureGuide() {
  return (
    <div className="mt-14">
      <SectionHeading
        eyebrow="Culture & People"
        title="🙏 A Quick Guide to Thai Culture"
        blurb="A few friendly essentials that make following along, and visiting, even more meaningful."
      />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CULTURE_GUIDE.map((c) => (
          <li
            key={c.title}
            className="rounded-xl border p-4"
            style={{ background: 'var(--glass-bg)', borderColor: 'var(--glass-border)' }}
          >
            <p className="text-2xl" aria-hidden="true">
              {c.emoji}
            </p>
            <p className="font-semibold mt-2" style={{ color: 'var(--heading-color)' }}>
              {c.title}
              {c.thai && (
                <span className="ml-2 text-xs font-normal" style={{ color: 'var(--accent)' }}>
                  {c.thai}
                </span>
              )}
            </p>
            <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--muted-text)' }}>
              {c.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function VideoCard({ video }: { video: HistoryVideo }) {
  const [playing, setPlaying] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.id}`;
  return (
    <article
      className="rounded-2xl border overflow-hidden flex flex-col"
      style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
      data-video-id={video.id}
    >
      <div className="relative w-full aspect-video bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={`${video.title} — ${video.channel}`}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 w-full h-full"
            aria-label={`Play video: ${video.title} (${video.duration})`}
          >
            <img
              src={video.thumbnail}
              alt=""
              width={960}
              height={540}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.18)' }} aria-hidden="true" />
            <span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-transform group-hover:scale-110"
              style={{ background: 'rgba(var(--accent-rgb), 0.95)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="26" height="26" fill="#1f1a14">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span
              className="absolute bottom-2 right-2 rounded-md px-1.5 py-0.5 text-xs font-semibold text-white"
              style={{ background: 'rgba(0,0,0,0.75)' }}
              aria-hidden="true"
            >
              {video.duration}
            </span>
          </button>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[11px] tracking-[0.2em] uppercase" style={{ color: 'var(--accent)' }}>
          {video.angle} · {video.channel}
        </p>
        <h4 className="font-semibold mt-1 leading-snug" style={{ color: 'var(--heading-color)' }}>
          {video.title}
        </h4>
        <p className="text-sm mt-2 leading-relaxed flex-1" style={{ color: 'var(--muted-text)' }}>
          {video.takeaway}
        </p>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 self-start mt-3 rounded-full border px-3 py-1.5 text-xs transition-colors hover:opacity-80"
          style={{
            borderColor: 'var(--category-border)',
            background: 'var(--category-bg)',
            color: 'var(--category-text)',
          }}
        >
          <span>Watch on YouTube</span>
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}

export default function ThailandHistory() {
  return (
    <section
      id="thailand-history"
      className="scroll-mt-24 relative overflow-hidden rounded-3xl border px-5 py-8 md:px-10 md:py-12"
      style={{
        borderColor: 'rgba(var(--accent-rgb), 0.45)',
        background:
          'radial-gradient(ellipse at 15% 0%, rgba(var(--accent-rgb), 0.22) 0%, transparent 55%), var(--section-alt-bg)',
      }}
    >
      <p className="text-xs tracking-[0.3em] uppercase" style={{ color: 'var(--accent)' }}>
        Learn Along the Way
      </p>
      <h2
        className="font-[family-name:var(--font-playfair)] text-3xl md:text-5xl mt-2 leading-tight"
        style={{ color: 'var(--heading-color)' }}
      >
        📜 History &amp; Culture of Thailand
      </h2>
      <div className="mt-4 space-y-3 text-base md:text-lg max-w-3xl leading-relaxed" style={{ color: 'var(--foreground)' }}>
        <p>
          Thai people call their country <strong>Mueang Thai</strong> (เมืองไทย), the <strong>&ldquo;Land of the Free.&rdquo;</strong>{' '}
          Thailand is the only country in Southeast Asia that was never colonized by a European power, and that
          independence helped its language, royal traditions and Buddhist way of life grow on their own terms.
        </p>
        <p>
          Knowing a little of that story brings each stop to life: the golden temples of{' '}
          <strong>Bangkok</strong>, the royal capital since 1782; the misty mountains of <strong>Chiang Mai</strong>, once
          the heart of the northern Lanna Kingdom; the brick ruins of <strong>Ayutthaya</strong>, a 400-year-old trading
          capital; and the sun-soaked islands of the <strong>south</strong>, shaped by centuries of sea trade. Here&apos;s a
          quick, friendly guide before we hit the road.
        </p>
      </div>

      <QuickTimeline />
      <CultureGuide />

      <div className="mt-14">
        <SectionHeading
          eyebrow="Watch & Learn"
          title="🎬 Quick Animated History Videos"
          blurb="Short, animated and highly rated. Tap play to watch right here."
        />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {HISTORY_VIDEOS.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
