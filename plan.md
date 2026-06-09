## Golden Tour Guide — build plan

A multi-page, statically-rendered marketing site modeled on goldentourguide.com, with a bold & immersive aesthetic built around the gold (#F5A623-ish) + deep blue (#1E3A8A-ish) brand palette from the uploaded logo. Tech: React + TypeScript + Tailwind (already wired through TanStack Start in this template).

### Pages (TanStack routes, each with its own SEO `head()`)

1. `/` — Home: cinematic hero, value props, featured tours, stats, testimonials, CTA.
2. `/tours` — All tours grid with filters by city (Barcelona / Madrid).
3. `/tours/park-guell` — Tour detail (overview, what's included, duration, languages, gallery, Book Now → Rezdy).
4. `/tours/sagrada-familia` — Tour detail.
5. `/tours/royal-palace-madrid` — Tour detail.
6. `/tours/barcelona-walking-tour` — Tour detail.
7. `/about` — Company story, awards, team values.
8. `/contact` — Location, email, phone, WhatsApp, meeting point map embed (static iframe), simple non-functional contact form.
9. `/affiliate` — Affiliate program pitch + Apply CTA.

All "Book Now" buttons link out to the existing Rezdy URLs from the reference site (new tab).

### Design direction — Bold & immersive

- Dark navy base (`#0B1437`-ish) with gold accents and white text; full-bleed hero photography/video poster with subtle Ken Burns zoom and parallax.
- Sticky translucent navbar that solidifies on scroll; logo + nav links + gold "Book Now" pill.
- Typography: display serif for headlines (e.g. Fraunces or Playfair) paired with Inter for body — confident, travel-magazine feel but on a dark canvas.
- Section transitions: scroll-triggered fade/slide-in (Framer Motion), staggered card reveals, marquee of award badges, animated counters for stats, hover lift + image zoom on tour cards.
- Decorative gold star/sparkle motifs pulled from the logo; subtle grain texture overlay on hero.

### Components

- `Navbar` (sticky, mobile drawer), `Footer` (company / get-in-touch / socials), `Hero`, `ValuePropsRow` (Free Cancellation / Certified Guide / Mobile Voucher / 24-7 Help), `TourCard`, `TourGrid`, `StatsCounter`, `TestimonialCarousel`, `CTASection`, `WhatsAppFloatingButton`, `SectionHeading`, `MotionFadeIn` wrapper.
- shadcn/ui for button, card, accordion (FAQ on tour pages), dialog (image lightbox), sheet (mobile nav), sonner (toasts).

### Content & data

- Tours live in `src/data/tours.ts` as a typed array (id, slug, city, title, price, duration, rating, reviews, languages, includes[], heroImage, gallery[], rezdyUrl). Each detail page reads from this.
- Testimonials in `src/data/testimonials.ts`.
- Copy adapted from the reference site (no verbatim large blocks).

### Animations & performance

- Framer Motion for entrance/scroll animations; CSS keyframes for ambient effects (sparkle, slow zoom).
- `loading="lazy"` on non-hero imagery, responsive `srcset`, preconnect to image CDN.
- Code-split per route (automatic via TanStack file routes), `defaultPreload: "intent"` already set.

### SEO

- Per-route `head()` with unique `title`, `description`, `og:title`, `og:description`. Tour detail pages set `og:image` to their hero image. JSON-LD `TouristAttraction` / `Product` (with price + aggregateRating) on tour detail pages, `Organization` on root.
- Generated `/sitemap.xml` server route listing all static routes.

### Assets

- Generate hero + tour imagery via the image generator (Barcelona / Madrid landmarks) and store as Lovable Assets to keep the repo light.
- Logo: upload provided `main_logo_golden.png` to Lovable Assets and use a white/inverted variant on dark navbar (CSS filter or generated variant).

### Out of scope (v1)

- Real booking flow, payments, CMS, multilanguage, blog, working contact form (static only as confirmed).

### Technical notes

- Tailwind tokens added to `src/styles.css`: `--brand-gold`, `--brand-gold-foreground`, `--brand-navy`, `--brand-navy-deep`, gradient and shadow tokens; map into `@theme inline` so utilities like `bg-brand-gold` work. Dark theme is the default visual mode for the site.
- Add deps: `framer-motion`, `lucide-react` (likely already present), `embla-carousel-react` (for testimonials).
- Create route files under `src/routes/` (flat dot convention, e.g. `tours.park-guell.tsx`). Replace placeholder `index.tsx`.
- No backend, no Lovable Cloud, no secrets.
