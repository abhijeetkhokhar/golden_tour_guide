import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo_light.png";
import skyline from "@/assets/hero-barcelona-1280.webp";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/*
 * Footer, after the MotionSites "Wayfinder" pattern, kept compact: on a soft paper ground,
 * row 1 holds the logo, one line about us and the links; row 2 the contact details and the
 * copyright, centred; then a slim monochrome view of the city, like an engraving. The view is
 * our own Barcelona photograph, toned in CSS (no drawn illustration).
 */

const links = [
  { to: "/tours", label: "Tours" },
  { to: "/meeting-point", label: "Meeting Points" },
  { to: "/about-us", label: "About" },
  { to: "/affiliate", label: "Affiliate" },
  { to: "/contact-us", label: "Contact" },
  { to: "/report-an-issue", label: "Report an Issue" },
];

// Our profiles on review/booking platforms.
const profiles = [
  {
    href: "https://www.getyourguide.com/en-gb/golden-tour-guide-s246575/",
    label: "GetYourGuide",
  },
  {
    href: "https://www.tripadvisor.com/Attraction_Review-g187497-d23932384-Reviews-Golden_Tour_Guide-Barcelona_Catalonia.html",
    label: "Tripadvisor",
  },
];

const linkClass =
  "text-[0.9375rem] font-medium text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-gold";
const contactClass =
  "inline-flex items-center gap-2 whitespace-nowrap text-sm text-ink-soft transition-colors duration-200 hover:text-ink";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ivory">
      <div className="page-container relative z-10 pt-10 md:pt-12">
        {/* Row 1: logo and one line about us, then the links */}
        <div className="flex flex-col items-center gap-6 text-center lg:flex-row lg:items-center lg:justify-between lg:text-left">
          <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5">
            <Link
              to="/"
              aria-label="Golden Tour Guide, home"
              className="shrink-0"
            >
              <img
                src={logo}
                alt="Golden Tour Guide"
                width={369}
                height={196}
                className="h-12 w-auto md:h-14"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
              A dedicated and award winning travel agency providing certified
              guided tours, private excursions, and group tours across Spain.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Row 2: contact details and the copyright */}
        <div className="mt-7 flex flex-col items-center gap-2.5 border-t border-line pt-5 text-center">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <li className="inline-flex items-center gap-2 text-sm text-ink-soft">
              <MapPin className="size-4 text-ink-muted" aria-hidden />
              Calle Rossello 132, 3-1, 08036 Barcelona, Spain
            </li>
            <li>
              <a
                href="mailto:hello@goldentourguide.com"
                className={contactClass}
              >
                <Mail className="size-4 text-ink-muted" aria-hidden />
                hello@goldentourguide.com
              </a>
            </li>
            <li>
              <a href="tel:+34623414709" className={`tabular ${contactClass}`}>
                <Phone className="size-4 text-ink-muted" aria-hidden />
                +34 623 414 709
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/34623414709"
                target="_blank"
                rel="noopener noreferrer"
                className={contactClass}
              >
                <WhatsAppIcon className="size-4 text-whatsapp" />
                WhatsApp
              </a>
            </li>
          </ul>
          <ul
            aria-label="Find us on"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <li className="text-sm text-ink-muted">Find us on</li>
            {profiles.map((p) => (
              <li key={p.label}>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium !text-ink ${contactClass} hover:underline decoration-gold decoration-2 underline-offset-4`}
                >
                  {p.label}
                  <ArrowUpRight
                    className="size-3.5 text-ink-muted"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs text-ink-muted">
            © {new Date().getFullYear()} Golden Tour Guide S.L, All rights
            reserved.{" "}
            <span className="tabular whitespace-nowrap">NIF: B09790684.</span>
          </p>
        </div>
      </div>

      {/* The city as an engraving: our photo, desaturated and inked into the paper (a slim strip) */}
      <div className="relative -mt-1 h-20 sm:h-24 md:h-28" aria-hidden>
        <img
          src={skyline}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[50%_55%] mix-blend-multiply [filter:grayscale(1)_contrast(1.5)_brightness(1.12)] opacity-40 [mask-image:linear-gradient(to_bottom,transparent_0%,black_70%)]"
        />
      </div>
    </footer>
  );
}
