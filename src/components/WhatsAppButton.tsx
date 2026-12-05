import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * Floating help button. `raised` lifts it above a page's sticky mobile booking bar.
 * White (not gold) so the page's one gold action stays the booking button.
 */
export function WhatsAppButton({ raised = false }: { raised?: boolean }) {
  return (
    <a
      href="https://wa.me/34623414709"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`fixed right-4 z-40 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-3 text-sm font-semibold text-ink shadow-lift transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-float md:right-6 ${
        raised ? "bottom-24 lg:hidden" : "bottom-4 md:bottom-6"
      }`}
    >
      <WhatsAppIcon className="size-5 text-whatsapp" />
      <span className="hidden sm:inline">Need help?</span>
    </a>
  );
}
