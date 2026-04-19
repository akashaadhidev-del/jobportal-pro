# Design Brief

## Direction

Job Portal Professional — Refined dark productivity interface combining LinkedIn's structure with glassmorphism effects and bold accent colors for premium positioning.

## Tone

Premium dark SaaS with high-contrast interactive elements, reflecting trust and professionalism while maintaining visual delight through glassmorphism and smooth animations.

## Differentiation

Frosted-glass card effects with sophisticated blur, vivid indigo accent hierarchy, and smooth entrance/hover animations create a distinctly elevated job search experience.

## Color Palette

| Token         | OKLCH            | Role                         |
|---------------|------------------|------------------------------|
| background    | 0.145 0.014 260  | Dark navy primary surface    |
| foreground    | 0.95 0.01 260    | Text on background           |
| card          | 0.18 0.014 260   | Glassmorphic card base       |
| primary       | 0.65 0.25 300    | Vivid indigo accent (CTA)    |
| accent        | 0.65 0.25 300    | Interactive highlights       |
| secondary     | 0.22 0.02 260    | Subtle backgrounds           |
| success       | 0.6 0.18 150     | Emerald status indicators    |
| destructive   | 0.55 0.2 25      | Red alerts and warnings      |
| border        | 0.28 0.02 260    | Subtle dividers              |
| muted         | 0.22 0.02 260    | Disabled/tertiary states     |

## Typography

- Display: Space Grotesk — bold, geometric, tech-forward headings and brand identity
- Body: DM Sans — clean, legible labels and body text with strong letter forms
- Mono: Geist Mono — code snippets and technical references
- Scale: Hero `text-6xl font-bold tracking-tight`, Section `text-3xl font-bold`, Label `text-sm font-semibold uppercase tracking-widest`, Body `text-base`

## Elevation & Depth

Layered glassmorphism with frosted-glass cards (backdrop-filter blur 12px), subtle shadows on card layers, elevated shadow on interactive hover states. Primary cards float above background with 0.7 opacity + 0.2 border for depth.

## Structural Zones

| Zone    | Background                | Border                    | Notes                                       |
|---------|---------------------------|---------------------------|---------------------------------------------|
| Header  | card / 0.95 opacity glass | border / 0.15 opacity     | Navigation bar with logo, search, user menu |
| Content | background solid          | —                         | Alternating card / muted-bg sections        |
| Cards   | card / 0.7 opacity glass  | border / 0.2 opacity      | Job listings, company profiles              |
| Footer  | muted / 0.4 opacity       | border / 0.15 opacity     | Secondary info, links                       |

## Spacing & Rhythm

Base unit 0.25rem (4px). Section gaps 3rem (md: 4rem). Card internal padding 1.5rem. Micro-spacing 0.5rem–1rem. Dense job grid (gap-4) vs. spacious hero (gap-8) creates visual hierarchy and breathing room.

## Component Patterns

- Buttons: Primary indigo (`bg-primary text-primary-foreground`), hover lifts with shadow-elevated, secondary ghost variant
- Cards: Glassmorphic (`glass` utility), rounded-lg border, hover state transforms translateY(-2px), company logo + metadata layout
- Badges: Emerald for "Active", red for "Closed", slate for "Draft", `text-xs font-semibold px-2.5 py-1 rounded-full`
- Inputs: border-border with focus:ring-2, dark-friendly placeholder opacity-50

## Motion

- Entrance: Fade-in + slide-up stagger for job cards (0.3s ease-out), fade-in for modals
- Hover: Card lifts -2px with shadow-elevated, button scales 1.02, text slightly brighter
- Decorative: Subtle pulse on status indicators, float animation on hero graphics

## Constraints

- No bright primary accent directly on background (contrast must be 0.7+ between card and foreground)
- Glassmorphism only on cards; header/footer use solid overlays to prevent readability issues
- Motion timing max 0.3s for interactions; decorative animations 2–3s (lower visual noise)
- Accessibility: AA+ contrast on all text, semantic color use (green = success, red = destructive)

## Signature Detail

Glassmorphic frosted-glass cards with precise blur (12px backdrop-filter) and layered opacity, paired with vivid indigo CTAs and smooth hover animations that lift cards 2px — creates premium, tactile depth rarely seen in job portals.
