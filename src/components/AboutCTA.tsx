import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import panorama from "@/assets/hero-barcelona-1920.webp";

/**
 * About page closing call to action, after the MotionSites "Orbis CTA" design: one wide scenic
 * panel (our Park Güell panorama) with the message on the right as short, bold stacked lines and
 * one gold accent line. The scene drifts gently with the pointer (a few pixels, springy) and the
 * lines rise in turn; reduced motion keeps everything still.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const x = useTransform(sx, (v) => v * -14);
  const y = useTransform(sy, (v) => v * -10);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (still || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const line = (delay: number) =>
    still
      ? {}
      : {
          initial: { opacity: 0.001, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px 0px" },
          transition: { duration: 0.55, ease: EASE, delay },
        };

  return (
    <section className="pb-16 md:pb-24">
      <div className="page-container">
        <div
          ref={ref}
          onPointerMove={onMove}
          onPointerLeave={reset}
          className="relative isolate overflow-hidden rounded-3xl bg-navy-deep"
        >
          <motion.img
            src={panorama}
            alt=""
            loading="lazy"
            decoding="async"
            aria-hidden="true"
            style={still ? undefined : { x, y }}
            className="absolute -inset-4 -z-10 h-[calc(100%+2rem)] w-[calc(100%+2rem)] max-w-none object-cover object-[30%_55%]"
          />
          <div
            className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/90 via-navy-deep/50 to-navy-deep/10 md:bg-gradient-to-r md:from-transparent md:via-navy-deep/45 md:to-navy-deep/90"
            aria-hidden="true"
          />

          <div className="flex min-h-[26rem] items-end p-7 sm:p-10 md:min-h-[30rem] md:items-center md:justify-end md:p-14">
            <div className="max-w-md">
              <h2 className="font-display font-semibold uppercase leading-[0.98] tracking-tight text-white">
                <motion.span {...line(0)} className="block text-[clamp(2rem,1.4rem+2vw,3rem)]">
                  Ready to explore
                </motion.span>
                <motion.span {...line(0.1)} className="block text-[clamp(2rem,1.4rem+2vw,3rem)] text-gold">
                  with us?
                </motion.span>
              </h2>
              <motion.p {...line(0.2)} className="mt-5 text-base leading-relaxed text-white/80">
                Browse our guided tours and private excursions. Secure your spot today with flexible
                cancellations.
              </motion.p>
              <motion.div {...line(0.3)} className="mt-7 flex flex-wrap gap-3">
                <Link to="/tours" className="btn btn-primary btn-lg group">
                  Browse Our Tours
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
                <Link
                  to="/contact-us"
                  className="btn btn-lg border border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  Get In Touch
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
