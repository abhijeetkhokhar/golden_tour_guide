import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/main_logo.png";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-navy-deep/60">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt=""
              width={48}
              height={48}
              className="h-12 w-auto"
            />
            <span className="font-display text-xl text-gold">
              Golden Tour Guide
            </span>
          </Link>
          <p className="mt-4 max-w-md text-base text-muted-foreground">
            A dedicated and award winning travel agency providing certified
            guided tours, private excursions, and group tours across Spain.
          </p>
        </div>

        <div>
          <p className="text-base font-semibold tracking-widest text-gold uppercase">
            Company
          </p>
          <ul className="mt-4 space-y-2 text-base">
            <li>
              <Link to="/about-us" className="hover:text-gold transition">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact-us" className="hover:text-gold transition">
                Contact us
              </Link>
            </li>
            <li>
              <Link to="/affiliate" className="hover:text-gold transition">
                Join Affiliate
              </Link>
            </li>
            <li>
              <Link to="/tours" className="hover:text-gold transition">
                All Tours
              </Link>
            </li>
            <li>
              <Link to="/meeting-point" className="hover:text-gold transition">
                Meeting Points
              </Link>
            </li>
            <li>
              <Link to="/report-an-issue" className="hover:text-gold transition">
                Report an Issue
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-base font-semibold tracking-widest text-gold uppercase">
            Get in touch
          </p>
          <ul className="mt-4 space-y-3 text-base text-muted-foreground">
            <li className="flex gap-2">
              <MapPin className="size-4 mt-0.5 text-gold shrink-0" />
              <span>Calle Rossello 132, 3-1, 08036 Barcelona, Spain</span>
            </li>
            <li className="flex gap-2">
              <Mail className="size-4 mt-0.5 text-gold shrink-0" />
              <a
                href="mailto:hello@goldentourguide.com"
                className="hover:text-gold"
              >
                hello@goldentourguide.com
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="size-4 mt-0.5 text-gold shrink-0" />
              <a href="tel:+34623414709" className="hover:text-gold">
                +34 623 414 709
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Golden Tour Guide S.L, All rights reserved.
        NIF: B09790684.
      </div>
    </footer>
  );
}
