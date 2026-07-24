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
  meetingPointRoute: string;
  meetingPointBookSlug: string;
  meetingPoint: {
    videoUrl: string;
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
    meetingPointRoute: "/meeting-point/park-guell",
    meetingPointBookSlug: "sagrada-familia",
    meetingPoint: {
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2991.8!2d2.1526!3d41.4145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a2f60e47b4f9%3A0x9a1b7b9c0e3d2f1a!2sCtra.%20del%20Carmel%2C%2023%2C%2008024%20Barcelona!5e0!3m2!1sen!2ses!4v1700000000000",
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
    meetingPointRoute: "/meeting-point/sagrada-familia",
    meetingPointBookSlug: "park-guell",
    meetingPoint: {
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.2!2d2.1744!3d41.4036!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a25c38e26a57%3A0x4b0e0f0e0a0b0c0d!2sSagrada%20Familia!5e0!3m2!1sen!2ses!4v1700000000001",
      address: "Carrer de Provença, 440, 08025 Barcelona, Spain",
      mapNote:
        "Please arrive 15 minutes before your scheduled tour time. Look for the guide holding a Golden Tour Guide sign near the Nativity Façade.",
      entranceNote:
        "Meet your guide at the Nativity Façade entrance. If you do not see our guide, please watch the video above or contact us immediately.",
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
    meetingPointRoute: "/meeting-point/royal-palace-madrid",
    meetingPointBookSlug: "sagrada-familia",
    meetingPoint: {
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!2d-3.7143!3d40.4180!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd42287e4b12b1b%3A0x6a08f4e0e0e0e0e0!2sRoyal%20Palace%20of%20Madrid!5e0!3m2!1sen!2ses!4v1700000000002",
      address: "Calle de Bailén, s/n, 28071 Madrid, Spain",
      mapNote:
        "Please arrive 15 minutes before your tour. Your guide will be waiting near the main entrance gate with a Golden Tour Guide sign.",
      entranceNote:
        "This is the main entrance of the Royal Palace. Your guide will be standing right next to the ticket booth area.",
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
    meetingPointRoute: "/meeting-point/barcelona-walking-tour",
    meetingPointBookSlug: "royal-palace-madrid",
    meetingPoint: {
      videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      mapEmbedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.5!2d2.1735!3d41.3851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a2f9c0e0b0a0%3A0xb0b0b0b0b0b0b0b0!2sPla%C3%A7a%20de%20Catalunya!5e0!3m2!1sen!2ses!4v1700000000003",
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

export const getMeetingPointBookTour = (tour: Tour) =>
  getTourBySlug(tour.meetingPointBookSlug) ?? tour;
