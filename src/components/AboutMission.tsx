import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BadgeCheck, Check, Clock, MapPin, RotateCcw, ShieldCheck, Zap } from "lucide-react";
import parkGuell from "@/assets/tour-park-guell-800.webp";
import sagrada from "@/assets/tour-sagrada-familia-800.webp";
import walking from "@/assets/tour-walking-800.webp";

/**
 * About page, "Our Mission & Philosophy", after the MotionSites "Interior Features" design:
 * a centred heading and the mission text, then "Our Guarantee" as a row of tall photo cards,
 * each with a small detail floating on the photo and its promise at the bottom. The row grows
 * into place as it scrolls into view; reduced motion keeps it still. Copy is unchanged.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`absolute inline-flex items-center gap-1.5 rounded-xl bg-white/95 px-3 py-2 text-xs font-semibold text-ink shadow-float backdrop-blur ${className}`}
    >
      {children}
    </span>
  );
}

const guarantees = [
  {
    text: "100% Refundable up to 24 hours prior",
    image: sagrada,
    icon: RotateCcw,
    dot: "bg-success",
    detail: (
      <>
        <Chip className="left-4 top-4">
          <span className="grid size-5 place-items-center rounded-full bg-success text-white">
            <Check className="size-3" strokeWidth={3} />
          </span>
          100% refunded
        </Chip>
        <Chip className="right-4 top-[4.5rem] font-medium text-ink-soft">Plans changed? No problem.</Chip>
      </>
    ),
  },
  {
    text: "Verified, certified local guides only",
    image: walking,
    icon: BadgeCheck,
    dot: "bg-navy-deep",
    detail: (
      <>
        <Chip className="right-4 top-4">
          <BadgeCheck className="size-4 text-success" />
          Licensed guide
        </Chip>
        <Chip className="left-4 top-[4.5rem] font-medium text-ink-soft">Tourism Authority certified</Chip>
      </>
    ),
  },
  {
    text: "Authentic routes and historical depth",
    image: parkGuell,
    icon: MapPin,
    dot: "bg-gold",
    detail: (
      <>
        <Chip className="left-4 top-4">
          <Zap className="size-3.5 fill-gold text-gold" />
          Skip-the-line entry
        </Chip>
        <Chip className="right-4 top-[4.5rem]">
          <Clock className="size-3.5 text-ink-muted" />
          1h 15m with your guide
        </Chip>
      </>
    ),
  },
];

export function AboutMission() {
  const rowRef = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [0.4, 1]);

  const rise = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0.001, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px 0px" },
          transition: { duration: 0.55, ease: EASE, delay },
        };

  return (
    <section className="border-t border-line py-16 md:py-20">
      <div className="page-container">
        <div className="mx-auto max-w-3xl md:text-center">
          <motion.h2 {...rise(0)} className="section-title">
            Our Mission & Philosophy
          </motion.h2>
          <motion.div {...rise(0.08)} className="mt-5 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
            <p>
              Our vision is to become one of the most trusted names in the tourism industry by delivering
              exceptional travel experiences that inspire and create lasting memories. We believe every
              journey should be enjoyable, seamless, and filled with meaningful moments. Through quality
              service, careful planning, and a commitment to customer satisfaction, we strive to make every
              trip truly unforgettable.
            </p>
            <p>
              We are dedicated to exceeding expectations by providing reliable support, personalized
              experiences, and outstanding value. As we continue to grow, our focus remains on innovation,
              excellence, and building lasting relationships with travelers while creating memorable
              journeys that people can trust and enjoy.
            </p>
          </motion.div>
        </div>

        <motion.h3
          {...rise(0)}
          className="mt-10 flex items-center gap-2.5 text-xl md:mt-12 md:justify-center"
        >
          <ShieldCheck className="size-5 shrink-0 text-success" aria-hidden />
          Our Guarantee
        </motion.h3>

        <motion.div
          ref={rowRef}
          style={still ? undefined : { scale, opacity }}
          className="mt-6 origin-top"
        >
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0">
            {guarantees.map((g, i) => (
              <motion.li
                key={g.text}
                {...rise(i * 0.08)}
                className="group relative h-[20rem] w-[80%] shrink-0 snap-start overflow-hidden rounded-3xl bg-navy-deep md:h-[21rem] md:w-auto"
              >
                <img
                  src={g.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/10 to-transparent"
                  aria-hidden="true"
                />
                <motion.div
                  aria-hidden="true"
                  initial={still ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px 0px" }}
                  transition={{ duration: 0.5, ease: EASE, delay: 0.35 + i * 0.12 }}
                >
                  {g.detail}
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className={`grid size-8 place-items-center rounded-full ${g.dot} text-white`}>
                    <g.icon className="size-4" aria-hidden />
                  </span>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">{g.text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
