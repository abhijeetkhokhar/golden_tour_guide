import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Award, Check, MapPin, ScanLine, ShieldCheck, Smartphone } from "lucide-react";
import walkingImg from "@/assets/tour-walking-800.webp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * The four booking promises as visual cards. Each picture plays one short scene
 * when it scrolls into view (and again on hover): the refund lands, the guide's
 * badge appears, the voucher is ready to scan, WhatsApp replies. Scenes are
 * decorative and hidden from screen readers; the text carries the meaning.
 * Reduced-motion users get the finished picture with no movement.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

type VisualProps = { play: boolean; still: boolean };

/* A fixed 9×9 pattern so the voucher's code reads as a QR code without being one. */
const QR = [
  "111111101",
  "100000101",
  "101110100",
  "101110111",
  "100000001",
  "111111101",
  "001010110",
  "110101011",
  "101101101",
].join("");

function RefundVisual({ play, still }: VisualProps) {
  const on = play || still;
  return (
    <div className="grid h-full place-items-center bg-success-soft px-6">
      <motion.div
        initial={still ? false : { opacity: 0, y: 16 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
        className="w-full max-w-[14rem] rounded-xl bg-white p-4 shadow-card"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-ink-muted">Sagrada Família</span>
          <motion.span
            initial={still ? false : { opacity: 0, scale: 0.8 }}
            animate={on ? { opacity: 1, scale: 1 } : undefined}
            transition={{ delay: 0.35, duration: 0.3 }}
            className="rounded-full bg-sand px-2 py-0.5 text-[0.6875rem] font-medium text-ink-soft"
          >
            Cancelled
          </motion.span>
        </div>
        <div className="mt-3 flex items-center gap-2.5">
          <motion.span
            initial={still ? false : { scale: 0 }}
            animate={on ? { scale: 1 } : undefined}
            transition={{ delay: 0.6, type: "spring", stiffness: 420, damping: 18 }}
            className="grid size-8 shrink-0 place-items-center rounded-full bg-success text-white"
          >
            <Check className="size-4" strokeWidth={2.5} />
          </motion.span>
          <div>
            <p className="font-display text-lg font-semibold leading-none text-ink">100% refunded</p>
            <p className="mt-1 text-[0.6875rem] text-ink-muted">Cancelled 24h+ before the tour</p>
          </div>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-success-soft">
          <motion.div
            initial={still ? false : { scaleX: 0 }}
            animate={on ? { scaleX: 1 } : undefined}
            transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
            className="h-full origin-left rounded-full bg-success"
          />
        </div>
      </motion.div>
    </div>
  );
}

function GuideVisual({ play, still }: VisualProps) {
  const on = play || still;
  return (
    <div className="relative h-full overflow-hidden">
      <motion.img
        src={walkingImg}
        alt=""
        loading="lazy"
        decoding="async"
        initial={still ? false : { scale: 1.08 }}
        animate={on ? { scale: 1 } : undefined}
        transition={{ duration: 1.1, ease: EASE }}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
      <motion.span
        initial={still ? false : { opacity: 0, x: -12 }}
        animate={on ? { opacity: 1, x: 0 } : undefined}
        transition={{ delay: 0.35, duration: 0.4, ease: EASE }}
        className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[0.6875rem] font-medium text-white backdrop-blur-sm"
      >
        <MapPin className="size-3" />
        Gothic Quarter, Barcelona
      </motion.span>
      <motion.span
        initial={still ? false : { opacity: 0, y: 14 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ delay: 0.6, duration: 0.4, ease: EASE }}
        className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink shadow-card"
      >
        <Award className="size-3.5 text-amber" />
        Licensed guide
      </motion.span>
    </div>
  );
}

function VoucherVisual({ play, still }: VisualProps) {
  const on = play || still;
  return (
    <div className="relative h-full overflow-hidden bg-gold-soft">
      <motion.div
        initial={still ? false : { y: 60 }}
        animate={on ? { y: 0 } : undefined}
        transition={{ duration: 0.6, ease: EASE }}
        className="absolute left-1/2 top-6 w-[9.5rem] -translate-x-1/2 rounded-t-[1.75rem] border-[5px] border-b-0 border-ink bg-white px-3 pb-6 pt-3"
      >
        <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-line" />
        <p className="text-[0.625rem] font-medium text-ink-muted">Your voucher</p>
        <p className="font-display text-sm font-semibold leading-tight text-ink">Park Güell</p>
        <div className="relative mt-2 overflow-hidden rounded-md border border-line p-1.5">
          <div className="grid grid-cols-9 gap-[2px]">
            {QR.split("").map((c, i) => (
              <motion.span
                key={i}
                initial={still ? false : { opacity: 0 }}
                animate={on ? { opacity: 1 } : undefined}
                transition={{ delay: 0.45 + i * 0.006, duration: 0.15 }}
                className={`aspect-square rounded-[1px] ${c === "1" ? "bg-ink" : ""}`}
              />
            ))}
          </div>
          {!still && on && (
            <motion.span
              initial={{ top: "0%" }}
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ delay: 1.1, duration: 2.4, ease: "easeInOut", repeat: Infinity }}
              className="absolute inset-x-0 h-0.5 bg-gold shadow-[0_0_8px_2px_var(--color-gold)]"
            />
          )}
        </div>
      </motion.div>
      <motion.span
        initial={still ? false : { opacity: 0, scale: 0.8 }}
        animate={on ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 1.05, type: "spring", stiffness: 380, damping: 20 }}
        className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.6875rem] font-semibold text-success shadow-card"
      >
        <ScanLine className="size-3" />
        Ready to scan
      </motion.span>
    </div>
  );
}

