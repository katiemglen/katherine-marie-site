'use client';

import Link from 'next/link';
import TiltCard from './TiltCard';

interface TripPanel {
  slug: string;
  title: string;
  coverImage: string;
  postCount: number;
  days?: number;
  /** Optional custom line under the title (e.g. "Coming Soon"); defaults to "N Days · N Posts". */
  meta?: string;
}

export default function TripSplitScreen({ trips, columns = 2 }: { trips: TripPanel[]; columns?: 1 | 2 }) {
  return (
    <section className={`grid ${columns === 2 ? 'md:grid-cols-2' : 'grid-cols-1'} photo-enhanced`}>
      {trips.map((trip) =>
        columns === 1 && trip.coverImage ? (
          <TiltCard key={trip.slug} className="relative">
            <Link
              href={`/trips/${trip.slug}`}
              className="relative block overflow-hidden group cursor-pointer"
              style={{ background: '#0e2c2f' }}
            >
              {/* Full-width panoramic image completely above the bottom info bar so water & boat stay 100% visible */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[2/1] md:aspect-[2.45/1] overflow-hidden">
                <img
                  src={trip.coverImage}
                  alt={trip.title}
                  className="w-full h-full object-cover object-[58%_82%] transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Gold tint on hover */}
                <div className="absolute inset-0 bg-[rgba(196,136,42,0)] group-hover:bg-[rgba(196,136,42,0.15)] transition-colors duration-500" />
                {/* CTA on hover */}
                <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="text-white text-lg tracking-[0.15em] uppercase font-light drop-shadow">
                    Explore Trip →
                  </span>
                </div>
              </div>

              {/* Clean info bar sitting underneath the panoramic photo */}
              <div
                className="relative z-10 px-6 py-5 md:px-10 md:py-7"
                style={{
                  background: 'linear-gradient(135deg, #0f3a3e 0%, #144d52 100%)',
                  borderTop: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-white mb-1">
                  {trip.title}
                </h2>
                <p className="text-white/80 text-sm tracking-wide">
                  {trip.meta ?? `${trip.days} Days · ${trip.postCount} Posts`}
                </p>
              </div>
            </Link>
          </TiltCard>
        ) : (
          <TiltCard key={trip.slug} className="relative">
            <Link
              href={`/trips/${trip.slug}`}
              className="relative block min-h-[50vh] md:min-h-[60vh] overflow-hidden group cursor-pointer"
            >
              {/* Image (or a photo-free gradient panel until a trip has a cover photo) */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
                {trip.coverImage ? (
                  <img
                    src={trip.coverImage}
                    alt={trip.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    aria-hidden="true"
                    style={{
                      background:
                        'radial-gradient(ellipse at 30% 20%, rgba(196,136,42,0.35) 0%, transparent 55%), linear-gradient(135deg, #1f1a14 0%, #3a2c1a 55%, #1a1510 100%)',
                    }}
                  />
                )}
              </div>

              {/* Gold tint on hover */}
              <div className="absolute inset-0 bg-[rgba(196,136,42,0)] group-hover:bg-[rgba(196,136,42,0.15)] transition-colors duration-500" />

              {/* Glassmorphic info panel */}
              <div
                className="absolute bottom-0 left-0 right-0 z-10 p-8 md:p-10 transition-transform duration-500 ease-out group-hover:-translate-y-2"
                style={{
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  background: 'rgba(0,0,0,0.3)',
                  borderTop: '1px solid rgba(255,255,255,0.15)',
                }}
              >
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl text-white mb-2">
                  {trip.title}
                </h2>
                <p className="text-white/70 text-sm tracking-wide">
                  {trip.meta ?? `${trip.days} Days · ${trip.postCount} Posts`}
                </p>
              </div>

              {/* CTA on hover */}
              <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white text-lg tracking-[0.15em] uppercase font-light">
                  Explore Trip →
                </span>
              </div>
            </Link>
          </TiltCard>
        )
      )}
    </section>
  );
}
