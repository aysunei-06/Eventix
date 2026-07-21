import HeroBanner from '../../components/herobanner/HeroBanner';
import FilterBar from '../../components/filterbar/FilterBar';
import EventSection from '../../components/eventsection/EventSection';
import { EVENTS, getByTag } from '../../data/events';

export default function Home() {
  const trending = getByTag('trending');
  const bestSellers = getByTag('bestseller');
  const upcoming = EVENTS; // fallback: full catalog for "Upcoming Events"

  return (
    <>
      <HeroBanner slides={trending.length ? trending : EVENTS.slice(0, 3)} />
      <FilterBar />
      <EventSection
        eyebrow="Right now"
        title="Trending Events"
        events={trending}
        viewAllHref="/events?sort=trending"
      />
      <EventSection
        eyebrow="Crowd favorites"
        title="Best Sellers"
        events={bestSellers}
        viewAllHref="/events?sort=bestseller"
      />
      <EventSection
        eyebrow="Don't miss out"
        title="Upcoming Events"
        events={upcoming}
        viewAllHref="/events"
      />
    </>
  );
}
