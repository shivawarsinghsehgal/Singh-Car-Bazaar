# Design Specification — Singh Car Bazar (Adapted from agrobexdeweloper.pl)

## 1. Layout & Section Architecture
- **Container & Spacing Scale**: Wide editorial container (`max-width: 1680px`), fluid side gutters (`clamp(18px, 4vw, 72px)`), fluid vertical rhythm (`--scb-sec-pad-s: clamp(36px, 3.6vw, 60px)`, `--scb-sec-pad-m: clamp(64px, 6.5vw, 108px)`, `--scb-sec-pad-l: clamp(84px, 9.5vw, 148px)`).
- **Alternating Band Cadence**: Full-bleed dark Hero (`#101318`) -> Off-White Manifesto / Heritage (`#F5F5F2`) -> Pure White Featured Collection (`#FFFFFF`) -> Off-White Expandable Vehicle Inventory (`#F5F5F2`) -> Deep Charcoal Why Choose Stack (`#101318`) -> Pure White Services (`#FFFFFF`) -> Off-White Sell Your Car (`#F5F5F2`) -> Pure White Testimonials (`#FFFFFF`) -> Deep Charcoal About Us Editorial (`#101318`) -> Off-White Studio Gallery (`#F5F5F2`) -> Pure White Contact & Map (`#FFFFFF`) -> Deep Charcoal Footer (`#101318`).
- **Editorial Section Dividers**: Full-width hairline dividers flanked by understated chapter labels inspired by Agrobex's `.ax-divider`.
- **Header & Navigation**: Sticky 3-zone bar (`82px` desktop / `72px` mobile), transparent over hero transitioning to solid crisp white with hairline border on scroll (`is-scrolled`), single-line links with sliding hairline underline hover, and responsive slide-down mobile drawer below `900px`.
- **Footer**: Deep charcoal `#101318` with signature centered top accent bar, 4-column structured brand/navigation/services/contact grid, and clean copyright strip.

## 2. Typography
- **Display / Headings**: `Manrope` (closest free Google Fonts geometric match to Agrobex's `Silka`, weights 300–700). Hero headline `clamp(2.5rem, 6vw, 5.25rem)` with `-0.035em` letter-spacing and `0.98` line-height. Section titles `clamp(1.85rem, 3.4vw, 3.1rem)` with `text-wrap: balance`.
- **Body**: `DM Sans` (weights 400–600), comfortable `15px–16px` size and `1.65` line-height.
- **Numerals**: `font-variant-numeric: tabular-nums` on all milestone figures, years, odometer readings, and pricing.

## 3. Color Palette
- **Primary Dark Ink**: `#101318` (Hero, Why Choose, About Us, Footer)
- **Secondary Royal Blue (Brand Logo)**: `#173F6B` (Strategic accents, focus highlights, top footer rule, key indicators)
- **Accent Refined Crimson (Brand Logo)**: `#C62935` (Sparingly used on high-intent highlights & SOLD indicators)
- **Dominant Light Canvas**: `#FFFFFF`
- **Secondary Warm Off-White**: `#F5F5F2` (Mirroring Agrobex's `#F4F1EB` paper warmth)
- **Primary Text**: `#20242A` | **Supporting Muted Text**: `#73777D` | **Subtle Hairline Border**: `#E4E3DD`

## 4. Imagery Style
- Studio-lit 4:3 automotive showcase photography on uncluttered warm stone floors (`rounded-[10px]`, subtle hairline framing, zero pill badge clutter).
- Full-bleed 16:9 dark architectural twilight hero with measured directional scrim for guaranteed WCAG AA+ contrast.
- Preserved original Singh Car Bazar logo without stretching, distortion, or cropping.

## 5. Animations & Interactions
- **Easing**: `cubic-bezier(0.16, 1, 0.3, 1)` across scroll reveals, card hover transitions (`1100ms` slow studio zoom `scale(1.045)`), and page-load hero stagger.
- **Scroll-Scrubbed Heritage Manifesto**: Progressive word-by-word contrast reveal driven by scroll position (mirroring Agrobex's `manifest.min.js`).
- **Subtle Hero Parallax**: Gentle `0.08 * scrollY` depth shift on desktop, disabled on mobile (`<= 900px`) and `prefers-reduced-motion`.
- **Brand Marquee**: Quiet horizontal ticker displaying the 9 represented automobile marques, paused on hover.
- **Interactive Inventory & Lightbox**: Instant client-side search, price/fuel filtering, sorting, slide-over Vehicle Detail view, validated WhatsApp-integrated Sell Your Car & Contact forms, and full-screen keyboard-accessible Gallery Lightbox.

## 6. Responsive Behavior
- **Desktop (`>= 1024px`)**: Wide editorial 12-column grids, horizontal featured showcase grid, offset dark stack cards, 2-column split forms and map.
- **Tablet (`640px – 1023px`)**: Clean 2-column grids, collapsible navigation drawer at `<= 900px`.
- **Mobile (`< 640px`)**: Single-column vertical flow, `44px+` touch targets, collapsible menu with direct Call & WhatsApp triggers, zero horizontal overflow.
