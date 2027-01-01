import { getAllPosts, TRIPS, getPostMood, withThailandStoryOrder } from "@/lib/posts";
import { wpImage, IMG_SIZES } from "@/lib/optimizeImage";
import { r2Image } from "@/lib/r2";
import HomeHero from "@/components/HomeHero";
import TripSplitScreen from "@/components/TripSplitScreen";
import PhotoMosaic from "@/components/PhotoMosaic";
import RecentStrip from "@/components/RecentStrip";
import ClosingCTA from "@/components/ClosingCTA";
import KatieQuotes from "@/components/KatieQuotes";
import FloatingEmoji from "@/components/FloatingEmoji";
import SubscribeSection from "@/components/SubscribeSection";

export default function Home() {
  const posts = getAllPosts();

  // Hero slides — image + linked post slug (optional href for non-post pages).
  // 17 photos: 10 new vibrant picks (Dec 22, 2026) interleaved with the original 7.
  const heroSlides = [
    { image: r2Image('/thailand-2027/cover-panoramic-cliffs.jpg'), slug: 'thailand-2027', href: '/trips/thailand-2027' },
    { image: r2Image('/images/peggys-cove/20190509_125233.jpg'), slug: 'peggys-cove' },
    { image: r2Image('/images/austin-texas-is-green/20190408_172137.jpg'), slug: 'austin-texas-is-green' },
    { image: r2Image('/images/not-a-typical-new-year-celebration/20161231_153440.jpg'), slug: 'not-a-typical-new-year-celebration' },
    { image: r2Image('/images/welcome-to-the-gilded-age/20190426_135133.jpg'), slug: 'welcome-to-the-gilded-age' },
    { image: r2Image('/images/austin-texas-is-green/20190408_172125.jpg'), slug: 'austin-texas-is-green' },
    { image: r2Image('/images/florida-keys-day-trip/20190420_151216.jpg'), slug: 'florida-keys-day-trip' },
    { image: r2Image('/images/old-city-of-quebec/20190510_170139.jpg'), slug: 'old-city-of-quebec' },
    { image: r2Image('/images/trapped-on-a-mountain/20170102_1326401.jpg'), slug: 'trapped-on-a-mountain' },
    { image: r2Image('/images/maine-lobster/20190505_120611.jpg'), slug: 'maine-lobster' },
    { image: r2Image('/images/easter-sunday/20190421_175348.jpg'), slug: 'easter-sunday' },
    { image: r2Image('/images/maine-lobster/20190505_171247.jpg'), slug: 'maine-lobster' },
    { image: r2Image('/images/st-augustine-beaches/20190422_143347-1.jpg'), slug: 'st-augustine-beaches' },
    { image: r2Image('/images/hot-showers-in-acadia-national-park/20190507_135232.jpg'), slug: 'hot-showers-in-acadia-national-park' },
    { image: r2Image('/images/welcome-to-savannah/20190423_111333.jpg'), slug: 'welcome-to-savannah' },
    { image: r2Image('/images/that-is-what-mountains-look-like/20161219_150101.jpg'), slug: 'that-is-what-mountains-look-like' },
    { image: r2Image('/images/easter-sunday/20190421_183216.jpg'), slug: 'easter-sunday' },
  ];

  // Trip panels
  const wcPosts = posts.filter((p) => p.categories.includes('2016 West Coast Road Trip'));
  const ecPosts = posts.filter((p) => p.categories.includes('2019 East Coast Road Trip'));
  const thailandTrip = TRIPS.find((t) => t.slug === 'thailand-2027')!;
  const thPosts = posts.filter((p) => p.categories.includes(thailandTrip.category));
  const tripPanels = [
    {
      slug: 'east-coast-2019',
      title: '2019 East Coast Road Trip',
      coverImage: r2Image(wpImage(TRIPS[1].coverImage, IMG_SIZES.hero)),
      postCount: ecPosts.length,
      days: 30,
    },
    {
      slug: 'west-coast-2016',
      title: '2016 West Coast Road Trip',
      coverImage: r2Image(wpImage(TRIPS[0].coverImage, IMG_SIZES.hero)),
      postCount: wcPosts.length,
      days: 28,
    },
  ];

  // Photo mosaic — hand-curated nature, sunlight, adventure (no people)
  const mosaicPicks: Array<{ slug: string; imageIndex: number }> = [
    { slug: 'that-is-what-mountains-look-like', imageIndex: 2 },
    { slug: 'blue-ridge', imageIndex: 5 },
    { slug: 'civil-war', imageIndex: 15 },
    { slug: 'peggys-cove', imageIndex: 0 },
    { slug: 'peggys-cove', imageIndex: 10 },
    { slug: 'florida-keys-day-trip', imageIndex: 8 },
    { slug: 'sea-life-beach-towns-sunsets', imageIndex: 20 },
    { slug: 'easter-sunday', imageIndex: 5 },
    { slug: 'maine-lobster', imageIndex: 10 },
    { slug: 'welcome-to-savannah', imageIndex: 8 },
    { slug: 'welcome-to-the-gilded-age', imageIndex: 15 },
    { slug: 'the-nations-front-lawn', imageIndex: 20 },
    { slug: 'new-orleans-food-music', imageIndex: 10 },
    { slug: 'southern-friends-trees-coffee', imageIndex: 5 },
    { slug: 'myakka-state-park-cats', imageIndex: 10 },
    { slug: 'st-augustine-beaches', imageIndex: 15 },
    { slug: 'hot-showers-in-acadia-national-park', imageIndex: 5 },
    { slug: 'old-city-of-quebec', imageIndex: 8 },
  ];
  const mosaicData = mosaicPicks.map((pick) => {
    const p = posts.find((x) => x.slug === pick.slug);
    return p ? {
      slug: p.slug,
      title: p.title,
      image: wpImage(p.images[pick.imageIndex] || p.images[0], IMG_SIZES.gallery),
      mood: getPostMood(p),
    } : null;
  }).filter(Boolean) as Array<{ slug: string; title: string; image: string; mood: { emoji: string; label: string } }>;

  // Recent posts — last 15
  // Select the 15 most recent posts, then show the Thailand stories in trip order.
  const recent = withThailandStoryOrder([...posts].reverse().slice(0, 15)).map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    image: wpImage(p.images[0], IMG_SIZES.gallery),
    mood: getPostMood(p),
  }));

  // Closing CTA — open road shot from West Coast
  const closingImage = r2Image('/images/a-drive-through-a-giants-land/20170102_081704.jpg');

  return (
    <div>
      <FloatingEmoji emoji={['🗺️', '🚗', '✨']}>
        <HomeHero slides={heroSlides} />
      </FloatingEmoji>
      {/* Subscribe form right under the cover/hero photo (Dec 28, 2026) */}
      <SubscribeSection />
      <FloatingEmoji emoji={['🐘', '🛕', '🌺']}>
        <TripSplitScreen
          columns={1}
          trips={[
            {
              slug: thailandTrip.slug,
              title: thailandTrip.title,
              coverImage: thailandTrip.coverImage ? wpImage(thailandTrip.coverImage, IMG_SIZES.hero) : '',
              postCount: thPosts.length,
              meta: thPosts.length === 0 ? 'Coming Soon' : `${thPosts.length} ${thPosts.length === 1 ? 'Post' : 'Posts'}`,
            },
          ]}
        />
      </FloatingEmoji>
      <FloatingEmoji emoji={['🌎', '📍', '🛣️']}>
        <TripSplitScreen trips={tripPanels} />
      </FloatingEmoji>
      <FloatingEmoji emoji={['📸', '🌿', '🌅']}>
        <PhotoMosaic images={mosaicData} />
      </FloatingEmoji>
      <FloatingEmoji emoji={['💬', '😂', '❤️']}>
        <KatieQuotes />
      </FloatingEmoji>
      <FloatingEmoji emoji={['🆕', '👀', '🌟']}>
        <RecentStrip posts={recent} />
      </FloatingEmoji>
      <FloatingEmoji emoji={['🛤️', '🌄', '✦']}>
        <ClosingCTA image={closingImage} />
      </FloatingEmoji>
    </div>
  );
}
