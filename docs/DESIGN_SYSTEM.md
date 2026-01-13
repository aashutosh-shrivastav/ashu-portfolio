# Portfolio Website - Design Documentation

> **Version:** 1.0.0  
> **Last Updated:** January 11, 2026  
> **Framework:** Angular 21

---

## 📐 Architecture Overview

### Project Structure
```
src/
├── app/
│   ├── components/
│   │   ├── navbar/           # Sticky navigation with mobile menu
│   │   ├── hero/             # Landing section with typewriter effect
│   │   ├── about/            # Bio and quick facts
│   │   ├── skills/           # Tech stack with progress bars
│   │   ├── projects/         # Expandable project cards
│   │   ├── journey/          # Career timeline
│   │   └── contact/          # Contact info + footer
│   ├── app.ts                # Root component
│   ├── app.html              # Main template
│   ├── app.scss              # Root styles
│   ├── app.config.ts         # App configuration
│   └── app.routes.ts         # Routing (single page)
├── styles.scss               # Global styles & design tokens
├── index.html                # HTML entry point with SEO meta
└── main.ts                   # Bootstrap
```

### Component Architecture
- **Standalone Components** - All components use Angular's standalone API
- **Signal-based State** - Using Angular signals for reactive state
- **SSR Compatible** - Platform checks for browser-specific APIs
- **No External Dependencies** - Pure Angular, no UI libraries

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg-primary` | `#0D0D0D` | Main background |
| `--color-bg-secondary` | `#1A1A1A` | Section alternating bg |
| `--color-bg-tertiary` | `#0A0A0A` | Code blocks, deep bg |
| `--color-bg-card` | `#141414` | Card backgrounds |
| `--color-text-primary` | `#F5F5F5` | Headings, primary text |
| `--color-text-secondary` | `#A0A0A0` | Body text, descriptions |
| `--color-text-muted` | `#6B6B6B` | Subtle text, labels |
| `--color-accent-primary` | `#FF6B35` | Orange - CTAs, links, highlights |
| `--color-accent-secondary` | `#39FF14` | Neon Green - Hover states, accents |
| `--color-border` | `#2A2A2A` | Default borders |
| `--color-border-hover` | `#3A3A3A` | Hover state borders |

### Typography

| Element | Font Family | Weight | CSS Variable |
|---------|-------------|--------|--------------|
| Headings | Space Grotesk | 600-700 | `--font-heading` |
| Body | Inter | 300-500 | `--font-body` |
| Code/Mono | JetBrains Mono | 400-600 | `--font-mono` |

#### Font Scale (Fluid Typography)
```scss
--text-xs:  clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);   // 12-14px
--text-sm:  clamp(0.875rem, 0.8rem + 0.35vw, 1rem);      // 14-16px
--text-base: clamp(1rem, 0.9rem + 0.5vw, 1.125rem);      // 16-18px
--text-lg:  clamp(1.125rem, 1rem + 0.6vw, 1.25rem);      // 18-20px
--text-xl:  clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem);     // 20-24px
--text-2xl: clamp(1.5rem, 1.3rem + 1vw, 2rem);           // 24-32px
--text-3xl: clamp(2rem, 1.6rem + 2vw, 3rem);             // 32-48px
--text-4xl: clamp(2.5rem, 2rem + 2.5vw, 4rem);           // 40-64px
--text-5xl: clamp(3rem, 2.2rem + 4vw, 5rem);             // 48-80px
```

### Spacing Scale
```scss
--space-xs:  0.25rem;   // 4px
--space-sm:  0.5rem;    // 8px
--space-md:  1rem;      // 16px
--space-lg:  1.5rem;    // 24px
--space-xl:  2rem;      // 32px
--space-2xl: 3rem;      // 48px
--space-3xl: 4rem;      // 64px
--space-4xl: 6rem;      // 96px
--space-5xl: 8rem;      // 128px
```

### Border Radius
```scss
--radius-sm:   4px;
--radius-md:   8px;
--radius-lg:   12px;
--radius-xl:   16px;
--radius-full: 9999px;
```

### Shadows & Effects
```scss
--shadow-sm:  0 2px 4px rgba(0, 0, 0, 0.3);
--shadow-md:  0 4px 12px rgba(0, 0, 0, 0.4);
--shadow-lg:  0 8px 24px rgba(0, 0, 0, 0.5);
--shadow-glow-primary:   0 0 20px rgba(255, 107, 53, 0.3);   // Orange glow
--shadow-glow-secondary: 0 0 20px rgba(57, 255, 20, 0.3);    // Green glow
```

### Transitions
```scss
--transition-fast: 150ms ease;
--transition-base: 250ms ease;
--transition-slow: 400ms ease;
```

### Z-Index Scale
```scss
--z-base:           0;
--z-dropdown:       100;
--z-sticky:         200;
--z-fixed:          300;
--z-modal-backdrop: 400;
--z-modal:          500;
```

---

## 🧩 Component Specifications

### 1. Navbar Component
**Path:** `src/app/components/navbar/`

| Feature | Implementation |
|---------|---------------|
| Sticky behavior | `position: fixed` with blur backdrop on scroll |
| Scroll detection | `@HostListener('window:scroll')` |
| Mobile menu | Slide-in drawer from right |
| Menu toggle | Animated hamburger → X transformation |
| Navigation | Smooth scroll to anchors via `scrollIntoView()` |

