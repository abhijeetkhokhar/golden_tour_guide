---
name: Golden Tour Guide
description: Light, calm booking site for certified guided tours in Barcelona and Madrid.
colors:
  marigold: "#f5b800"
  marigold-deep: "#e9a400"
  marigold-wash: "#fdf3d6"
  amber-text: "#8a5d00"
  ink-navy: "#0b1b3f"
  midnight: "#001030"
  navy-soft: "#1c2c55"
  ivory: "#fbf8f2"
  page-white: "#ffffff"
  sand: "#f3eee4"
  hairline: "#e7e0d2"
  ink-soft: "#4a5470"
  ink-muted: "#5e6780"
  white: "#ffffff"
  success: "#24704a"
  success-wash: "#eaf4ee"
  whatsapp: "#25d366"
  danger: "#b42318"
typography:
  display:
    fontFamily: "Outfit, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.6rem + 3.2vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Outfit, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.2rem + 1.8vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Outfit, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1
rounded:
  sm: "8px"
  md: "12px"
  card: "16px"
  panel: "24px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.marigold-deep}"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  button-dark:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "14px 24px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.card}"
    padding: "20px"
  chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.pill}"
    padding: "7px 12px"
  chip-award:
    backgroundColor: "{colors.marigold-wash}"
    textColor: "{colors.amber-text}"
    rounded: "{rounded.pill}"
  chip-success:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success}"
    rounded: "{rounded.pill}"
---

# Design System: Golden Tour Guide

## Overview

**Creative North Star: "The Sunlit Concierge"**

A calm, light booking desk on a sunny Spanish morning. The visitor came to choose a tour and press Book Now; everything on the page helps them do that faster and with more confidence. Photography of Barcelona and Madrid carries the emotion. The interface itself stays quiet: a white page, white cards with hairline borders, sand bands, navy ink, and one marigold button per screen.

Layout follows the Way Farer reference: large rounded photo panels with a white card overlapping their lower edge, generous whitespace, soft shadows. The colours come from the logo only: its marigold "G" and its navy wordmark. Motion is for feedback and orientation, never for show.

This system replaced a dark navy theme with gold gradient text, sparkles and slow-zoom heroes. Those are anti-references.

**Key Characteristics:**
- White page, white cards with hairline borders, navy text.
- One marigold primary action per screen.
- Trust signals (price, rating, free cancellation, award) sit next to the action.
- Photo first, facts second, detail third.
- Motion under 250ms for feedback; content fades up once, gently.

## Colors

Warm neutrals with a single marigold accent and navy ink, all taken from the logo.

