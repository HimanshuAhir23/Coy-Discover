---
name: Warm Tactile Discovery
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e4e2e1'
  on-surface: '#1b1c1c'
  on-surface-variant: '#594141'
  inverse-surface: '#303030'
  inverse-on-surface: '#f3f0ef'
  outline: '#8c7070'
  outline-variant: '#e0bfbf'
  surface-tint: '#b1293c'
  primary: '#ae263a'
  on-primary: '#ffffff'
  primary-container: '#d04050'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb3b5'
  secondary: '#625e59'
  on-secondary: '#ffffff'
  secondary-container: '#e5dfd9'
  on-secondary-container: '#66625d'
  tertiary: '#006947'
  on-tertiary: '#ffffff'
  tertiary-container: '#00855b'
  on-tertiary-container: '#f5fff6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdada'
  primary-fixed-dim: '#ffb3b5'
  on-primary-fixed: '#40000b'
  on-primary-fixed-variant: '#8f0b27'
  secondary-fixed: '#e8e1dc'
  secondary-fixed-dim: '#cbc5c0'
  on-secondary-fixed: '#1e1b18'
  on-secondary-fixed-variant: '#4a4642'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#fcf9f8'
  on-background: '#1b1c1c'
  surface-variant: '#e4e2e1'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 17px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.03em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-md: 1.5rem
  gutter-lg: 2rem
  margin: 1rem
  margin-md: 2rem
  margin-lg: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.25rem
---

## Brand & Style

This design system expresses intentionality, intimacy, and discernment. Rooted in the principles of a modern, tactile dating platform, it balances the warmth of human connection with clean, editorial restraint. The visual language eschews chaotic gamification in favor of deliberate pacing, high-trust privacy cues, and tactile responsiveness.

### Emotional Demeanor
- **Warm & Disarming:** Soft porcelain backdrops, rounded containers, and gentle cream accents create an inviting, low-pressure ambiance.
- **Editorial & Curated:** Generous negative space, confident hierarchy, and refined typography position profiles like editorial features rather than trading cards.
- **Trustworthy & High-Fidelity:** Razor-thin borders, subtle ambient shadows, and crisp verified accents provide reassurance for safety and authenticity.

### Design Movement
**Tactile Warm Modernism** with subtle glassmorphic elements. The interface uses soft layered cards, organic pill silhouettes, and floating action affordances calibrated for one-handed thumb interaction.

## Colors

The palette establishes an emotional connection through radiant warm hues grounded by crisp, high-legibility neutrals.

### Palette Architecture
- **Primary (`#F45B69`):** Deep coral. Used deliberately for focal engagement points: the primary 'Like' action, active match glows, primary call-to-actions, and energetic messaging badges.
- **Secondary (`#FFF8F2`):** Warm cream. Provides soft grounding for input panels, elevated profile highlights, prompt containers, and secondary interactive states.
- **Tertiary (`#10B981`):** Trust emerald. Reserved exclusively for safety, verified badges, active online indicators, and confirmed profile attributes.
- **Match Accent (`#FFE4E6`):** Soft rose tint. Serves as interactive state backgrounds, pill tag active states, and match notification surfaces.
- **Neutral Core:**
  - **Background (`#FAF8F6`):** Soft porcelain off-white, reducing eye fatigue compared to pure white.
  - **Surface (`#FFFFFF`):** Pure white used exclusively on actionable profile cards, floating modals, and interactive sheets.
  - **Text Primary (`#252525`):** Deep charcoal for maximum contrast and high-editorial impact without the harshness of pure `#000000`.
  - **Text Secondary (`#858585`):** Muted warm grey for biographical metadata, timestamps, and secondary captions.
  - **Border Subtle (`#F0EDE8`):** Warm hairline separator reinforcing structural clarity on layered white surfaces.

## Typography

Typography balances warmth and modern utility. **Plus Jakarta Sans** leads all display, title, prompt, and narrative copy, lending a friendly, open, and premium feel. **Inter** acts as the high-legibility workhorse for utility badges, metadata, form controls, and micro-labels.

### Typographic Rules
- **Profile Names & Large Titles:** Set with `headline-xl` (desktop) and `headline-xl-mobile` (mobile) using tight tracking (`-0.02em`) to ground photography.
- **Editorial Prompts & Answers:** Set prompt questions in `headline-sm` with `fontWeight: 600` in deep charcoal, followed by answers rendered in `body-lg` to emulate an authentic personal interview.
- **Metadata and Status:** Tag pills and trust indicators utilize `label-md` and `label-sm` with slightly expanded tracking to maintain legibility over photography or vibrant pill fills.

## Layout & Spacing

The layout adapts between a focused mobile discovery experience and an editorial split-screen desktop arrangement.

### Grid & Form Factors
- **Mobile (< 768px):** Single-column presentation maximized for viewport engagement. Full card deck occupies the viewport height minus navigation bars. Canvas edge margins are fixed at `1rem` (`16px`) with the primary card snapping within safe zones.
- **Tablet (768px - 1024px):** Single centered card feed (max-width `540px`) flanked by persistent sub-panels for incoming likes and conversational threads. Margins expand to `2rem`.
- **Desktop (> 1024px):** Two-to-three pane layout. A slim `72px` or expanded `280px` fixed navigation sidebar on the far left, a focused central profile discovery card container (fixed `480px` width for consistent portrait aspect ratios), and an optional collapsible `360px` communications panel on the right.

