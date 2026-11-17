import { Award, Smartphone, ShieldCheck, Headphones } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  {
    icon: ShieldCheck,
    title: "Free Cancellation",
    text: "100% refund up to 24 hours before your activity.",
  },
  { icon: Award, title: "Certified Guides", text: "Officially licensed by the Tourism Authority." },
  {
    icon: Smartphone,
    title: "Mobile Voucher",
    text: "No printing required — just show your phone.",
  },
  {
    icon: Headphones,
    title: "24/7 Help",
    text: "We're standing by around the clock for travellers.",
  },
];

export function ValueProps() {
  return (
    <section className="relative py-20 border-y border-white/10 bg-navy-deep/40">
      <h2 className="sr-only">Why book with Golden Tour Guide</h2>
      <div className="max-w-7xl mx-auto px-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.08}>
            <div className="group h-full rounded-2xl border border-white/10 bg-card/60 p-6 hover:border-gold/50 hover:-translate-y-1 transition-all">
              <div className="inline-flex items-center justify-center size-12 rounded-xl bg-gradient-gold text-gold-foreground shadow-gold">
                <it.icon className="size-6" />
              </div>
              <h3 className="mt-5 text-lg font-display">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
