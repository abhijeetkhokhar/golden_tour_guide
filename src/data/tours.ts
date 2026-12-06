import parkGuell from "@/assets/tour-park-guell.jpg";
import sagrada from "@/assets/tour-sagrada-familia.jpg";
import royalPalace from "@/assets/tour-royal-palace.jpg";
import walking from "@/assets/tour-walking.jpg";
// Smaller WebP versions for tour cards (~400px wide on screen).
import parkGuellCard from "@/assets/tour-park-guell-800.webp";
import sagradaCard from "@/assets/tour-sagrada-familia-800.webp";
import royalPalaceCard from "@/assets/tour-royal-palace-800.webp";
import walkingCard from "@/assets/tour-walking-800.webp";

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
  /** 800px WebP version of `image`, used where the photo is shown small (tour cards). */
  imageCard: string;
  video: string;
  /** Optional long-form "Tour Overview" paragraphs (shown instead of the short description). */
  overview?: string[];
  /** Optional stop-by-stop "What to Expect" itinerary. */
  itinerary?: { stop: string; duration: string; text: string }[];
  /** Search result title/description (kept identical to the old site where a page existed). */
  seoTitle?: string;
  seoDescription?: string;
  /**
   * Booking options (one per language, or per tour type). With more than one, Book Now first asks
   * the visitor to pick one, then opens that product's Rezdy calendar in a popup on our site. The
   * product number is read from `rezdyUrl` (rezdy.com/<number>/…); set `calendarId` only if a
   * calendar ever needs a different number than its link.
   */
  bookingOptions: { label: string; rezdyUrl: string; calendarId?: string }[];
  /** What the options differ by: "language" (default) or "tour" (e.g. standard vs small group). */
  bookingChoice?: "language" | "tour";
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
    ],
    highlights: [
      "The mosaic dragon stairway",
      "The Hypostyle Hall of 86 columns",
      "Panoramic city views from the serpentine bench",
    ],
    award: "Travelers' Choice 4+ Years",
    image: parkGuell,
    imageCard: parkGuellCard,
    video: parkVideo,
    bookingOptions: [
      {
        label: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/494710/english-park-g-ell-guided-tour",
      },
      {
        label: "French",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/504291/french-park-g-ell-guided-tour",
      },
      {
        label: "German",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/531124/german-park-g-ell-guided-tour",
      },
      {
        label: "Italian",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/667422/italian-park-g-ell-guided-tour",
      },
      {
        label: "Spanish",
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
    award: "Top Selling",
    image: sagrada,
    imageCard: sagradaCard,
    video: sagradaVideo,
    bookingChoice: "tour",
    bookingOptions: [
      {
        label: "Standard-Group Tour",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/552427/english-sagrada-familia-skip-the-line-tour-with-certified-guide",
      },
      {
        label: "Small-Group Tour",
        rezdyUrl: "https://goldentourguide.rezdy.com/723119",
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
    imageCard: royalPalaceCard,
    video: royalVideo,
    bookingOptions: [
      {
        label: "English",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/620299/madrid-royal-palace-guided-tour-with-skip-the-line-tickets",
      },
      {
        label: "Spanish",
        rezdyUrl:
          "https://goldentourguide.rezdy.com/647370/spanish-royal-palace-guided-tour-with-skip-the-line-tickets",
      },
      {
        label: "Italian",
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
      promoSlug: "park-guell",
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
    title:
      "Barcelona Walking Tour: Old Town, Hidden Gems & Gothic Quarter Secrets",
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
      "Visits to top highlights: Cathedral, Casa de l’Ardiaca & more",
    ],
    highlights: [
      "Explore the Gothic Quarter – wander narrow medieval streets filled with legends, hidden courtyards, and centuries of history",
      "Walk through Barcelona’s historic Old Town, where Roman ruins meet vibrant local life",
      "Visit iconic landmarks including Las Ramblas, Casa de l’Ardiaca, El Born, and the majestic Barcelona Cathedral",
      "Discover El Born, one of the city’s most charming and artistic neighborhoods, full of stories and unique architecture",
      "Admire the exterior of Santa Maria del Mar – a stunning Gothic basilica known as the “Cathedral of the Sea”",
    ],
    image: walking,
    imageCard: walkingCard,
    video: walkingVideo,
    overview: [
      "Experience the best of the city’s history, architecture, and culture on this immersive Barcelona walking tour through the Old Town and Gothic Quarter. Join a passionate local guide and explore over 2,000 years of history as you wander Roman ruins, medieval squares, and hidden alleyways filled with stories.",
      "Discover must-see landmarks like the Barcelona Cathedral, Casa de l’Ardiaca, El Born, and the vibrant Las Ramblas, while also uncovering lesser-known gems that reveal the city’s authentic character.",
      "With headsets included, you’ll enjoy clear audio and a personalized experience in even the busiest streets. Whether you’re a history lover, culture seeker, or first-time visitor, this Barcelona walking tour offers the perfect introduction to the city.",
    ],
    itinerary: [
      {
        stop: "Plaça de Catalunya",
        duration: "10 min",
        text: "Discover the heart of Barcelona with this engaging walking tour starting at the iconic Plaça de Catalunya. Known as the city’s central hub, this lively square is the perfect starting point to explore the rich history and vibrant culture of Barcelona.",
      },
      {
        stop: "Gothic Quarter (Barri Gòtic)",
        duration: "30 min",
        text: "Welcome to the Gothic Quarter, the oldest part of Barcelona. As we walk these narrow medieval streets, imagine the footsteps of Romans, kings, and rebels echoing beneath us. You’ll see a blend of Roman foundations, Gothic arches, and 19th-century restorations. Look around—this area is full of secrets. Here’s where the old Roman forum once stood, and just a few steps away, we’ll pass under the famous Bishop’s Bridge. This is also where Picasso lived and studied. Notice how the architecture reflects centuries of change, yet the spirit of the city remains. I’ll point out some hidden symbols and stories as we go—many of which most tourists completely miss.",
      },
      {
        stop: "El Born",
        duration: "20 min",
        text: "Now we’re in El Born, one of the most atmospheric and artistic neighborhoods in Barcelona. This area was once a medieval marketplace, and today it’s known for its bohemian flair, artisan boutiques, and local bars. As we walk these cobbled streets, notice the narrow layout—designed long before cars. You’ll hear stories about how merchants lived and worked here, and how El Born was once a stronghold of Catalan resistance. I’ll point out important landmarks like the old trade guilds and the nearby Born Cultural Center, which reveals ruins from the 1700s. It’s one of the best places to feel the soul of the city.",
      },
      {
        stop: "Casa de l’Ardiaca",
        duration: "10 min",
        text: "Now we’ve arrived at one of the Gothic Quarter’s hidden gems — Casa de l’Ardiaca. From the outside, it might look like just another old stone building, but step closer and you’ll notice the beautiful blend of Gothic and Renaissance architecture. This was once the residence of the archdeacon, and today it houses the city’s Historical Archive. But what really captures everyone’s attention is this unique letterbox, added in the 1890s. Take a moment to admire it — see the birds tangled in vines and the turtle at the bottom? It’s a symbolic message about how slowly bureaucracy moves! Inside, there’s a peaceful courtyard with a fountain and palm trees — a perfect photo stop. While we won’t go deep inside during the tour, feel free to return after and explore the exhibits upstairs. This spot is a quiet oasis in the middle of the bustling old city and a great example of Barcelona’s layered history.",
      },
      {
        stop: "Barcelona Cathedral",
        duration: "20 min",
        text: "Here we are at the majestic Barcelona Cathedral, officially known as the Cathedral of the Holy Cross and Saint Eulalia. This Gothic masterpiece took over 150 years to complete. As we stand here, take a look at the richly decorated façade and the towers reaching to the sky. Through your headset, I’ll guide you through its fascinating history, including stories of Saint Eulalia, the young martyr whose tomb lies beneath the altar. You’ll also learn about the Gothic cloister filled with palm trees, fountains, and even live geese—a symbol of vigilance. We won’t enter during the tour, but I’ll explain what to look for if you visit inside afterward.",
      },
    ],
    seoTitle: "Barcelona Walking Tour: Old Town, Hidden Gems",
    seoDescription:
      "Explore Barcelona’s rich history and vibrant culture on a guided walking tour through the Gothic Quarter and Old Town.",
    bookingOptions: [
      {
        label: "English",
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
      promoSlug: "sagrada-familia",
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
  tour.meetingPoint.promoSlug
    ? getTourBySlug(tour.meetingPoint.promoSlug)
    : undefined;

export { SITE_URL, absoluteUrl } from "@/lib/seo";
