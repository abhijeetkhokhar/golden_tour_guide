import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * The four ways to reach us (office, email, phone, WhatsApp), shown beside the forms on
 * Contact and Report an Issue. Same content as before; one card with divided rows.
 */
export function ContactChannels() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-card">
      <a
        href="https://wa.me/34623414709"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-start gap-4 bg-success-soft p-5 transition-colors hover:bg-[#dcefe3] md:p-6"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-whatsapp text-white">
          <WhatsAppIcon className="size-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center justify-between gap-2">
            <span className="font-display text-lg font-semibold text-ink">Direct WhatsApp</span>
            <ArrowUpRight
              className="size-4 text-success transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </span>
          <span className="mt-0.5 block text-[0.9375rem] text-ink-soft">
            Fastest way to reach us for immediate support.
          </span>
        </span>
      </a>

      <ul className="divide-y divide-line">
        <li className="flex items-start gap-4 p-5 md:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-amber">
            <Mail className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold">Email Support</h3>
            <p className="mt-0.5 text-[0.9375rem] text-ink-soft">Our customer team is ready to assist.</p>
            <a href="mailto:hello@goldentourguide.com" className="link-quiet mt-1 inline-block text-[0.9375rem]">
              hello@goldentourguide.com
            </a>
          </div>
        </li>
        <li className="flex items-start gap-4 p-5 md:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-amber">
            <Phone className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold">Call Us</h3>
            <p className="mt-0.5 text-[0.9375rem] text-ink-soft">Available Mon-Fri, 9:00 - 18:00 (CET).</p>
            <a href="tel:+34623414709" className="link-quiet tabular mt-1 inline-block text-[0.9375rem]">
              +34 623 414 709
            </a>
          </div>
        </li>
        <li className="flex items-start gap-4 p-5 md:p-6">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gold-soft text-amber">
            <MapPin className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-lg font-semibold">Visit Our Office</h3>
            <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-ink-soft">
              Calle Rossello 132, 3-1,
              <br />
              08036 Barcelona, Spain
            </p>
          </div>
        </li>
      </ul>
    </div>
  );
}
