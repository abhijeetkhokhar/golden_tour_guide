import useEmblaCarousel from "embla-carousel-react";
import { Quote, Star } from "lucide-react";
import { useCallback } from "react";
import { testimonials } from "@/data/testimonials";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  return (
    <section className="relative py-24">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <p className="text-xs tracking-[0.4em] text-gold uppercase">Testimonial</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-display max-w-2xl">
            What travellers say about us
          </h2>
        </Reveal>

        <div className="mt-12 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="shrink-0 grow-0 basis-[85%] sm:basis-[55%] lg:basis-[38%] rounded-2xl border border-white/10 bg-card p-8 shadow-elegant"
              >
                <Quote className="size-8 text-gold/70" />
                <p className="mt-4 text-foreground/90 leading-relaxed">"{t.quote}"</p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    {t.tour && <p className="text-xs text-muted-foreground">{t.tour} Tour</p>}
                  </div>
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-gold" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={prev}
            className="rounded-full border border-white/20 hover:border-gold hover:text-gold px-4 py-2 text-sm transition"
          >
            ← Prev
          </button>
          <button
            onClick={next}
            className="rounded-full border border-white/20 hover:border-gold hover:text-gold px-4 py-2 text-sm transition"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}
