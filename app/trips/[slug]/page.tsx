import { getTripBySlug, TRIPS, getPostsByCategory } from "@/lib/posts";
import { r2Image } from "@/lib/r2";
import PostCard from "@/components/PostCard";
import { StaggerGrid } from "@/components/AnimatedLanding";
import Link from "next/link";
import { notFound } from "next/navigation";
import ThailandItinerary from "@/components/ThailandItinerary";
import RoadTripSummary from "@/components/RoadTripSummary";

const THAILAND_COVER_URL =
  "https://pub-5b1b8645ad1d4a73b3f1ce9c53f6aa22.r2.dev/thailand-2027/cover-longtail-boat.jpg";

const TRIP_HEROES: Record<string, string> = {
  'west-coast-2016': r2Image('/images/hiking-in-a-spiritual-place/20161225_161554.jpg'),
  'east-coast-2019': r2Image('/images/marthas-vineyard/20190503_160521.jpg'),
  'thailand-2027': THAILAND_COVER_URL,
};

const TRIP_STATS_SLUGS: Record<string, string> = {
  'west-coast-2016': '2016-trip-stats',
  'east-coast-2019': '2019-trip-stats',
};

export async function generateStaticParams() {
  return TRIPS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  return { title: trip?.title || "Trip" };
}

export default async function TripPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const trip = getTripBySlug(slug);
  if (!trip) notFound();

  const posts = getPostsByCategory(trip.category);
  const heroImage = TRIP_HEROES[slug];
  const statsSlug = TRIP_STATS_SLUGS[slug];
  const isInteractiveRoadTrip = slug === 'east-coast-2019' || slug === 'west-coast-2016';

  return (
    <div>
      {/* Hero Section (gradient panel when a trip has no hero photo yet) */}
      <section
        className={`relative flex items-center justify-center overflow-hidden ${
          slug === 'thailand-2027'
            ? 'min-h-[92vh] pb-[min(78vw,300px)] pt-24 md:min-h-[96vh] md:pb-[min(38vh,380px)] md:pt-44 md:items-start'
            : 'min-h-[50vh] md:min-h-[60vh]'
        }`}
      >
          {heroImage ? (
            slug === 'thailand-2027' ? (
              /* Square longtail-boat photo: the whole boat, water & rocks shown beside the
                 centered title panel on wide screens and below it on phones, over a soft
                 blurred copy that fills the hero. */
              <>
                <img
                  src={heroImage}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover object-center scale-110 blur-2xl brightness-[0.85] saturate-[1.1]"
                />
                <img
                  src={heroImage}
                  alt={trip.title}
                  className="absolute left-1/2 -translate-x-1/2 bottom-3 w-[min(78vw,300px)] aspect-square object-contain rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.35)] md:bottom-4 md:w-[min(38vh,380px)]"
                />
              </>
                        ) : (
              <img
                src={heroImage}
                alt={trip.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            )
          ) : (
            <div
              className="absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse at 30% 20%, rgba(196,136,42,0.35) 0%, transparent 55%), linear-gradient(135deg, #1f1a14 0%, #3a2c1a 55%, #1a1510 100%)',
              }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.55) 100%)' }}
          />
          <div
            className="relative z-10 text-center px-8 py-10 rounded-2xl max-w-3xl mx-6"
            style={{
              background: 'rgba(0, 0, 0, 0.45)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl md:text-6xl text-white mb-4">
              {trip.title}
            </h1>
            <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto">
              {trip.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <p className="text-sm tracking-[0.2em] uppercase" style={{ color: '#c4882a' }}>
                {posts.length === 0 ? 'Coming Soon' : `${posts.length} ${posts.length === 1 ? 'Post' : 'Posts'}`}
              </p>
              {statsSlug && (
                <>
                  <span className="text-white/30">✦</span>
                  <Link
                    href={`/posts/${statsSlug}`}
                    className="text-sm tracking-[0.2em] uppercase transition-colors hover:text-white"
                    style={{ color: '#c4882a' }}
                  >
                    View Trip Stats →
                  </Link>
                </>
              )}
            </div>
          </div>
      </section>

      {slug === 'thailand-2027' && <ThailandItinerary />}

      {isInteractiveRoadTrip ? (
        <RoadTripSummary
          tripSlug={slug}
          posts={posts.map((p) => ({
            slug: p.slug,
            title: p.title,
            date: p.date,
            excerpt: p.excerpt,
            image: p.images[0],
            imageCount: p.images.length,
          }))}
        />
      ) : (
        /* Post Grid */
        <div className="max-w-5xl mx-auto px-6 py-16">
          {posts.length === 0 ? (
            <div className="text-center max-w-xl mx-auto py-8">
              <p className="text-sm tracking-[0.3em] uppercase mb-3" style={{ color: 'var(--accent)' }}>
                {slug === 'thailand-2027' ? 'Stories Coming Soon' : 'Coming Soon'}
              </p>
              <h2
                className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl mb-4"
                style={{ color: 'var(--heading-color)' }}
              >
                The adventure is just beginning.
              </h2>
              <p className="text-base md:text-lg" style={{ color: 'var(--muted-text)' }}>
                Stories and photos from {trip.title} will appear here as they are posted.
              </p>
            </div>
          ) : (
            <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard
                  key={post.slug}
                  title={post.title}
                  slug={post.slug}
                  date={post.date}
                  excerpt={post.excerpt}
                  image={post.images[0]}
                />
              ))}
            </StaggerGrid>
          )}
        </div>
      )}
    </div>
  );
}
