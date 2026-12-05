import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Award, BadgeCheck, MapPin, UserRound } from "lucide-react";
import heroImg from "@/assets/hero-barcelona-1280.webp";
import { tours } from "@/data/tours";

/**
 * "Golden Tour Guide in numbers" as a bento grid (after the MotionSites "Bento Grid
 * Stats" direction): one large travellers tile and three smaller tiles, each with a
 * small scene drawn from real site content (the four tours, the 2023–2026 awards).
 * Numbers count up once when seen; the server renders the final figure, and
 * reduced-motion users get it with no movement.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function useScene<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const still = !!useReducedMotion();
  return { ref, on: inView || still, still, inView };
}

function CountUp({ to, play, still }: { to: number; play: boolean; still: boolean }) {
  const [val, setVal] = useState(to);
  useEffect(() => {
    if (!play || still) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setVal(v) });
    return () => c.stop();
  }, [play, still, to]);
  return <span className="tabular">{compact.format(to >= 1000 ? val : Math.round(val))}+</span>;
}

function Stat({
  to,
  label,
  play,
  still,
  dark = false,
  big = false,
}: {
  to: number;
  label: string;
  play: boolean;
  still: boolean;
  dark?: boolean;
  big?: boolean;
}) {
  return (
    <dl className="flex flex-col-reverse">
      <dt className={`mt-1 text-sm font-medium ${dark ? "text-white/75" : "text-ink-soft"}`}>{label}</dt>
      <dd
        className={`font-display font-semibold leading-none tracking-tight ${
          dark ? "text-white" : "text-ink"
        } ${big ? "text-6xl md:text-7xl" : "text-4xl md:text-5xl"}`}
      >
        <CountUp to={to} play={play} still={still} />
      </dd>
    </dl>
  );
}

function Tile({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`relative overflow-hidden rounded-3xl ${className}`}>{children}</div>;
}

/* Large tile: the four tours fanned like postcards above the travellers figure. */
function TravellersTile() {
  const { ref, on, still, inView } = useScene<HTMLDivElement>();
  const fan = [
    { r: -14, x: -138 },
    { r: -5, x: -46 },
    { r: 5, x: 46 },
    { r: 14, x: 138 },
  ];
  return (
    <div ref={ref} className="sm:col-span-2 lg:row-span-2">
      <Tile className="flex h-full min-h-[24rem] flex-col justify-between bg-navy-deep p-7 md:p-9">
        <img
          src={heroImg}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />

        <div className="relative mx-auto mt-2 h-48 w-full max-w-md max-sm:scale-[0.78]" aria-hidden="true">
          {tours.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={still ? false : { rotate: 0, x: 0, y: 24, opacity: 0 }}
              animate={on ? { rotate: fan[i].r, x: fan[i].x, y: Math.abs(fan[i].r) * 0.8, opacity: 1 } : undefined}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.7, ease: EASE }}
              className="absolute left-1/2 top-0 -ml-[3.75rem] w-[7.5rem] rounded-xl bg-white p-1.5 pb-2 shadow-float"
            >
              <img
                src={t.imageCard}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
              <p className="mt-1.5 truncate px-0.5 text-[0.625rem] font-semibold text-ink">{t.shortTitle}</p>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <Stat to={1_000_000} label="Happy travellers" play={inView} still={still} dark big />
          <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-white/80">
            From Gaudí's Barcelona to the Royal Palace in Madrid.
          </p>
        </div>
      </Tile>
    </div>
  );
}

