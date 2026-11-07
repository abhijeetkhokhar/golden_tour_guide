import parkGuell from "@/assets/tour-park-guell.jpg";
import sagrada from "@/assets/tour-sagrada-familia.jpg";
import royalPalace from "@/assets/tour-royal-palace.jpg";
import walking from "@/assets/tour-walking.jpg";

import parkVideo from "@/assets/park_video.mp4";
import sagradaVideo from "@/assets/sagrada_video.mp4";
import royalVideo from "@/assets/royal_video.mp4";
import walkingVideo from "@/assets/barca_walking.mp4";

import meetingPointParkGuell from "@/assets/meeting_point_parkGuell.jpg";
import meetingPointSagrada from "@/assets/meeting_point_sagrada.jpg";
import meetingPointRoyalPalace from "@/assets/meeting_point_royalPalace.jpg";
import meetingPointWalkingTour from "@/assets/meeting_point_walkingTour.jpg";

// Meeting point URLs match the existing live site (goldentourguide.com).
export type MeetingPointRoute =
  | "/park-guell-meeting-point"
  | "/sagrada-familia-meeting-point"
  | "/royal-palace-meeting-point"
  | "/bcn-walking-tour-meeting-point";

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
  video: string;
  bookingOptions: { language: string; rezdyUrl: string }[];
  meetingPointRoute: MeetingPointRoute;
  meetingPoint: {
    videoUrl?: string;
    mapEmbedUrl: string;
    address: string;
    mapNote: string;
    entranceNote: string;
    entranceImage: string;
  };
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
    video: parkVideo,
    bookingOptions: [
      {
        language: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/494710/english-park-g-ell-guided-tour",
      },
      {
        language: "French",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/504291/french-park-g-ell-guided-tour",
      },
      {
        language: "German",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/531124/german-park-g-ell-guided-tour",
      },
      {
        language: "Italian",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/667422/italian-park-g-ell-guided-tour",
      },
      {
        language: "Spanish",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/531128/spanish-park-g-ell-guided-tour",
      },
    ],
    meetingPointRoute: "/park-guell-meeting-point",
    meetingPoint: {
      videoUrl: "https://www.youtube.com/embed/EnnTOdXUo18",
      mapEmbedUrl:
        "https://www.google.com/maps?q=Ctra.%20del%20Carmel%2C%2023%2C%2008024%20Barcelona%2C%20Spain&output=embed",
      address: "Ctra. del Carmel, 23, 08024 Barcelona, Spain",
      mapNote:
        "Please note, that any navigation system that instructs you to walk through the Park to reach the meeting point is incorrect. Watch the video above.",
      entranceNote:
        "This is your entrance. If you do not see this entrance, that means you are at the wrong place. Watch the video above.",
      entranceImage: meetingPointParkGuell,
    },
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
    languages: ["English"],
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
    video: sagradaVideo,
    bookingOptions: [
      {
        language: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/552427/english-sagrada-familia-skip-the-line-tour-with-certified-guide",
      },
    ],
    meetingPointRoute: "/sagrada-familia-meeting-point",
    meetingPoint: {
      mapEmbedUrl:
        "https://www.google.com/maps?q=Carrer%20de%20Proven%C3%A7a%2C%20440%2C%2008025%20Barcelona%2C%20Spain&output=embed",
      address: "Carrer de Provença, 440, 08025 Barcelona, Spain",
      mapNote:
        "Please arrive 15 minutes before your scheduled tour time. Look for the guide holding a Golden Tour Guide sign near the Nativity Façade.",
      entranceNote:
        "Meet your guide at the Nativity Façade entrance. If you do not see our guide, please contact us immediately.",
      entranceImage: meetingPointSagrada,
    },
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
    languages: ["English", "Spanish", "Italian"],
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
    video: royalVideo,
    bookingOptions: [
      {
        language: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/620299/madrid-royal-palace-guided-tour-with-skip-the-line-tickets",
      },
      {
        language: "Spanish",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/647370/spanish-royal-palace-guided-tour-with-skip-the-line-tickets",
      },
      {
        language: "Italian",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/767031/italian-royal-palace-guided-tour-with-skip-the-line-tickets",
      },
    ],
    meetingPointRoute: "/royal-palace-meeting-point",
    meetingPoint: {
      mapEmbedUrl:
        "https://www.google.com/maps?q=Calle%20de%20Bail%C3%A9n%2C%20s/n%2C%2028071%20Madrid%2C%20Spain&output=embed",
      address: "Calle de Bailén, s/n, 28071 Madrid, Spain",
      mapNote:
        "Please arrive 15 minutes before your scheduled tour time. Look for the guide holding a Golden Tour Guide sign outside the Royal Palace entrance on Calle de Bailén.",
      entranceNote:
        "Meet your guide outside the Royal Palace entrance on Calle de Bailén. If you do not see our guide, please contact us immediately.",
      entranceImage: meetingPointRoyalPalace,
    },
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
    video: walkingVideo,
    bookingOptions: [
      {
        language: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/710228/barcelona-walking-tour-old-town-hidden-gems-gothic-quarter-secrets",
      },
    ],
    meetingPointRoute: "/bcn-walking-tour-meeting-point",
    meetingPoint: {
      mapEmbedUrl:
        "https://www.google.com/maps?q=Pla%C3%A7a%20de%20Catalunya%2C%2008002%20Barcelona%2C%20Spain&output=embed",
      address: "Plaça de Catalunya, 08002 Barcelona, Spain",
      mapNote:
        "Meet at Plaça de Catalunya, near the Hard Rock Café. Look for the guide with the Golden Tour Guide umbrella.",
      entranceNote:
        "Your guide will be standing near the fountain at Plaça de Catalunya holding a yellow umbrella. Please arrive 10 minutes early.",
      entranceImage: meetingPointWalkingTour,
    },
  },
];

export const getTourBySlug = (slug: string) =>
  tours.find((t) => t.slug === slug);

// Public site origin, used for absolute URLs in social/SEO meta tags.
export const SITE_URL = "https://goldentourguide.com";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