function HelpVisual({ play, still }: VisualProps) {
  const on = play || still;
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 bg-ivory px-5">
      <motion.p
        initial={still ? false : { opacity: 0, y: 10 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.35, ease: EASE }}
        className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-xs text-ink shadow-xs"
      >
        Hi! Where do we meet for the tour?
      </motion.p>
      <div className="min-h-[3.25rem]">
        <AnimatePresence mode="wait" initial={false}>
          {!still && on ? <TypingThenReply key="seq" /> : still ? <Reply key="r" /> : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Reply() {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="flex max-w-[88%] items-start gap-2 rounded-2xl rounded-bl-md bg-success-soft px-3.5 py-2 text-xs text-ink shadow-xs"
    >
      <MapPin className="mt-px size-3.5 shrink-0 text-success" />
      At the main entrance. Here's the map and a photo.
    </motion.p>
  );
}

function TypingThenReply() {
  const [typing, setTyping] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setTyping(false), 1700);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence mode="wait">
      {typing ? (
        <motion.span
          key="dots"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.2 }}
          className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-xs"
        >
          {[0, 1, 2].map((d) => (
            <motion.span
              key={d}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
              className="size-1.5 rounded-full bg-ink-muted"
            />
          ))}
        </motion.span>
      ) : (
        <Reply key="reply" />
      )}
    </AnimatePresence>
  );
}

type Item = {
  icon: ComponentType<{ className?: string }>;
  title: string;
  text: string;
  Visual: ComponentType<VisualProps>;
};

const items: Item[] = [
  {
    icon: ShieldCheck,
    title: "Free Cancellation",
    text: "Book now, decide later. Cancel up to 24 hours before your activity and get 100% back.",
    Visual: RefundVisual,
  },
  {
    icon: Award,
    title: "Certified Guides",
    text: "Every guide is officially licensed by the Tourism Authority, so you're in expert hands from the first stop.",
    Visual: GuideVisual,
  },
  {
    icon: Smartphone,
    title: "Mobile Voucher",
    text: "Your voucher lives on your phone. No printing, just show it at the meeting point.",
    Visual: VoucherVisual,
  },
  {
    icon: WhatsAppIcon,
    title: "Help on WhatsApp",
    text: "Questions before your tour? Message us, Mon–Fri, 9:00–18:00 (CET).",
    Visual: HelpVisual,
  },
];

function PromiseCard({ item, index }: { item: Item; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const still = !!useReducedMotion();
  const [replay, setReplay] = useState(0);
  const { icon: Icon, title, text, Visual } = item;

  return (
    <motion.li
      ref={ref}
      initial={still ? false : { opacity: 0.001, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
      onMouseEnter={() => !still && inView && setReplay((r) => r + 1)}
      className="group flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:w-auto"
    >
      <div className="h-44 shrink-0 select-none" aria-hidden="true">
        <Visual key={replay} play={inView} still={still} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="flex items-center gap-2 font-display text-[1.0625rem] font-semibold tracking-tight text-ink">
          <Icon className="size-[1.125rem] shrink-0 text-amber" />
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
      </div>
    </motion.li>
  );
}

export function ValueProps() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="section-title max-w-xl">Booked in minutes. Covered all the way.</h2>
        <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
          Every tour comes with these four promises, so the only thing left to plan is which one.
        </p>
      </div>

      <ul
        aria-label="Our booking promises"
        tabIndex={0}
        className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 pt-1 outline-offset-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4"
      >
        {items.map((item, i) => (
          <PromiseCard key={item.title} item={item} index={i} />
        ))}
      </ul>
    </div>
  );
}
