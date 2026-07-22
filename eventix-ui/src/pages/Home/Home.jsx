import { useEffect, useState } from 'react';
import React from 'react';
import HeroBanner from '../../components/herobanner/HeroBanner';
import FilterBar from '../../components/filterbar/FilterBar';
import EventSection from '../../components/eventsection/EventSection';
import axios from 'axios';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Port 7192 olarak yeniləndi:
    axios.get('https://localhost:7192/api/events')
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : [];
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API-dən data çəkərkən xəta:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white text-xl">
        Tədbirlər yüklənir...
      </div>
    );
  }

  const trending = events.filter(e => e.isTrending || e.tag === 'trending');
  const bestSellers = events.filter(e => e.isBestSeller || e.tag === 'bestseller');

  return (
    <>
      <HeroBanner slides={trending.length ? trending : events.slice(0, 3)} />
      <FilterBar />
      <EventSection
        eyebrow="Right now"
        title="Trending Events"
        events={trending.length ? trending : events}
        viewAllHref="/events?sort=trending"
      />
      <EventSection
        eyebrow="Crowd favorites"
        title="Best Sellers"
        events={bestSellers.length ? bestSellers : events}
        viewAllHref="/events?sort=bestseller"
      />
      <EventSection
        eyebrow="Don't miss out"
        title="Upcoming Events"
        events={events}
        viewAllHref="/events"
      />
    </>
  );
}