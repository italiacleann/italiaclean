# Fresh Plus Cleaning - Design Aesthetic & Theme Guide

This document outlines the core design language, theme, and styling principles extracted from the `Landing.tsx` and `index.css` pages of the Fresh Plus Cleaning website. It serves as the **single source of truth** for all future UI development, ensuring consistency across all pages and components.

---

## 🎨 1. Core Visual Concept
**Brand Persona:** Professional, Detailed, Vibrant, Trustworthy, and Fresh.
**Design Style:** Modern, clean, slightly organic (wavy lines, floating blobs), with premium touches like glassmorphism and subtle drop shadows.

---

## 🎨 2. Color Palette

The color system is organized into bold trusting blues, fresh energetic greens, warm engaging accents, and soft airy backgrounds.

### Primary Colors
- **Fresh Green (Brand Accent)**: `#8ec63f` 
  - *Hover/Darker*: `#78b02e`
  - *Text/Badge Accent*: `#6fa830`
- **Deep Navy (Authority & Trust)**: `#0f2d4a` (Used for Headings & Hero Sections)
- **Mid Navy (Action & Icons)**: `#1a5c8a` to `#2a7ab5` (Used for Gradients and Secondary Accents)

### Accent Colors
- **Warm Orange/Yellow**: `#f5a623`, `#e05b3a`, `#e8941a` (Used for high-priority CTAs, Submit buttons, Review text/stars). 

### Backgrounds & Neutrals
- **Pure White**: `#ffffff` (Main content cards)
- **Soft Cloud Blue (Section Backgrounds)**: `#f8fbff`, `#eef6ff`, `#eaf4ff`, `#f0f4f8` 
- **Body Text Color**: `#5a7090` (Soft slate blue, easy on the eyes instead of pure black).
- **Body Text (Dark Bg)**: `rgba(255, 255, 255, 0.85)`

---

## 🔤 3. Typography & Hierarchy

### Headings (H1, H2, H3)
- **Fluid & Grand:** All main headings use responsive scaling via CSS clamp. 
  - *Example:* `font-size: clamp(2.2rem, 4vw, 3.2rem);`
- **Weight:** Heavy. Usually `font-weight: 800` (Extra Bold).
- **Color:** primarily Deep Navy `#0f2d4a` on light, solid White `#ffffff` on dark backgrounds.
- **Accents:** Key phrases inside headings are highlighted with the Primary Green (`#8ec63f`).

### Subtitles & Labels
- **Eyebrow Text (Small labels before titles):**
  - Uses `font-size: 0.8rem` to `0.9rem`.
  - Uppercase with tracking: `text-transform: uppercase`, `letter-spacing: 0.1em` or `0.12em`.
  - Font weight: `font-weight: 600` or `700`.
- **Body Text:**
  - Standard `font-size: 0.9rem` to `1rem`.
  - High readability line-height: `line-height: 1.65` or `1.7`.

---

## 🧩 4. Layout Patterns & Components

### 4.1 Section Dividers
Do not use harsh, straight horizontal lines for separating large sections.
- **Top/Bottom of Hero:** Uses an SVG Cloud Wave mask to smoothly transition from dark to white.
- **Section Dividers:** Uses wavy background imagery (`green-wave-divider`) or alternating diagonal patterns to maintain the "Fresh & Fluid" aesthetic.
- **Text Dividers:** Horizontal lines flanking a shape.
  - *Code context:* `.how-we-work-divider` uses text masking `background: linear-gradient(to right, transparent, #8ec63f)` fading into an icon ✦ or dot.

### 4.2 Badges & Chips
Used to highlight experience or features.
- **Pill Shape:** `border-radius: 50px`.
- **Styling:** Soft background with bordered ring.
  - *Example Light:* `background: rgba(142, 198, 63, 0.12); border: 1px solid rgba(142, 198, 63, 0.3); color: #6fa830`.
  - *Example Glass (Dark Bg):* `background: rgba(255, 255, 255, 0.12); backdrop-filter: blur(6px); border: 1px solid rgba(255, 255, 255, 0.2)`.

