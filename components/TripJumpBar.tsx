'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Sticky "Jump To" pill bar for content-rich trip pages.
 * Sits directly under the fixed site nav (compact nav = 56px tall on mobile & desktop once scrolled).
 * Pills with a `tab` switch the Thailand Trip Guide tabs via a window CustomEvent
 * ('km-trip-guide-tab') before scrolling to their target.
 */

export const TRIP_GUIDE_TAB_EVENT = 'km-trip-guide-tab';
export type TripGuideTab = 'flights' | 'hotels' | 'history';

export interface JumpItem {
  key: string;
  label: string;
  /** id of the element to scroll to */
  target: string;
  /** ids whose position decides when this pill is "active" (defaults to [target]) */
  spy?: string[];
  tab?: TripGuideTab;
}

const NAV_H = 56;

export function scrollToTripTarget(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

export default function TripJumpBar({ items, label = 'Jump to' }: { items: JumpItem[]; label?: string }) {
  const barRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const lockRef = useRef<number>(0);
  const [active, setActive] = useState<string>(items[0]?.key ?? '');

  // Publish the bar's height so sticky chapter filters can sit right below it.
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty('--trip-jump-h', `${Math.round(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty('--trip-jump-h');
    };
  }, []);

  const jumpH = () => barRef.current?.getBoundingClientRect().height ?? 52;

  // Scroll-spy: highlight the pill for the section currently under the bars.
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      if (Date.now() < lockRef.current) return;
      const line = NAV_H + jumpH() + 28;
      let current = items[0]?.key ?? '';
      let bestTop = -Infinity;
      for (const item of items) {
        for (const id of item.spy ?? [item.target]) {
          const el = document.getElementById(id);
          if (!el || el.getClientRects().length === 0) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= line && top > bestTop) {
            bestTop = top;
            current = item.key;
          }
        }
      }
      // Bottom of page: last section wins.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.key ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  // Keep the active pill visible inside the horizontal scroller.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const pill = row.querySelector<HTMLElement>(`[data-jump-key="${active}"]`);
    if (!pill) return;
    const left = pill.offsetLeft;
    const right = left + pill.offsetWidth;
    if (left < row.scrollLeft + 8) row.scrollTo({ left: Math.max(0, left - 16), behavior: 'smooth' });
    else if (right > row.scrollLeft + row.clientWidth - 8)
      row.scrollTo({ left: right - row.clientWidth + 16, behavior: 'smooth' });
  }, [active]);

  const onPick = useCallback((item: JumpItem) => {
    setActive(item.key);
    lockRef.current = Date.now() + 1200;
    if (item.tab) {
      window.dispatchEvent(new CustomEvent(TRIP_GUIDE_TAB_EVENT, { detail: { tab: item.tab } }));
    }
    // Let a tab switch lay out before measuring the scroll target.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        scrollToTripTarget(item.target);
      })
    );
      }, []);

  return (
    <div
      ref={barRef}
      className="trip-jump-bar sticky top-[56px] z-30 w-full"
      role="navigation"
      aria-label="Jump to a section of this trip"
    >
      <div
        ref={rowRef}
        className="trip-jump-row mx-auto flex max-w-6xl items-center gap-2 overflow-x-auto px-4 py-2 md:justify-center md:px-6"
      >
        <span
          className="trip-jump-label hidden shrink-0 pr-1 text-[11px] uppercase tracking-[0.22em] sm:inline"
          aria-hidden="true"
        >
          {label}
        </span>
        {items.map((item) => {
          const on = active === item.key;
          return (
            <button
              key={item.key}
              type="button"
              data-jump-key={item.key}
              aria-current={on ? 'location' : undefined}
              onClick={() => onPick(item)}
              className={`trip-jump-pill shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium leading-none ${
                on ? 'is-active' : ''
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
