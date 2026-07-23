import concert1 from "../assets/images/concert1.jpg";
import concert2 from "../assets/images/concert2.jpg";
import theatre from "../assets/images/theatre.jpg";
import sport from "../assets/images/sport.jpg";
import festival from "../assets/images/festival.jpg";
import comedy from "../assets/images/comedy.jpg";

export const trendingEvents = [
  {
    id: 1,
    image: concert1,
    title: "Imagine Dragons",
    date: "20 September 2026",
    venue: "Baku Crystal Hall",
    price: 35,
    category: "Concert",
    description: "Experience an unforgettable Imagine Dragons concert in Baku."
  },
  {
    id: 2,
    image: concert2,
    title: "Coldplay World Tour",
    date: "14 October 2026",
    venue: "Olympic Stadium",
    price: 60,
    category: "Concert",
    description: "Coldplay World Tour comes to Azerbaijan."
  },
  {
    id: 3,
    image: theatre,
    title: "Hamlet",
    date: "28 September 2026",
    venue: "State Theatre",
    price: 20,
    category: "Theatre",
    description: "The famous Shakespeare play performed live."
  },
  {
    id: 4,
    image: sport,
    title: "Qarabag FK vs Neftchi",
    date: "6 October 2026",
    venue: "Tofiq Bahramov Stadium",
    price: 18,
    category: "Sport",
    description: "One of the biggest football matches in Azerbaijan."
  },
];

export const upcomingEvents = [
  {
    id: 5,
    image: festival,
    title: "Summer Music Festival",
    date: "15 November 2026",
    venue: "Sea Breeze",
    price: 45,
    category: "Festival",
    description: "Enjoy music, food and unforgettable atmosphere."
  },
  {
    id: 6,
    image: comedy,
    title: "Stand Up Night",
    date: "22 November 2026",
    venue: "Baku Congress Center",
    price: 20,
    category: "Comedy",
    description: "An evening full of laughter with famous comedians."
  },
  {
    id: 7,
    image: concert1,
    title: "Adele Live",
    date: "10 December 2026",
    venue: "Baku Crystal Hall",
    price: 80,
    category: "Concert",
    description: "Adele performs live with her greatest hits."
  },
  {
    id: 8,
    image: theatre,
    title: "Romeo & Juliet",
    date: "18 December 2026",
    venue: "State Theatre",
    price: 25,
    category: "Theatre",
    description: "A romantic masterpiece on stage."
  },
];

export const allEvents = [...trendingEvents, ...upcomingEvents];