### 4.3 Interactive Cards
- **Border Radius:** `16px`, `18px`, or `20px` (Highly rounded, friendly corners).
- **Shadows & Borders:**
  - *Default:* Subtle border (`1.5px solid rgba(0,0,0,0.05)` or `rgba(26, 92, 138, 0.08)`) and subdued shadow (`box-shadow: 0 4px 20px rgba(0,0,0,0.06)`).
  - *Hover effect:* Cards must "float" upwards. `transform: translateY(-6px)`. Shadow intensifies to `0 12px 36px rgba(0,0,0,0.1)`. Border subtly changes to Primary Green (`#8ec63f`).
- **Icons within Cards:**
  - Icon wrappers normally feature an active gradient (e.g., navy blue `#1a5c8a` to `#2a7ab5`) and hover interaction that scales the icon `transform: scale(1.1)`.

### 4.4 Buttons
- **Primary Asymmetrical CTA ("Leaf" Button):** The core website CTA (e.g., "Get a Free Quote" in the header) uses an organic, asymmetrical leaf shape to mirror the fluid branding.
  - *Default State:* `borderRadius: "20px 5px 20px 5px"`, Background `#8ec63f`, Text `#ffffff`.
  - *Hover State:* The border radii geometrically flip to `borderRadius: "5px 20px 5px 20px"`, and the Background transitions to Deep Navy `#10365c`. Ensure `transition-all duration-300` is applied for smooth morphing.
- **Secondary CTAs / Standard Pills:** For less prominent buttons, use a pill shape (`rounded-[50px]`). Background `#8ec63f`, Text `#1a1a1a`. Hover pushes `-2px` Y-axis and deepens the shadow.
- **Form Submit:** Standard rounded corners (`border-radius: 10px`), warm gradient (`linear-gradient(135deg, #f5a623, #e8941a)`).
- **Secondary/Outline:** Glassmorphic translucent background over dark colors with a white rim.

### 4.5 Icons & Dropdown Menus
All iconography across the site must standardize on **`lucide-react`** to ensure crisp, uniform stroke scales.
- **Dropdown List Items:** Instead of tight text lists, use generous padding (`px-5 py-3`) and pair each text link with a relevant Lucide icon.
- **Menu Hover Containers:** Wrap Lucide icons inside a soft background box.
  - *Default container:* `w-8 h-8 rounded-lg bg-[#eef6ff] text-[#1a5c8a]`.
  - *Hover interaction:* When the parent menu item is hovered, the icon box should invert dynamically to your brand green: `group-hover/item:bg-[#8ec63f] group-hover/item:text-white`.

### 4.6 The "Glassmorphism" Quote Card
On high-impact header images, form modules are treated with glassmorphism to look premium:
- `background: rgba(255, 255, 255, 0.1);`
- `backdrop-filter: blur(16px);`
- `border: 1px solid rgba(255, 255, 255, 0.25);`

---

## ⚡ 5. Micro-Animations & Interactivity

The site should feel alive but not distracting. 
- **Floating Blobs:** Organic decorative CSS blobs in the hero using keyframes `transform: translateY(-12px) rotate(6deg);` with infinite 6-second loops.
- **Pulsing Dots:** Used inside badges to convey "active" states (Keyframe: `pulse-dot` scaling from 1 to 1.6 with opacity fade).
- **Scroll Entrance:** Content triggers `fade-up` and `transform: translateY(24px)` to `0` upon intersection `.landing-animate.is-visible` with staggered delays.
- **Arrow Reveals:** On service cards, `->` arrows slide in and fade up on hover (`transform: translateX(-4px)` to `0`).

---

## 📝 Usage Guide for Future Development
When building new pages (Contact, About, Service Detail pages):
1. **Backgrounds:** Use `#fff` or `#f8fbff` for base sections.
2. **Headings:** Stick to the `<h2 className="how-we-work-title">` styling concepts (Deep Navy, Extra Bold, Clamp resizing).
3. **Boxes/Cards:** Ensure you use the exact `box-shadow` and `border-radius` variables so no card feels out of place. 
4. **Spacing:** Make liberal use of padding. The standard section padding is `py-20` (equivalent to `80px`) to let content breathe.
5. **Decoration:** Instead of straight boxed edges, incorporate the floating blobs, `.green-wave-divider`, or subtle radial gradients in the background to add depth.
