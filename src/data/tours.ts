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
  /** Search result title/description (kept identical to the old site where a page existed). */
  seoTitle?: string;
  seoDescription?: string;
  bookingOptions: { language: string; rezdyUrl: string }[];
  meetingPointRoute: MeetingPointRoute;
  meetingPoint: {
    /** Search result title/description, as on the old site. */
    seoTitle: string;
    seoDescription: string;
    /** Page heading, e.g. "Park Guell" → "Park Guell Meeting Point" */
    title: string;
    /** Another tour promoted on this meeting point page (as on the live site). */
    promoSlug?: string;
    videoUrl?: string;
    mapEmbedUrl: string;
    /** Paragraphs under "Google Map Direction". Lines wrapped in *…* render as warnings. */
    mapLines: string[];
    entranceHeading: string;
    /** Paragraphs under the meeting point photo. Lines wrapped in *…* render as warnings. */
    entranceLines: string[];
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
    price: 30,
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
      seoTitle: "Park Guell - Meeting Point",
      seoDescription:
        "Follow our easy directions to the meeting point, ensuring a seamless start to your unforgettable journey with us at Golden Tour Guide.",
      title: "Park Guell",
      promoSlug: "sagrada-familia",
      videoUrl: "https://www.youtube.com/embed/EnnTOdXUo18",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Ctra.%20del%20Carmel%2C%2023%2C%2008024%20Barcelona%2C%20Spain%20&t=m&z=17&output=embed&iwloc=near",
      mapLines: [
        "Please note, that any navigation system that instructs you to walk through the Park to reach the meeting point is incorrect. Watch the video above.",
        "Address: Ctra. del Carmel, 23, 08024 Barcelona, Spain",
      ],
      entranceHeading: "Picture of the Meeting Point Entrance",
      entranceLines: [
        "This is your entrance, If you do not see this entrance, that means you are at the wrong place. Watch the video above.",
      ],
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
    price: 54,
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
      seoTitle: "Sagrada Familia - Meeting Point",
      seoDescription:
        "If you have a tour of Sagrada Familia then this is your meeting point.",
      title: "Sagrada Familia",
      promoSlug: "park-guell",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Carrer%20de%20Mallorca%2C%20418%2C%20L%27Eixample%2C%2008013%20Barcelona&t=m&z=17&output=embed&iwloc=near",
      mapLines: [
        "Find your guide holding a Golden Tour Guide sign inside the souvenir shop at C/ de Mallorca, 418, 08013 Barcelona. The souvenir shop name is Ringels, Please check the picture below.",
        "*Customers must bring an ID to prove their age. If you cannot show the correct proof of age, Sagrada Familia will not allow entry, and you won’t be able to get a refund.*",
      ],
      entranceHeading: "Picture of the Meeting Point",
      entranceLines: [
        "This is your meeting point, If you do not see this shop, that means you are at the wrong place. The meeting point is conveniently located just a 2-minute walk from the Sagrada Familia metro station.",
        "*Customers must bring an ID to prove their age. If you cannot show the correct proof of age, Sagrada Familia will not allow entry, and you won’t be able to get a refund.*",
      ],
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
    price: 39,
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
      seoTitle: "Madrid: Royal Palace Meeting Point",
      seoDescription:
        "Madrid: Royal Palace Meeting Point. Your guide will be inside the souvenir shop at C. de Carlos III, 1, 28013 Madrid, holding a Golden Tour Guide sign.",
      title: "Royal Palace",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=C.%20de%20Carlos%20III%2C%201%2C%20Centro%2C%2028013%20Madrid&t=m&z=17&output=embed&iwloc=near",
      mapLines: [
        "Your guide will be inside the souvenir shop, holding a “Golden Tour Guide” sign at this address: C. de Carlos III, 1, Centro, 28013 Madrid. Please do not go directly to the Royal Palace.",
        "*Please arrive 15 minutes early to meet your guide and complete the check-in process.*",
      ],
      entranceHeading: "Picture of the Meeting Point",
      entranceLines: [],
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
    price: 24,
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
    seoTitle: "Barcelona Walking Tour: Old Town, Hidden Gems",
    seoDescription:
      "Explore Barcelona’s rich history and vibrant culture on a guided walking tour through the Gothic Quarter and Old Town.",
    bookingOptions: [
      {
        language: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/710228/barcelona-walking-tour-old-town-hidden-gems-gothic-quarter-secrets",
      },
    ],
    meetingPointRoute: "/bcn-walking-tour-meeting-point",
    meetingPoint: {
      seoTitle: "Barcelona Walking Tour Meeting Point",
      seoDescription:
        "Address: Pl. de Catalunya, 31, L'Eixample, 08002 Barcelona. Your tour guide will be waiting in front of the Fountain of the Six Putti, holding a blue Golden Tour Guide umbrella for easy recognition.",
      title: "Barcelona Walking Tour",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Pl.%20de%20Catalunya%2C%2031%2C%20L%27Eixample%2C%2008002%20Barcelona&t=m&z=17&output=embed&iwloc=near",
      mapLines: [
        "Address: Pl. de Catalunya, 31, L’Eixample, 08002 Barcelona",
        "Your tour guide will be waiting in front of the Fountain of the Six Putti, holding a blue Golden Tour Guide umbrella for easy recognition.",
      ],
      entranceHeading: "Picture of the Meeting Point",
      entranceLines: [],
      entranceImage: meetingPointWalkingTour,
    },
  },
];

export const getTourBySlug = (slug: string) =>
  tours.find((t) => t.slug === slug);

export const getMeetingPointPromoTour = (tour: Tour) =>
  tour.meetingPoint.promoSlug ? getTourBySlug(tour.meetingPoint.promoSlug) : undefined;

export { SITE_URL, absoluteUrl } from "@/lib/seo";
