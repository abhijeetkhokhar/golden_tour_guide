import { Link, useRouterState } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo_light.png";
import { tours } from "@/data/tours";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

/*
 * Header: a calm white bar with plain links, a language switcher and a dark "Book a tour" button.
 * Booking links are not part of the header.
 */

type NavLink = { to: string; label: string; exact?: boolean };

const links: NavLink[] = [
  { to: "/tours", label: "Tours" },
  { to: "/about-us", label: "About" },
  { to: "/affiliate", label: "Affiliate" },
  { to: "/contact-us", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

const linkClass =
  "inline-flex h-10 items-center rounded-full px-3.5 text-[0.9375rem] font-medium text-ink-soft transition-colors duration-200 hover:bg-sand hover:text-ink";
const activeClass = "!text-ink bg-sand";
const mobileLinkClass =
  "block rounded-xl px-3 py-3 text-lg font-medium text-ink-soft transition-colors hover:bg-sand hover:text-ink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Tour detail pages live at /<slug>, so mark "Tours" active on them too.
  const onTourDetail = tours.some(
    (t) => pathname.replace(/\/$/, "") === `/${t.slug}`,
  );

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the route changes.
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node))
        close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-[border-color,box-shadow] duration-200 ${
        scrolled || open
          ? "border-b border-line shadow-xs"
          : "border-b border-transparent"
      }`}
    >
      <div className="page-container flex h-[4.5rem] items-center justify-between gap-4 md:h-20">
        <Link
          to="/"
          className="flex shrink-0 items-center"
          aria-label="Golden Tour Guide, home"
        >
          <img
            src={logo}
            alt="Golden Tour Guide"
            width={369}
            height={196}
            className="h-11 w-auto md:h-[3.25rem]"
          />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`${linkClass} ${l.to === "/tours" && onTourDetail ? activeClass : ""}`}
              activeProps={{ className: activeClass }}
              activeOptions={{ exact: l.exact ?? false }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          <Link
            to="/tours"
            className="btn btn-dark btn-sm hidden sm:inline-flex"
          >
            Book a tour
          </Link>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease }}
            className="max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-white lg:hidden"
          >
            <nav aria-label="Mobile" className="page-container py-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={`${mobileLinkClass} ${l.to === "/tours" && onTourDetail ? activeClass : ""}`}
                  activeProps={{ className: activeClass }}
                  activeOptions={{ exact: l.exact ?? false }}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 grid gap-2 border-t border-line pt-4 sm:grid-cols-2">
                <Link to="/tours" className="btn btn-dark btn-lg">
                  Book a tour
                </Link>
                <a
                  href="https://wa.me/34623414709"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <WhatsAppIcon className="size-5 text-whatsapp" /> WhatsApp us
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
