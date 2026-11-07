import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTASection() {
  return (
    <section className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-navy-soft via-navy to-navy-deep p-12 md:p-16 text-center shadow-gold">
            <Sparkles className="absolute top-6 right-8 size-6 text-gold animate-sparkle" />
            <Sparkles
              className="absolute bottom-8 left-10 size-4 text-gold animate-sparkle"
              style={{ animationDelay: "1s" }}
            />
            <p className="text-xs tracking-[0.4em] text-gold uppercase">
              Ready when you are
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl font-display">
              Bid farewell to city living. <br />
              Step into{" "}
              <span className="text-gradient-gold">architectural wonders.</span>
            </h2>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto">
              Skip the queues. Hear the stories. Walk away with memories that
              last longer than a souvenir.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link
                to="/tours"
                className="inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-7 py-3 font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
              >
                Browse all tours
              </Link>
              <Link
                to="/contact-us"
                className="inline-flex items-center rounded-full border border-white/20 hover:border-gold hover:text-gold px-7 py-3 font-semibold transition"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
