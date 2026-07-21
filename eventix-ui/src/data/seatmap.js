// Generates a seat layout from ticket category prices. Deterministic
// (no Math.random) so the same event always renders the same sold
// seats — swap this for a real GET /api/events/{id}/seatmap call.

const SECTION_LAYOUT = [
  { categoryId: 'vip', label: 'VIP — front floor', rows: ['A', 'B'], seatsPerRow: 12 },
  { categoryId: 'premium', label: 'Premium — mid floor', rows: ['C', 'D', 'E'], seatsPerRow: 14 },
  { categoryId: 'standard', label: 'Standard — rear & balcony', rows: ['F', 'G', 'H'], seatsPerRow: 16 },
];

function seedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) % 9973;
  }
  return hash;
}

export function generateSeatMap(eventId, categoryPrices) {
  const seed = seedFromString(eventId || 'default');

  return SECTION_LAYOUT.map((section) => ({
    id: section.categoryId,
    categoryId: section.categoryId,
    label: section.label,
    price: categoryPrices?.[section.categoryId] ?? 0,
    rows: section.rows.map((rowLabel, rowIndex) => ({
      label: rowLabel,
      seats: Array.from({ length: section.seatsPerRow }, (_, seatIndex) => {
        const number = seatIndex + 1;
        const id = `${section.categoryId}-${rowLabel}${number}`;
        const isSold = (seed + rowIndex * 7 + seatIndex * 3) % 9 === 0;
        return { id, row: rowLabel, number, status: isSold ? 'sold' : 'available' };
      }),
    })),
  }));
}