### Spacing Philosophy
Spacing relies on an 8px grid foundation. Internal card components maintain breathable separation: profile bio answers use `space-lg` (`24px`) vertical clearance, whilst interactive tags, interest pills, and safety badges cluster with `space-sm` (`8px`) gaps.

## Elevation & Depth

Visual hierarchy uses warm ambient diffusion rather than harsh technical drops. Shadows are warm-tinted to complement the porcelain canvas.

### Depth System
- **Layer 0 (Canvas):** Flat porcelain `#FAF8F6`.
- **Layer 1 (Subtle Containers):** Warm cream (`#FFF8F2`) inset containers for bio sections and prompts, framed by a `1px` stroke of `#F0EDE8`. No shadow.
- **Layer 2 (Discovery Cards):** Pure white `#FFFFFF` profile panels with a composite shadow: `0 8px 30px rgba(184, 150, 137, 0.08), 0 2px 8px rgba(37, 37, 37, 0.04)` combined with a hairline outline (`1px solid #F0EDE8`).
- **Layer 3 (Floating Actions & Modals):** High-touch interaction elements (e.g., thumb action buttons, action sheets) hover with `0 12px 36px rgba(37, 37, 37, 0.12)`.
- **Primary Glow Elevation (Like Heart Action):** The active coral button features an ambient chromatic aura: `0 8px 24px rgba(244, 91, 105, 0.35)`.
- **Glassmorphic Overlays:** Media badges and image counter indicators overlaid on profile photos use background blur (`backdrop-filter: blur(12px)`) with `rgba(255, 255, 255, 0.75)` fill and a semi-translucent `rgba(255, 255, 255, 0.4)` border.

## Shapes

The interface embraces pill and soft continuous curves. High radii communicate friendliness, safety, and modern social polish.

### Shape Tokens
- **Pill (Max Curvature):** Applied to floating buttons, interest chips, badge containers, text entry fields, and bottom bar navigation pills.
- **Main Cards (Large Surfaces):** Discovery profile cards feature distinct rounded corners scaled between `24px` on mobile and `32px` on desktop layouts.
- **Prompt Blocks:** Nested editorial questions and chat bubbles use `16px` to `20px` radii to fit naturally within the parent card container.

## Components

### Profile Discovery Cards
- **Geometry:** `28px` border-radius (`32px` on desktop), background `#FFFFFF`, surrounded by a `1px` `#F0EDE8` border.
- **Layout:** Edge-to-edge photography with top glassmorphic pagination pills (`4px` height, translucent white). An integrated bottom gradient scrim (`rgba(37, 37, 37, 0.7)` to `transparent`) guarantees text legibility for name, age, and location overlays.
- **Content Panels:** Staggered vertical flow within the card alternating between rich media, curated Q&A prompts (`#FFF8F2` background with `#252525` text), and interest pill clusters.

### Floating Action Buttons (FAB Deck)
- **Positioning:** Centered horizontally, anchored `24px` above the bottom edge or navigation bar.
- **Pass (Reject) Button:** Sized `56px × 56px`, pill-shaped, `#FFFFFF` background, `1px solid #F0EDE8` border, deep muted slate icon (`#858585`). On tap, transitions softly to `#F5F5F5`.
- **Like (Heart) Button:** Sized `68px × 68px`, pill-shaped, radiant `#F45B69` fill with pure white icon. Emits a matching warm glow shadow `0 8px 24px rgba(244, 91, 105, 0.35)`. Scale transforms slightly (`scale(0.92)`) upon active compression.
- **Super / Compliment Action:** Sized `48px × 48px`, warm cream fill (`#FFF8F2`), subtle coral icon stroke.

### Chips & Interest Tags
- **Base Style:** Pill-shaped, height `36px`, horizontal padding `16px`.
- **Default State:** Background `#FFF8F2`, text `#252525`, typography `label-md`.
- **Active / Match Highlights:** Background `#FFE4E6`, text `#F45B69`, subtle outline `1px solid rgba(244, 91, 105, 0.2)`.

### Glassmorphism Badges & Verification
- **Verified Badge:** Pill-shaped, padding `4px 10px`, emerald tint background (`rgba(16, 185, 129, 0.1)`), emerald text and check icon (`#10B981`), `backdrop-filter: blur(8px)`.
- **Photo Counter / Location Chip:** Translucent white surface (`rgba(255, 255, 255, 0.8)`), dark charcoal text, `1px` frosted border.

### Input Fields & Prompt Responses
- **Style:** Height `52px`, rounded pill or `16px` curvature, background `#FFFFFF`, subtle outline `#F0EDE8`.
- **Focus State:** Stroke transitions to `#F45B69` with a subtle outer ring (`0 0 0 3px rgba(244, 91, 105, 0.15)`). Placeholder copy in muted warm grey `#858585`.

### Navigation
- **Mobile Bottom Navigation Bar:** Height `68px`, background `rgba(250, 248, 246, 0.9)` with backdrop blur `16px`. Active indicators utilize `#F45B69` accents with smooth dot-markers beneath icons.
- **Desktop Sidebar:** Fixed `280px` wide, full viewport height, background `#FAF8F6`, right border `1px solid #F0EDE8`. Features profile avatar, match feed queues with unread coral badges, and discovery controls.