### Primary
- **Logo Marigold** (#f5b800): primary button fill, rating stars, small brand marks, step numbers. A fill, never text on a light surface (1.7:1 on white).
- **Marigold Deep** (#e9a400): primary button hover.
- **Marigold Wash** (#fdf3d6): award chips and selected-state washes.
- **Amber Text** (#8a5d00): the only gold-family colour allowed for text on light surfaces (5.8:1 on white).

### Secondary
- **Ink Navy** (#0b1b3f): all headings and body text, the logo wordmark, the dark button, focus rings.
- **Midnight** (#001030): reserved; the logo icon's ground. Not used as a section colour.
- **Navy Soft** (#1c2c55): dark button hover.

### Neutral
- **Page White** (#ffffff): page background, header, filter bar.
- **Sunlit Ivory** (#fbf8f2): footer ground and subtle hover wash on list rows.
- **Sand** (#f3eee4): quiet section bands, image placeholders, muted panels.
- **Hairline** (#e7e0d2): card borders, dividers, input borders.
- **Ink Soft** (#4a5470): secondary text, descriptions (7.1:1).
- **Ink Muted** (#5e6780): captions, meta lines (5.3:1).
- **Paper White** (#ffffff): cards and booking card; on the white page they separate by their Hairline border and soft shadow.

### Tertiary
- **Olive Success** (#24704a on #eaf4ee): "Free cancellation" and other reassurance lines only.
- **WhatsApp Green** (#25d366): the WhatsApp logo only (`WhatsAppIcon`), never text or buttons. Inside navy buttons the logo is white.

### Named Rules
**The One Gold Button Rule.** Each screen has one marigold button: the main action (Book Now on tour pages, View tours elsewhere). Everything else is secondary (white with hairline) or a text link.

**The Gold Is Paint, Not Ink Rule.** Marigold is used as a fill or an icon. Gold-coloured words use Amber Text. Gradient text is never used.

## Typography

**Display Font:** Outfit (fallback Inter, system sans)
**Body Font:** Inter (fallback system sans)

**Character:** Outfit's geometric, friendly forms echo the rounded logo wordmark; Inter keeps prices, schedules and descriptions plain and easy to read.

### Hierarchy
- **Display** (600, clamp 2.5–4rem, 1.05): one per page, the hero headline or the tour name.
- **Headline** (600, clamp 1.75–2.5rem, 1.1): section titles.
- **Title** (600, 1.25rem, 1.25): card titles, booking card price block, sub-sections.
- **Body** (400, 1rem, 1.6): descriptions, max ~68ch.
- **Label** (500, 0.8125rem): chips, meta lines, form labels.

### Named Rules
**The No Eyebrow Rule.** No small uppercase label above headings. The heading says what the section is.

**The Tabular Numbers Rule.** Prices, ratings, review counts and durations use tabular figures (`.tabular`).

## Layout

Content sits in a 1320px container (`.page-container`) with 20px side padding on mobile, 32px from 768px and 40px from 1280px. Sections are separated by 64px on mobile and 96px on desktop; groups inside a section use 16–24px. Tour grids are 1 column on mobile, 2 at 640px, 3 or 4 at 1024px.

Hero pattern: a rounded (24px) photo panel inset from the page edge, with a white card overlapping its bottom edge by about 48px. Tour pages use a two-column layout from 1024px: content on the left, a sticky booking card on the right (top offset clears the header). Below 1024px the booking card is replaced by a sticky bottom bar with price and Book Now.

## Elevation & Depth

Depth is soft and navy-tinted, always with an offset and a blur, never a coloured halo. Cards rest at `shadow-card` and lift to `shadow-lift` on hover. The booking card and the mobile booking bar use `shadow-float`. Sections are separated by space and the Sand band, not by shadows.

### Shadow Vocabulary
- **Card rest** (`0 1px 2px rgb(11 27 63 / .05), 0 8px 24px -12px rgb(11 27 63 / .14)`): tour cards, info cards.
- **Card lift** (`0 2px 4px rgb(11 27 63 / .05), 0 18px 40px -16px rgb(11 27 63 / .22)`): hover on clickable cards.
- **Float** (`0 4px 8px rgb(11 27 63 / .06), 0 28px 60px -20px rgb(11 27 63 / .28)`): booking card, hero search card, mobile booking bar, dialogs.

### Named Rules
**The Lift Means Click Rule.** Only clickable cards lift on hover. Static information never moves.

## Shapes

Soft and friendly. Cards 16px, hero photo panels 24px, inputs 12px, buttons and chips fully rounded pills. Photos are always clipped to their container radius. Borders are 1px Hairline.

## Components

### Buttons
- **Shape:** pill (9999px), min height 46px (52px large, 44px small).
- **Primary:** Logo Marigold fill, Ink Navy text, soft marigold shadow. Hover: Marigold Deep.
- **Secondary:** white, Hairline border, navy text. Hover: navy border.
- **Dark:** Ink Navy fill, white text, for use on marigold or photo backgrounds.
- **Focus:** 2px navy outline, 3px offset. Press: 1px down.

### Chips
- **Default:** white, Hairline border, navy text, used for city and language.
- **Award:** Marigold Wash with Amber Text (Travelers' Choice, Top Selling).
- **Success:** Olive Success on its wash (Free cancellation).
- **Filter state:** selected = Ink Navy fill with white text; unselected = default chip.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** Paper White on the white page, separated by border and shadow.
- **Shadow Strategy:** Card rest; clickable cards lift on hover.
- **Border:** 1px Hairline.
- **Internal Padding:** 20px (cards), 24–28px (booking card, info panels).

### Tour Card (signature)
Photo (4:3) with city chip top-left and award chip; below it: rating, review count and duration on one line, the tour name (Title), the tagline (2 lines max), then a footer row with "from €X / person" and a "View tour" text link. Whole card is one link. Hover: card lifts and the photo scales to 1.04 over 400ms.

### Booking Card (signature)
White, Float shadow, 24px padding. Price ("From €30 per person", tabular), rating line, the existing Book Now control as a full-width primary button, then reassurance rows (Free cancellation, Mobile voucher, duration, languages) and a WhatsApp help link. On mobile it becomes a sticky bottom bar: price on the left, Book Now on the right.

### Inputs / Fields
- **Style:** white, 1px Input border (#d9d1c1), 12px radius, 48px height, navy text, Ink Muted placeholder.
- **Focus:** navy border + 3px Marigold Wash ring.
- **Error:** Danger border and message below the field.

### Home Hero (signature)
After the MotionSites "Travel Booking" pattern, made our own (`HomeHero.tsx`). A rounded 24px photo panel with the headline (white, Display), the review line above it and the one-sentence pitch below. On the right, the four tours as round photos (radio group; the chosen one has a 3px marigold ring) and, on desktop, a white card for the chosen tour (city, name, tagline, rating, duration, "From €X", View tour). Choosing a tour crossfades the panel photo (600ms, no autoplay). A white tour-finder bar sits inside the panel along its lower edge: City, Tour (native selects), Duration and price, and the one gold "View tour" button; one centred row on desktop (pill, max 864px wide), 2×2 on tablet, stacked on phones. On desktop the whole hero fits the first screen (panel height = viewport minus header, 28–46rem); headline clamp(2.25rem, …, 4rem). It links only to tour pages; booking stays on the tour page's Book Now.

### Navigation
Sticky white header (hairline + soft shadow once scrolled), no dropdowns. Logo left (navy wordmark version). Centre: plain pill-shaped links (Inter 500, Ink Soft; hover and active = Sand pill with navy text; "Tours" is also active on tour pages). Right: a dark navy "Book a tour" button (navy, not gold, so the page's own gold action stays the only one). Mobile: menu button opens a full-width list of the same links, then "Book a tour" and "WhatsApp us"; Escape, outside click and route change close it.

### Footer
After the MotionSites "Wayfinder" pattern. Everything centred on the Sunlit Ivory ground: logo, one line about the company, one row of links (Tours, Meeting Points, About, Affiliate, Contact, Report an Issue; marigold underline on hover), a row of contact details with icons, then the copyright and NIF. It ends in a wide monochrome view of Barcelona fading up from the paper, like an engraving: our own photograph, desaturated and multiplied into the ground in CSS (no drawn illustration).

## Do's and Don'ts

### Do:
- **Do** keep one marigold primary button per screen.
- **Do** put price, rating and Free cancellation next to every Book Now.
- **Do** use Amber Text (#8a5d00) for any gold-coloured words.
- **Do** keep transitions at 150–250ms with the soft ease-out, and let content fade up once (12px, 450ms).
- **Do** respect `prefers-reduced-motion` (MotionConfig reducedMotion="user" is set at the root).
- **Do** use tabular numbers for prices, ratings and durations.

### Don't:
- **Don't** use gradient text, sparkles, grain overlays, parallax or slow-zoom heroes.
- **Don't** put an uppercase eyebrow label above a heading.
- **Don't** autoplay video without a visible pause control.
- **Don't** use dark navy sections.
- **Don't** change booking links or booking behaviour as part of design work; `BookNowButton` and `src/data/tours.ts` own them.
