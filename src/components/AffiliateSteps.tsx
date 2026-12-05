import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, Link2, MousePointer2 } from "lucide-react";
import { tours } from "@/data/tours";

/**
 * Affiliate page, "How It Works": the three steps as visual cards (same pattern as the home page's promises). Each picture plays one short scene when it
 * scrolls into view: the application is sent, a post shares a tour link, the 20% commission
 * comes in monthly. Scenes are decorative and hidden from screen readers; the text carries the
 * meaning, and reduced-motion users get the finished picture.
 */

const EASE = [0.22, 1, 0.36, 1] as const;
type V = { on: boolean; still: boolean };

function SignUpVisual({ on, still }: V) {
  return (
    <div className="grid h-full place-items-center bg-gold-soft px-6">
      <motion.div
        initial={still ? false : { opacity: 0, y: 14 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
        className="w-full max-w-[13.5rem] rounded-xl bg-white p-3.5 shadow-card"
      >
        {["Name", "Website"].map((label, i) => (
          <div key={label} className={i ? "mt-2.5" : ""}>
            <p className="text-[0.625rem] font-medium text-ink-muted">{label}</p>
            <div className="mt-1 h-6 rounded-md border border-line px-2 py-[0.4375rem]">
              <motion.span
                initial={still ? false : { scaleX: 0 }}
                animate={on ? { scaleX: 1 } : undefined}
                transition={{ delay: 0.35 + i * 0.4, duration: 0.5, ease: "easeOut" }}
                className="block h-1.5 w-2/3 origin-left rounded-full bg-ink/25"
              />
            </div>
          </div>
        ))}
        <motion.div
          initial={still ? false : { opacity: 0, scale: 0.85 }}
          animate={on ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 1.3, type: "spring", stiffness: 380, damping: 20 }}
          className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-success-soft py-1.5 text-[0.6875rem] font-semibold text-success"
        >
          <Check className="size-3" strokeWidth={3} /> Application sent
        </motion.div>
      </motion.div>
    </div>
  );
}

function PromoteVisual({ on, still }: V) {
  const t = tours.find((x) => x.slug === "sagrada-familia") ?? tours[0];
  return (
    <div className="relative grid h-full place-items-center bg-ivory px-6">
      <motion.div
        initial={still ? false : { opacity: 0, y: 14 }}
        animate={on ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE }}
        className="w-full max-w-[14rem] overflow-hidden rounded-xl bg-white shadow-card"
      >
        <div className="flex items-center gap-1 border-b border-line px-2.5 py-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-1.5 rounded-full bg-line" />
          ))}
          <span className="ml-1.5 text-[0.5625rem] text-ink-muted">Your blog</span>
        </div>
        <div className="flex gap-2.5 p-2.5">
          <img src={t.imageCard} alt="" loading="lazy" decoding="async" className="size-12 rounded-lg object-cover" />
          <div className="min-w-0 flex-1 space-y-1.5 pt-1">
            <span className="block h-1.5 w-full rounded-full bg-line" />
            <span className="block h-1.5 w-4/5 rounded-full bg-line" />
            <motion.span
              initial={still ? false : { opacity: 0, x: -6 }}
              animate={on ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.5, duration: 0.35 }}
              className="mt-1 inline-flex items-center gap-1 rounded-full bg-gold-soft px-2 py-0.5 text-[0.625rem] font-semibold text-amber"
            >
              <Link2 className="size-2.5" /> Book {t.shortTitle}
            </motion.span>
          </div>
        </div>
      </motion.div>
      {/* A reader's cursor moves in and clicks the link */}
      <motion.span
        initial={still ? false : { opacity: 0, x: 60, y: 40 }}
        animate={on ? { opacity: [0, 1, 1, 1], x: [60, 10, 10, 10], y: [40, 18, 18, 18], scale: [1, 1, 0.85, 1] } : undefined}
        transition={{ delay: 0.9, duration: 1.2, times: [0, 0.6, 0.8, 1], ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 text-ink drop-shadow"
      >
        <MousePointer2 className="size-5 fill-white" />
      </motion.span>
    </div>
  );
}

function EarnVisual({ on, still }: V) {
  const bars = [38, 52, 46, 68, 74, 92];
  return (
    <div className="flex h-full flex-col justify-between bg-navy-deep p-5 text-white">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[0.6875rem] text-white/60">Your commission</p>
          <motion.p
            initial={still ? false : { opacity: 0, y: 8 }}
            animate={on ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="font-display text-3xl font-semibold leading-none text-gold"
          >
            20%
          </motion.p>
        </div>
        <motion.span
          initial={still ? false : { opacity: 0, scale: 0.8 }}
          animate={on ? { opacity: 1, scale: 1 } : undefined}
          transition={{ delay: 1.2, type: "spring", stiffness: 380, damping: 20 }}
          className="rounded-full bg-white/10 px-2.5 py-1 text-[0.6875rem] font-medium"
        >
          Paid monthly
        </motion.span>
      </div>
      <div className="flex h-16 items-end gap-2">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={still ? false : { scaleY: 0 }}
            animate={on ? { scaleY: 1 } : undefined}
            transition={{ delay: 0.35 + i * 0.1, duration: 0.5, ease: EASE }}
            style={{ height: `${h}%` }}
            className={`flex-1 origin-bottom rounded-t-md ${i === bars.length - 1 ? "bg-gold" : "bg-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    title: "Sign Up",
    description:
      "Joining our affiliate program is free and easy. Simply complete the registration form, and your application will be reviewed by our team.",
    Visual: SignUpVisual,
  },
  {
    title: "Promote",
    description:
      "Once approved, you'll gain access to our marketing materials. Share these materials on your website, blog, or social media to attract potential travelers.",
    Visual: PromoteVisual,
  },
  {
    title: "Earn Commissions",
    description:
      "Whenever a customer referred by you books a trip or service with us, you'll earn a 20% commission. Commissions are paid on a monthly basis.",
    Visual: EarnVisual,
  },
];

function StepCard({ s, index }: { s: (typeof steps)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const still = !!useReducedMotion();
  const on = inView || still;
  return (
    <motion.li
      ref={ref}
      initial={still ? false : { opacity: 0.001, y: 16 }}
      animate={on ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.12 }}
      className="relative flex w-[80%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-lift motion-reduce:hover:translate-y-0 sm:w-auto"
    >
      <div className="relative h-44 shrink-0 select-none" aria-hidden="true">
        <s.Visual on={on} still={still} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="flex items-center gap-2 font-display text-[1.0625rem] font-semibold tracking-tight text-ink">
          <span className="tabular grid size-7 shrink-0 place-items-center rounded-full bg-gold text-sm font-semibold text-ink">
            <span className="sr-only">Step </span>
            {index + 1}
          </span>
          {s.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">{s.description}</p>
      </div>
    </motion.li>
  );
}

export function AffiliateSteps() {
  return (
    <section className="py-16 md:py-20">
      <div className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="section-title max-w-xl">How It Works</h2>
          <p className="max-w-sm text-[0.9375rem] leading-relaxed text-ink-soft">
            Make money through your website, blog, or offline.
          </p>
        </div>
        <div className="relative mt-8">
          <ol aria-label="Three steps" tabIndex={0} className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 pt-1 outline-offset-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 md:grid-cols-3">
            {steps.map((s, i) => (
              <StepCard key={s.title} s={s} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
