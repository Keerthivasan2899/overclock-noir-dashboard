# Design System: Overclock Noir
**Project ID:** 16754645614459226046 (LaunchPad SaaS Landing)

## Core Design Tokens

### Theming & Typography
- **Color Mode:** DARK
- **Custom Accent:** `#00E5FF`
- **Headline Font:** SPACE_GROTESK
- **Body Font:** INTER
- **Label Font:** SPACE_GROTESK
- **Roundness:** ROUND_FOUR
- **Spacing Scale:** 1

### Color Palette

| Token | Hex |
| :--- | :--- |
| `background` | `#131314` |
| `on_background` | `#e5e2e3` |
| `surface` | `#131314` |
| `surface_bright` | `#39393a` |
| `surface_dim` | `#131314` |
| `surface_container_lowest` | `#0e0e0f` |
| `surface_container_low` | `#1c1b1c` |
| `surface_container` | `#201f20` |
| `surface_container_high` | `#2a2a2b` |
| `surface_container_highest` | `#353436` |
| `surface_tint` | `#00daf3` |
| `surface_variant` | `#353436` |
| `on_surface` | `#e5e2e3` |
| `on_surface_variant` | `#bac9cc` |
| `primary` | `#c3f5ff` |
| `on_primary` | `#00363d` |
| `primary_container` | `#00e5ff` |
| `on_primary_container` | `#00626e` |
| `primary_fixed` | `#9cf0ff` |
| `primary_fixed_dim` | `#00daf3` |
| `on_primary_fixed` | `#001f24` |
| `on_primary_fixed_variant` | `#004f58` |
| `secondary` | `#c8c6c7` |
| `on_secondary` | `#303031` |
| `secondary_container` | `#49494a` |
| `on_secondary_container` | `#bab8b9` |
| `secondary_fixed` | `#e5e2e3` |
| `secondary_fixed_dim` | `#c8c6c7` |
| `on_secondary_fixed` | `#1b1b1c` |
| `on_secondary_fixed_variant` | `#474647` |
| `tertiary` | `#baffa2` |
| `on_tertiary` | `#053900` |
| `tertiary_container` | `#2cf100` |
| `on_tertiary_container` | `#0e6800` |
| `tertiary_fixed` | `#79ff5b` |
| `tertiary_fixed_dim` | `#2ae500` |
| `on_tertiary_fixed` | `#022100` |
| `on_tertiary_fixed_variant` | `#095300` |
| `error` | `#ffb4ab` |
| `on_error` | `#690005` |
| `error_container` | `#93000a` |
| `on_error_container` | `#ffdad6` |
| `outline` | `#849396` |
| `outline_variant` | `#3b494c` |
| `inverse_surface` | `#e5e2e3` |
| `inverse_on_surface` | `#313031` |
| `inverse_primary` | `#006875` |

---

# Design System Strategy: Technical Authority & High-Contrast Precision

## 1. Overview & Creative North Star: "The Terminal Elite"
This design system is engineered to move beyond the generic "SaaS Dashboard" aesthetic. Our Creative North Star is **The Terminal Elite**. It treats the UI not as a collection of web components, but as a high-performance digital cockpit—a precision instrument for developers who demand speed, clarity, and technical sophistication.

We break the "template" look by utilizing intentional asymmetry in layout and high-contrast tonal shifts. This system rejects the safety of standard grays, opting instead for a "Deep Charcoal Void" punctuated by "Surgical Neon" highlights. Every element must feel like it was machined for a specific purpose, prioritizing editorial-grade typography over decorative clutter.

## 2. Colors: The Void and the Laser
The color palette is built on a foundation of deep, near-black charcoals, designed to minimize eye strain while allowing neon accents to "pop" with near-luminous intensity.

