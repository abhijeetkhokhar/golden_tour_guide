import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/golden-logo.png.asset.json";

const links = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Tours" },
  { to: "/about", label: "About" },
  { to: "/affiliate", label: "Affiliate" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/85 backdrop-blur-md border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={logo.url}
            alt="Golden Tour Guide"
            width={44}
            height={44}
            className="h-11 w-auto drop-shadow-[0_0_20px_oklch(0.82_0.16_80/0.35)]"
          />
          <span className="hidden sm:block font-display text-lg leading-tight">
            <span className="block text-gold">Golden</span>
            <span className="block text-xs tracking-[0.3em] text-muted-foreground">TOUR GUIDE</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:scale-x-0 after:origin-left after:bg-gold after:transition-transform hover:after:scale-x-100"
              activeProps={{ className: "text-gold after:scale-x-100" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/tours"
            className="inline-flex items-center rounded-full bg-gradient-gold text-gold-foreground px-5 py-2 text-sm font-semibold shadow-gold hover:scale-[1.03] active:scale-95 transition-transform"
          >
            Book Now
          </Link>
        </nav>

        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy-deep/95 backdrop-blur-md border-t border-white/10 animate-fade-in">
          <nav className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-base text-foreground/90 hover:text-gold"
                activeProps={{ className: "text-gold" }}
                activeOptions={{ exact: l.to === "/" }}
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/tours"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-gradient-gold text-gold-foreground px-5 py-3 text-sm font-semibold shadow-gold"
            >
              Book Now
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
