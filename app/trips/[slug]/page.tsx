import { getTripBySlug, TRIPS, getPostsByCategory, getThailandPostsInStoryOrder, getThailandChapters } from "@/lib/posts";
import { r2Image } from "@/lib/r2";
import PostCard from "@/components/PostCard";
import ThailandChapters from "@/components/ThailandChapters";
import { StaggerGrid } from "@/components/AnimatedLanding";
import Link from "next/link";
import { notFound } from "next/navigation";
import ThailandItinerary from "@/components/ThailandItinerary";
import RoadTripSummary from "@/components/RoadTripSummary";
import TripJumpBar, { type JumpItem } from "@/components/TripJumpBar";

const THAILAND_COVER_URL =
  "https://pub-5b1b8645ad1d4a73b3f1ce9c53f6aa22.r2.dev/thailand-2027/cover-panoramic-cliffs.jpg";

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
  const isThailand = slug === 'thailand-2027';
  const hasPosts = posts.length > 0;
  const thailandInStoryOrder = isThailand ? getThailandPostsInStoryOrder() : [];

  const thailandJump: JumpItem[] = [
    ...(hasPosts ? [{ key: 'latest', label: 'Stories', target: 'posts' }] : []),
    { key: 'map', label: 'Map', target: 'map' },
    { key: 'flights', label: 'Flights', target: 'trip-guide', tab: 'flights' },
    { key: 'hotels', label: 'Hotels', target: 'trip-guide', tab: 'hotels' },
    { key: 'history', label: 'History', target: 'trip-guide', tab: 'history' },
    { key: 'chapters', label: 'Chapters', target: 'itinerary' },
    ...(!hasPosts ? [{ key: 'posts', label: 'Posts', target: 'posts' }] : []),
    { key: 'follow', label: 'Follow', target: 'follow' },
  ];
  const roadTripJump: JumpItem[] = [
    { key: 'overview', label: 'Overview', target: 'trip-overview' },
    { key: 'map', label: 'Map', target: 'interactive-route-map' },
    { key: 'chapters', label: 'Chapters', target: 'chapters' },
    { key: 'numbers', label: 'By the Numbers', target: 'by-the-numbers' },
    { key: 'follow', label: 'Follow', target: 'follow' },
  ];

  return (
    <div>
      {/* Hero Section (gradient panel when a trip has no hero photo yet) */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center justify-center overflow-hidden">
          {heroImage ? (
            <img
              src={heroImage}
              alt={trip.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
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

      {(isThailand || isInteractiveRoadTrip) && (
        <TripJumpBar items={isThailand ? thailandJump : roadTripJump} />
      )}

      {/* Thailand stories are shown in the order the trip happened. */}
      {isThailand && hasPosts && (
        <section id="posts" aria-labelledby="latest-thailand-heading" className="trip-anchor max-w-5xl mx-auto px-6 pt-12">
          <p className="text-sm tracking-[0.3em] uppercase text-center mb-3" style={{ color: 'var(--accent)' }}>
            Fresh From the Road
          </p>
          <h2
            id="latest-thailand-heading"
            className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl text-center mb-8"
            style={{ color: 'var(--heading-color)' }}
          >
            Our Thailand Story
          </h2>
          <ThailandChapters
            chapters={getThailandChapters().map((chapter) => ({
              location: chapter.location,
              posts: chapter.posts.map((post) => {
                const day = post.title.match(/\bDay\s+(\d+)\b/i);
                const badge = post.slug === "hello-from-thailand"
                  ? "Arrival"
                  : day
                    ? "Day " + day[1]
                    : "Story " + (thailandInStoryOrder.indexOf(post) + 1);
                return {
                  slug: post.slug,
                  title: post.title,
                  date: post.date,
                  image: post.images[0],
                  badge,
                };
              }),
            }))}
          />
        </section>
      )}

      {isThailand && <ThailandItinerary />}

      {isThailand && hasPosts ? null : isInteractiveRoadTrip ? (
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
        <div id={isThailand ? 'posts' : undefined} className={`max-w-5xl mx-auto px-6 py-16${isThailand ? ' trip-anchor' : ''}`}>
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