*   **The "No-Line" Rule:** To achieve an editorial feel, designers are strictly prohibited from using 1px solid borders for sectioning. Structural boundaries must be defined solely through background shifts. For example, a side navigation built on `surface-container-low` (#1c1b1c) should sit directly against the main `background` (#131314) without a stroke.
*   **Surface Hierarchy:** Depth is created through nesting tiers. Use `surface-container-lowest` (#0e0e0f) for the primary code-editing "well" to create maximum focus, and `surface-container-highest` (#353436) for active floating elements like command palettes.
*   **The "Glass & Gradient" Rule:** Primary actions should feel energized. Instead of flat fills, use subtle linear gradients transitioning from `primary` (#c3f5ff) to `primary_container` (#00e5ff) to provide a "pulsing" electronic feel.
*   **Neon Logic:** Use `tertiary` (Toxic Green: #baffa2) exclusively for "Success" states and "System Ready" indicators. Use `primary` (Electric Blue: #c3f5ff) for user interactions and navigation focus.

## 3. Typography: Editorial Engineering
The typography pairing balances the brutalism of technical documentation with the elegance of modern editorial design.

*   **The Display Scale:** Use `display-lg` (3.5rem) and `display-md` (2.75rem) with **Space Grotesk**. These should be used for high-level metrics or hero headings. The wide, geometric nature of Space Grotesk provides a "tech-forward" personality.
*   **The Interface Stack:** **Inter** is reserved for body copy and titles. Its neutral, clean profile ensures that even dense data logs remain legible.
*   **Micro-Accents:** Use `label-sm` (0.6875rem) for metadata. In developer contexts, these should often be set in all-caps with increased letter spacing (0.05em) to mimic the precision of a printed circuit board.

## 4. Elevation & Depth: Atmospheric Layering
Traditional drop shadows are too "soft" for this system. We convey hierarchy through **Tonal Layering** and **Atmospheric Blurs**.

*   **The Layering Principle:** Place a `surface-container-high` (#2a2a2b) card over a `surface-container` (#201f20) section. The delta in hex value provides a sophisticated, natural lift that replaces the need for dated 2010-era shadows.
*   **Ambient Glows:** When an element must float (e.g., a modal), do not use a black shadow. Use a shadow tinted with `surface_tint` (#00daf3) at 4%–8% opacity with a large blur (24px+). This creates a "glow" effect as if the neon screen is illuminating the surfaces behind it.
*   **The "Ghost Border" Fallback:** If a container requires a border for accessibility (e.g., in a high-density data grid), use a **Ghost Border**. Apply `outline-variant` (#3b494c) at a reduced 20% opacity. It should be felt, not seen.
*   **Glassmorphism:** For overlays like "Command-K" menus, use `surface_bright` (#39393a) with a 12px backdrop-blur. This keeps the developer's context visible while focusing their attention.

## 5. Components: Precision Machining

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`), `on_primary` (#00363d) text. High contrast, sharp `DEFAULT` (0.25rem) corners.
*   **Tertiary (Toxic):** Use for "Launch" or "Deploy" actions. `tertiary_container` (#2cf100) background with `on_tertiary` (#053900) text.

### Inputs & Code Fields
*   **Structure:** Use `surface_container_lowest` (#0e0e0f) for the input area.
*   **Active State:** No outer glow. Instead, use a 2px left-side "accent bar" in `primary` (#c3f5ff) to indicate focus. This mimics a terminal cursor.

### Chips & Badges
*   **Status Chips:** Small, non-rounded. Use `tertiary_fixed_dim` (#2ae500) for "Live" and `error` (#ffb4ab) for "Down." Text should always be `label-sm`.

### Cards & Data Lists
*   **The Divider Prohibition:** Forbid the use of line dividers. Use `surface_container_low` (#1c1b1c) for even rows and `surface_container` (#201f20) for odd rows, or simply use 24px of vertical white space to separate logic blocks.

### Tooltips
*   High-contrast only. `inverse_surface` (#e5e2e3) background with `inverse_on_surface` (#313031) text. This ensures tooltips "cut through" the dark background instantly.

## 6. Do's and Don'ts

*   **DO** use `tertiary` (Toxic Green) sparingly. It is a "reward" color for successful deployment or system health.
*   **DO** lean into "Breathing Room." High-contrast dark themes can feel claustrophobic; use generous padding (32px+) between major functional blocks.
*   **DON'T** use 100% white (#FFFFFF) for text. Always use `on_surface` (#e5e2e3) to reduce screen glare in dark environments.
*   **DON'T** use rounded corners larger than `xl` (0.75rem). The system should feel "sharp" and "industrial," not "bubbly" or "consumer-soft."
*   **DON'T** use standard blue for links. Use `primary_fixed_dim` (#00daf3) with a subtle `primary` underline to signify technical interactivity.
