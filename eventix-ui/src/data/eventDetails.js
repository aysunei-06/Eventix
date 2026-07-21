// Extra detail shown only on the Event Details page. Kept separate from
// events.js so the Home page grid payload stays light — fetch this on
// demand from GET /api/events/{id} in the real backend.

export const TICKET_CATEGORIES = {
  vip: { id: 'vip', label: 'VIP', color: 'gold' },
  premium: { id: 'premium', label: 'Premium', color: 'violet' },
  standard: { id: 'standard', label: 'Standard', color: 'teal' },
};

const DEFAULT_CATEGORY_PRICES = { vip: 120, premium: 75, standard: 35 };

export const EVENT_EXTRA = {
  e1: {
    description:
      "Nihad Camal returns to Baku with the Dark Horizon Tour, a full production built around his latest record. Expect a live band, a two-hour set spanning three albums, and a stage design built specifically for Crystal Hall's floor.",
    gallery: [
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1200&auto=format&fit=crop',
    ],
    address: '1 Crystal Hall Ave, Baku, Azerbaijan',
    doorsOpen: '19:00',
    ageLimit: '12+',
    categoryPrices: { vip: 120, premium: 75, standard: 35 },
  },
};

export function getEventExtra(id) {
  return (
    EVENT_EXTRA[id] || {
      description:
        'Full event details will be published closer to the date. Ticket categories and seating are already open for booking.',
      gallery: [],
      address: 'Venue address to be confirmed',
      doorsOpen: '19:00',
      ageLimit: 'All ages',
      categoryPrices: DEFAULT_CATEGORY_PRICES,
    }
  );
}