**State:**
- `isScrolled: signal<boolean>` - Navbar background visibility
- `isMobileMenuOpen: signal<boolean>` - Mobile drawer state

---

### 2. Hero Component
**Path:** `src/app/components/hero/`

| Feature | Implementation |
|---------|---------------|
| Typewriter effect | `setInterval` with character-by-character reveal |
| Cursor blink | CSS animation with signal toggle |
| Background orbs | CSS blur gradients with float animation |
| Social links | Inline SVG icons (Phosphor style) |

**State:**
- `displayedText: signal<string>` - Current typewriter text
- `showCursor: signal<boolean>` - Cursor visibility toggle

**Animations:**
```scss
@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(30px, -30px); }
}
```

---

### 3. About Component
**Path:** `src/app/components/about/`

| Feature | Implementation |
|---------|---------------|
| Two-column layout | CSS Grid with sticky facts card |
| Quick facts | Data-driven list with emoji icons |
| Stats grid | 3-column responsive grid |

**Data Structure:**
```typescript
quickFacts = [
  { icon: '📍', label: 'Based in', value: 'India' },
  // ...
];
```

---

### 4. Skills Component
**Path:** `src/app/components/skills/`

| Feature | Implementation |
|---------|---------------|
| Progress bars | CSS width animation with `--target-width` |
| Animation trigger | Intersection Observer API |
| Categories | Two-column grid (Frontend/Backend) |
| Tools list | CSS Grid with arrow separators |
| Concept tags | Flex wrap with hover effects |

**State:**
- `animateSkills: signal<boolean>` - Triggers progress bar animation

**Animation Technique:**
```scss
.skill-progress {
  width: 0;
  &.animate {
    width: var(--target-width);
    transition: width 1s ease-out;
  }
}
```

---

### 5. Projects Component
**Path:** `src/app/components/projects/`

| Feature | Implementation |
|---------|---------------|
| Expandable cards | Accordion pattern with `max-height` transition |
| Project numbering | Zero-padded index display |
| Tech tags | Pill-style badges with hover |
| Contributions | Two-column grid list |

**State:**
- `expandedProject: signal<string | null>` - Currently expanded project ID

**Data Structure:**
```typescript
interface Project {
  id: string;
  title: string;
  type: string;
  role: string;
  timeline: string;
  challenge: string;
  solution: string;
  contributions: string[];
  techStack: string[];
  links?: { label: string; url: string }[];
}
```

---

### 6. Journey Component
**Path:** `src/app/components/journey/`

| Feature | Implementation |
|---------|---------------|
| Timeline layout | CSS Grid with year markers |
| Connecting lines | Pseudo-elements with borders |
| Current indicator | "NOW" badge with glow effect |
| Hover interaction | Card slide animation |

**Data Structure:**
```typescript
interface TimelineEvent {
  year: string;
  events: {
    icon: string;
    title: string;
    subtitle: string;
    isCurrent?: boolean;
  }[];
}
```

---

### 7. Contact Component
**Path:** `src/app/components/contact/`

| Feature | Implementation |
|---------|---------------|
| Two-column layout | CSS Grid (opportunities + methods) |
| Contact cards | Hover slide with arrow reveal |
| Status indicators | Animated pulse dot for availability |
| Footer | Integrated at bottom of section |

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Mobile | `< 768px` | Single column, hamburger menu, stacked layouts |
| Tablet | `768px - 1023px` | Two-column grids, adjusted spacing |
| Desktop | `≥ 1024px` | Full layout, sticky elements, all features |

### Media Query Pattern
```scss
// Mobile first approach
.component {
  // Mobile styles (default)
  
  @media (min-width: 768px) {
    // Tablet styles
  }
  
  @media (min-width: 1024px) {
    // Desktop styles
  }
}
```

---

## 🎬 Current Animations

### 1. Typewriter Effect (Hero)
- Character-by-character text reveal
- 50ms interval per character
- Blinking cursor (530ms toggle)

### 2. Floating Orbs (Hero)
- Gradient blur circles
- 8-10s ease-in-out infinite float

### 3. Skill Progress Bars
- Width animation from 0 to target
- Triggered by Intersection Observer
- 1s ease-out transition

### 4. Scroll Indicator (Hero)
- Bounce animation for arrow
- Pulse opacity for text

### 5. Hover Effects
- Button lift (`translateY(-2px)`)
- Glow shadows on focus
- Border color transitions
- Card slide animations

---

## 🔍 SEO Implementation

### Meta Tags (index.html)
```html
<meta name="description" content="...">
<meta name="keywords" content="...">
<meta property="og:type" content="website">
<meta property="og:title" content="...">
<meta property="og:description" content="...">
<meta name="twitter:card" content="summary_large_image">
```

### Theme Color
```html
<meta name="theme-color" content="#0D0D0D">
```

---

## 🛠 Development Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Serve SSR build
npm run serve:ssr:portfolio
```

---

## 📋 Future Enhancements

- [ ] Scroll-triggered section animations
- [ ] Active nav highlighting on scroll
- [ ] Loading animation/spinner
- [ ] Dark/Light mode toggle
- [ ] Project image galleries
- [ ] Testimonials section
- [ ] 404 error page
- [ ] Performance optimization
- [ ] Analytics integration

---

*Documentation generated for Portfolio v1.0.0*
