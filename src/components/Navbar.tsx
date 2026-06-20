import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/main_logo.png";

type NavLink =
  | { kind: "route"; to: string; label: string; exact?: boolean }
  | { kind: "anchor"; href: string; label: string };

const links: NavLink[] = [
  { kind: "route", to: "/", label: "Home", exact: true },
  { kind: "route", to: "/tours", label: "Tours" },
  { kind: "anchor", href: "/#about", label: "About" },
  { kind: "route", to: "/affiliate", label: "Affiliate" },
  { kind: "anchor", href: "/#contact", label: "Contact" },
];

const linkClass =
  "text-lg font-medium text-foreground/80 hover:text-gold transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:scale-x-0 after:origin-left after:bg-gold after:transition-transform hover:after:scale-x-100";

const mobileLinkClass = "text-base text-foreground/90 hover:text-gold";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <header
      ref={menuRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy-deep/85 backdrop-blur-md border-b border-white/10 "
          : "bg-transparent py-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 flex items-center justify-between">
        <Link to="/" className="flex items-center group">
          <img
            src={logo}
            alt="Golden Tour Guide"
            className="h-18 md:h-30 w-auto drop-shadow-[0_0_20px_oklch(0.82_0.16_80/0.35)]"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) =>
            l.kind === "route" ? (
              <Link
                key={l.to}
                to={l.to}
                className={linkClass}
                activeProps={{ className: "text-gold after:scale-x-100" }}
                activeOptions={{ exact: l.exact ?? false }}
              >
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className={linkClass}>
                {l.label}
              </a>
            ),
          )}
        </nav>

        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-navy-deep/95 backdrop-blur-md border-t border-white/10 animate-fade-in">
          <nav className="px-6 py-6 flex flex-col gap-4">
            {links.map((l) =>
              l.kind === "route" ? (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={mobileLinkClass}
                  activeProps={{ className: "text-gold" }}
                  activeOptions={{ exact: l.exact ?? false }}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={mobileLinkClass}
                >
                  {l.label}
                </a>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
