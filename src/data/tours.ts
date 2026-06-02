import parkGuell from "@/assets/tour-park-guell.jpg";
import sagrada from "@/assets/tour-sagrada-familia.jpg";
import royalPalace from "@/assets/tour-royal-palace.jpg";
import walking from "@/assets/tour-walking.jpg";

export type Tour = {
  slug: string;
  city: "Barcelona" | "Madrid";
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
  languages: string[];
  includes: string[];
  highlights: string[];
  award?: string;
  image: string;
  rezdyUrl: string;
};

export const tours: Tour[] = [
  {
    slug: "park-guell",
    city: "Barcelona",
    title: "Barcelona: Park Güell Skip-the-Line Tour",
    shortTitle: "Park Güell",
    tagline: "Gaudí's mosaic wonderland — without the queue.",
    description:
      "Wander through Gaudí's most playful masterpiece with a certified local guide. Skip the entrance line and discover the stories, symbols and secret viewpoints hidden inside Park Güell's colourful mosaics.",
    price: 36,
    duration: "1h 15m",
    rating: 4.8,
    reviews: 27839,
    languages: ["English", "French", "Spanish", "German", "Italian"],
    includes: [
      "Skip-the-line entrance to Park Güell",
      "Certified guide from Barcelona Tourism Authority",
      "Personal audio headset",
      "Small-group experience",
    ],
    highlights: [
      "The mosaic dragon stairway",
      "The Hypostyle Hall of 86 columns",
      "Panoramic city views from the serpentine bench",
    ],
    award: "Travelers' Choice 2023 & 2024",
    image: parkGuell,
    rezdyUrl: "https://goldentourguide.rezdy.com/494710/english-park-g-ell-guided-tour",
  },
  {
    slug: "sagrada-familia",
    city: "Barcelona",
    title: "Barcelona: Sagrada Familia Skip-the-Line Tour",
    shortTitle: "Sagrada Familia",
    tagline: "Step inside Gaudí's unfinished symphony of light.",
    description:
      "See why Sagrada Familia is Europe's most awe-inspiring basilica. Skip the line, slip on your audio headset and let a certified guide reveal the geometry, symbolism and stained-glass colour storms inside.",
    price: 49,
    duration: "1h 30m",
    rating: 5,
    reviews: 13839,
    languages: ["English", "Spanish"],
    includes: [
      "Skip-the-line Sagrada Familia tickets",
      "Certified guide from Barcelona Tourism Authority",
      "Personal audio headset",
      "Guided tour of the interior",
    ],
    highlights: [
      "Forest of tree-like columns",
      "Stained-glass colour explosion",
      "Façades of the Nativity and Passion",
    ],
    award: "Top Selling 2025",
    image: sagrada,
    rezdyUrl:
      "https://goldentourguide.rezdy.com/552427/english-sagrada-familia-skip-the-line-tour-with-certified-guide",
  },
  {
    slug: "royal-palace-madrid",
    city: "Madrid",
    title: "Madrid: Royal Palace Skip-the-Line Tour",
    shortTitle: "Royal Palace",
    tagline: "Walk the halls of Spanish kings and queens.",
    description:
      "Step inside Europe's largest functioning royal palace with a certified Madrid guide. Skip the queue and explore the throne room, royal armoury and 3,000 dazzling rooms of Bourbon grandeur.",
    price: 37,
    duration: "2h",
    rating: 5,
    reviews: 3972,
    languages: ["English", "Spanish"],
    includes: [
      "Skip-the-line Royal Palace tickets",
      "Certified guide from Madrid Tourism Authority",
      "Personal audio headset",
      "Royal Palace guided tour",
    ],
    highlights: [
      "Throne Room with Tiepolo ceilings",
      "Royal Armoury collection",
      "Gasparini Room and Royal Chapel",
    ],
    image: royalPalace,
    rezdyUrl:
      "https://goldentourguide.rezdy.com/620299/madrid-royal-palace-guided-tour-with-skip-the-line-tickets",
  },
  {
    slug: "barcelona-walking-tour",
    city: "Barcelona",
    title: "Barcelona Walking Tour: Old Town, Hidden Gems & Gothic Quarter",
    shortTitle: "Old Town Walking Tour",
    tagline: "The Barcelona locals love — alleys, plazas and secrets.",
    description:
      "Lace up and follow a local through the labyrinth of the Gothic Quarter, El Born and Las Ramblas. Hidden plazas, Roman ruins, market stalls and the city's best-kept stories — all in 90 minutes.",
    price: 18,
    duration: "1h 30m",
    rating: 4.9,
    reviews: 1820,
    languages: ["English"],
    includes: [
      "Professional English-speaking local guide",
      "Walking tour of Old Town, Gothic Quarter & El Born",
      "Personal audio headset",
      "Visits to Cathedral, Las Ramblas, Boqueria, Plaça Reial",
    ],
    highlights: [
      "Hidden Gothic plazas",
      "La Boqueria market",
      "Plaça Reial & Las Ramblas",
    ],
    image: walking,
    rezdyUrl: "https://goldentourguide.com/barcelona-walking-tour/",
  },
];

export const getTourBySlug = (slug: string) => tours.find((t) => t.slug === slug);
