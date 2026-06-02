import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/34623414709"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-gold text-gold-foreground px-5 py-3 font-semibold shadow-gold hover:scale-105 active:scale-95 transition-transform"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">Need help?</span>
    </a>
  );
}
