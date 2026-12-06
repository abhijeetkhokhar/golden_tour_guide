import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppButton } from "./WhatsAppButton";

/**
 * `mobileBookingBar`: the page renders a sticky booking bar on small screens,
 * so the footer gets room underneath it and the WhatsApp button moves up.
 */
export function SiteLayout({
  children,
  mobileBookingBar = false,
}: {
  children: ReactNode;
  mobileBookingBar?: boolean;
}) {
  return (
    <div
      className={`flex min-h-screen flex-col bg-background text-foreground ${
        mobileBookingBar ? "pb-20 lg:pb-0" : ""
      }`}
    >
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton raised={mobileBookingBar} />
    </div>
  );
}
