---
name: Academic Precision
colors:
  surface: '#051424'
  surface-dim: '#051424'
  surface-bright: '#2c3a4c'
  surface-container-lowest: '#010f1f'
  surface-container-low: '#0d1c2d'
  surface-container: '#122131'
  surface-container-high: '#1c2b3c'
  surface-container-highest: '#273647'
  on-surface: '#d4e4fa'
  on-surface-variant: '#c6c6cd'
  inverse-surface: '#d4e4fa'
  inverse-on-surface: '#233143'
  outline: '#909097'
  outline-variant: '#45464d'
  surface-tint: '#bec6e0'
  primary: '#bec6e0'
  on-primary: '#283044'
  primary-container: '#0f172a'
  on-primary-container: '#798098'
  inverse-primary: '#565e74'
  secondary: '#44e2cd'
  on-secondary: '#003731'
  secondary-container: '#03c6b2'
  on-secondary-container: '#004d44'
  tertiary: '#ffb95f'
  on-tertiary: '#472a00'
  tertiary-container: '#251400'
  on-tertiary-container: '#b47300'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#62fae3'
  secondary-fixed-dim: '#3cddc7'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005047'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#051424'
  on-background: '#d4e4fa'
  surface-variant: '#273647'
  surface-deep: '#020617'
  surface-elevated: '#1E293B'
  border-subtle: '#334155'
  status-success: '#10B981'
  status-warning: '#F59E0B'
  status-error: '#EF4444'
  nih-blue: '#2563EB'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  mono-data:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  container-max-width: 1280px
  gutter: 24px
  margin-mobile: 16px
  sidebar-width: 280px
---

## Brand & Style

The brand personality is **authoritative, analytical, and elite**. It functions as a digital Chief of Staff for high-stakes academic research, balancing the cold efficiency of AI with the prestigious weight of traditional academia. The target audience—Principal Investigators, Postdoctoral Fellows, and Institutional Grant Officers—requires a tool that feels as rigorous as the peer-review process itself.

The chosen style is **Modern Corporate with a Data-Driven overlay**. It leverages a deep, dark environment to reduce eye strain during long writing sessions, using subtle depth and high-fidelity typography to establish trust. The aesthetic avoids "tech-bro" flashiness in favor of a sophisticated, library-like quietude, where every pixel suggests accuracy and scientific integrity.

**Design Principles:**
- **Calculated Density:** Information is presented with professional compacting, favoring structured data over excessive whitespace.
- **Instrumental Precision:** UI elements should look like high-end scientific instruments—refined, sharp, and purposeful.
- **Cognitive Calm:** Use a dark, low-stimulation palette to foster "deep work" and long-form concentration.

## Colors

The color strategy is rooted in a **Deep Midnight Blue** base, providing a "Vantablack-adjacent" depth that feels more premium and less harsh than pure black. 

- **Primary:** Deep Midnight Blue (#0F172A) serves as the core canvas, representing the depth of research.
- **Secondary (Scientific Teal):** Used for primary actions and "active AI" states. It provides a sterile, laboratory-clean contrast to the dark background.
- **Tertiary (Academic Gold):** Reserved for high-value highlights, such as "Approved" status, citations, or budget totals.
- **Neutral:** A range of blue-tinged grays ensure text remains legible without the vibration of pure white on black.
- **Semantic Colors:** Critical for the Compliance Agent; red for rule violations, amber for warnings, and teal for compliant sections.

## Typography

The typographic system prioritizes **legibility and hierarchy** for complex technical documents.

- **Headlines (Hanken Grotesk):** A modern, sharp sans-serif that feels contemporary yet stable. It is used for page titles and major agent section headers.
- **Body (Inter):** The workhorse for the actual grant narrative. Its high x-height and neutral character make it ideal for long-form reading and editing.
- **Technical Labels (JetBrains Mono):** Used for metadata, compliance codes, and budget figures. The monospaced nature emphasizes the "data-driven" aspect of the platform and ensures columns of numbers align perfectly in budget tables.

**Accessibility Note:** On mobile, `display-lg` scales down to 32px to ensure titles do not break across too many lines.

## Layout & Spacing

This design system utilizes a **Fixed-Fluid Hybrid Grid**. The main content area (the grant editor) is constrained to a 1280px maximum width to maintain optimal line lengths for reading (60-80 characters), while sidebar panels for AI agents and compliance checklists flank the content.

- **The 4px Base Unit:** All spacing, padding, and margins are multiples of 4px to maintain a strict mathematical rhythm.
- **The "Side-by-Side" Workflow:** The layout is optimized for multitasking. The Narrative Agent's output should be visible alongside the Literature Agent's summaries.
- **Breakpoints:**
  - **Desktop (1280px+):** 3-column layout (Navigation | Editor | Agent Sidebar).
  - **Tablet (768px - 1279px):** 2-column layout; Agent Sidebar becomes a collapsible drawer.
  - **Mobile (<767px):** Single-column stacked layout; focused primarily on status tracking rather than heavy editing.

## Elevation & Depth

In a dark professional environment, depth is achieved through **Tonal Layering** rather than heavy shadows.

- **Base Layer (Surface-Deep):** The background of the application.
- **Content Layer (Primary-Color):** The main working cards and editor surfaces, slightly lighter than the base.
- **Interactive Layer (Surface-Elevated):** Hover states and active modals. These use a subtle 1px border (#334155) to define edges against the dark background.
- **Agent Intelligence Glow:** Active AI agents are indicated by a very soft, low-opacity teal glow (15% opacity, 20px blur) to suggest "thought" and activity behind the surface without appearing "game-like."
- **Shadows:** When used for modals, shadows are large, extremely diffused, and tinted with the primary blue (#020617) to prevent a "dirty" look.

## Shapes

The shape language is **Soft (0.25rem)**. This keeps the interface feeling "engineered" and professional. 

- **Cards and Containers:** Use the standard `rounded` (0.25rem) to maintain a crisp, grid-like feel.
- **Input Fields:** Follow the same 0.25rem radius to feel like a continuous part of the grid.
- **Buttons:** While the rest of the UI is slightly rounded, primary action buttons use a slightly larger radius (0.5rem) to differentiate interactive elements from static containers.
- **Status Pills:** Fully rounded (pill-shaped) to distinguish them as metadata tags rather than structural elements.

## Components

### Buttons
- **Primary:** Solid Scientific Teal with dark text. No gradient. High contrast.
- **Secondary:** Ghost style with a 1px border of #334155 and Teal text.
- **Tertiary:** Purely text-based with an underline on hover, used for "cancel" or "dismiss."

### Input Fields
- Darker than the container surface with a subtle 1px border.
- **Focus State:** Border changes to Scientific Teal with a 2px outer glow of the same color at 20% opacity.
- Labels are always `label-caps` and positioned above the field.

### AI Agent Cards
- These are the core of the experience. They feature a left-accent border colored by agent status (Processing: Teal, Warning: Gold, Error: Red).
- Content inside uses `mono-data` for progress logs.

### Compliance Checklist
- Uses high-contrast icons (Checkmark in Teal, X in Red).
- Each item is expandable to show "How to Fix" instructions in `body-sm`.

### Budget Tables
- Zebra-striping using `surface-elevated` on even rows.
- All currency values use `mono-data` and are right-aligned to ensure decimal points line up.

### Rich Text Editor
- Clean, distraction-free interface. The toolbar only appears on text selection or hover to maximize focus on the grant narrative.