/* Wide tile: the four tour stops joined by a route that draws itself. */
function LocationsTile() {
  const { ref, on, still, inView } = useScene<HTMLDivElement>();
  return (
    <div ref={ref} className="sm:col-span-2">
      <Tile className="flex h-full flex-col gap-6 border border-line bg-white p-7 md:flex-row md:items-center md:justify-between">
        <Stat to={4} label="Locations across Spain" play={inView} still={still} />
        <div className="relative flex-1 md:max-w-[22rem]" aria-hidden="true">
          <svg className="absolute inset-x-6 top-7 h-2 w-[calc(100%-3rem)]" viewBox="0 0 100 2" preserveAspectRatio="none">
            <motion.line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              stroke="var(--color-gold)"
              strokeWidth="2"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
              initial={still ? false : { pathLength: 0 }}
              animate={on ? { pathLength: 1 } : undefined}
              transition={{ delay: 0.3, duration: 1.2, ease: "easeInOut" }}
            />
          </svg>
          <ol className="relative flex justify-between">
            {tours.map((t, i) => (
              <motion.li
                key={t.slug}
                initial={still ? false : { opacity: 0, scale: 0.6 }}
                animate={on ? { opacity: 1, scale: 1 } : undefined}
                transition={{ delay: 0.3 + i * 0.3, type: "spring", stiffness: 320, damping: 20 }}
                className="flex w-16 flex-col items-center text-center"
              >
                <img
                  src={t.imageCard}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-14 rounded-full object-cover ring-[3px] ring-white shadow-card"
                />
                <span className="mt-2 text-[0.6875rem] font-semibold leading-tight text-ink">{t.shortTitle}</span>
                <span className="mt-0.5 inline-flex items-center gap-0.5 text-[0.625rem] text-ink-muted">
                  <MapPin className="size-2.5" />
                  {t.city}
                </span>
              </motion.li>
            ))}
          </ol>
        </div>
      </Tile>
    </div>
  );
}

/* Guides tile: three licence cards fanning out. */
function GuidesTile() {
  const { ref, on, still, inView } = useScene<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Tile className="flex h-full min-h-[15rem] flex-col justify-between bg-gold-soft p-7">
        <div className="relative h-20" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={still ? false : { x: 0, rotate: 0, opacity: 0 }}
              animate={on ? { x: i * 30, rotate: (i - 1) * 6, opacity: 1 } : undefined}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.55, ease: EASE }}
              style={{ zIndex: 3 - i }}
              className="absolute left-0 top-1 flex w-44 items-center gap-2 rounded-xl bg-white p-2.5 shadow-card"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand text-ink-soft">
                <UserRound className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-ink">
                  Licensed guide
                  <BadgeCheck className="size-3 text-success" />
                </span>
                <span className="mt-1 block h-1 w-14 rounded-full bg-line" />
              </span>
            </motion.div>
          ))}
        </div>
        <Stat to={150} label="Professional guides" play={inView} still={still} />
      </Tile>
    </div>
  );
}

/* Years tile: 2023 to 2026, an award each year, lighting up in turn. */
function YearsTile() {
  const { ref, on, still, inView } = useScene<HTMLDivElement>();
  const years = [2023, 2024, 2025, 2026];
  return (
    <div ref={ref}>
      <Tile className="flex h-full min-h-[15rem] flex-col justify-between border border-line bg-ivory p-7">
        <div aria-hidden="true">
          <div className="relative flex items-center justify-between">
            <div className="absolute inset-x-3 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
            <motion.div
              initial={still ? false : { scaleX: 0 }}
              animate={on ? { scaleX: 1 } : undefined}
              transition={{ delay: 0.3, duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-x-3 top-1/2 h-0.5 origin-left -translate-y-1/2 bg-gold"
            />
            {years.map((y, i) => (
              <motion.span
                key={y}
                initial={still ? false : { scale: 0.5, backgroundColor: "#ffffff" }}
                animate={on ? { scale: 1, backgroundColor: "#f5b800" } : undefined}
                transition={{ delay: 0.3 + i * 0.35, type: "spring", stiffness: 380, damping: 18 }}
                className="relative grid size-7 place-items-center rounded-full border-2 border-white text-ink shadow-xs"
              >
                <Award className="size-3.5" />
              </motion.span>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[0.6875rem] font-medium text-ink-muted tabular">
            {years.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-soft">Award-winning every year</p>
        </div>
        <Stat to={4} label="Years of experience" play={inView} still={still} />
      </Tile>
    </div>
  );
}

export function StatsBand() {
  return (
    <section className="py-16 md:py-24">
      <div className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="section-title max-w-xl">A local team trusted by travellers from everywhere.</h2>
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            Spain's best-loved sights, guided by licensed locals and recognised with an award every year since 2023.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          <TravellersTile />
          <LocationsTile />
          <GuidesTile />
          <YearsTile />
        </div>
      </div>
    </section>
  );
}
