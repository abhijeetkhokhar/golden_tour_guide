export type Testimonial = {
  name: string;
  quote: string;
  /** Short line lifted word for word from the quote, shown large. */
  highlight?: string;
  /** Tour the review mentions (a slug in src/data/tours.ts), when the review names it. */
  tour?: string;
  /** Guide the review names, when it names one. */
  guide?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Jennifer Cordin",
    quote:
      "Hasiel was incredible in helping me onto another tour when i missed my booked one.  Went way beyond what was neccessary. Really great tour. Our guide was amazing and Park Guell should not be missed by anyone visiting barcelona.  Completely awe inspiring! Thank you,  Jennifer",
    highlight: "Completely awe inspiring!",
    tour: "park-guell",
  },
  {
    name: "Catherine Lesourd",
    quote:
      "Thanks Georgina! We despaired of being able to see the Park Guell during our trip: tickets sold out, tight schedules, long queues. Georgina, good, nice, prepared. It costs a little, but it's really worth it and keeps what it promises.",
    highlight: "Really worth it and keeps what it promises.",
    tour: "park-guell",
    guide: "Georgina",
  },
  {
    name: "Catherine Plank",
    quote:
      "Our guide, Marta, was great! She was very informative with her own twist! Would highly recommend. Such a beautiful and unforgettable basilica.",
    highlight: "Such a beautiful and unforgettable basilica.",
    tour: "sagrada-familia",
    guide: "Marta",
  },
  {
    name: "Jennifer Taylor",
    quote:
      "Marta was a fantastic tour guide. She was funny and informative and perfectly paced the tour. We were lucky to get into her group. I wish we had time for her to give us a full tour of Barcelona!",
    highlight: "Perfectly paced the tour.",
    guide: "Marta",
  },
  {
    name: "Philippa Hardy",
    quote:
      "Carles was a fantastic guide when our family of 4 from Sydney visited Sagrada Familia back in July. He eased the stress of being a tourist at one of the most visited sites in Europe and we really learnt a lot and enjoyed our experience.",
    highlight: "He eased the stress of being a tourist.",
    tour: "sagrada-familia",
    guide: "Carles",
  },
  {
    name: "Katherine Taylor",
    quote:
      "Marta was our tour guide. She was funny and made learning about Sagrada Família very interesting. The tour was the perfect length of time; the information she included was exactly what I wanted to know and more. I would highly recommend taking a tour and using this company - ask for Marta if you can!",
    highlight: "The tour was the perfect length of time.",
    tour: "sagrada-familia",
    guide: "Marta",
  },
];
