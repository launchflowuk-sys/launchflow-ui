# LaunchFlow UI

Twelve motion components for React. No runtime dependencies, one stylesheet, typed props.

| Component | What it does |
|---|---|
| `TextReveal` | Words or letters rise out of a blur, one after another |
| `TextScramble` | Text decodes from random glyphs; runs again on hover |
| `ShinyText` | A band of light sweeps across the text (pure CSS) |
| `CountUp` | Counts to a number when scrolled into view |
| `Cursor` | Dot plus trailing ring that grows over links and buttons |
| `Magnetic` | Pulls its child towards the pointer |
| `SmoothScroll` | Eases mouse-wheel scrolling |
| `ScrollReveal` | Fades and slides children in on scroll |
| `ScrollProgress` | Reading-progress bar across the top |
| `Parallax` | Moves children at a different speed from the page |
| `GlowCard` | Card with a pointer-following light and 3D tilt |
| `Marquee` | Endless ticker with faded edges (pure CSS) |

## Use

Copy `src/components` into your project, then:

```tsx
import { Cursor, SmoothScroll, TextReveal, Magnetic } from "./components";

<Cursor />
<SmoothScroll />
<TextReveal as="h1" by="char" text="Interfaces that feel alive." />
<Magnetic><button>Get started</button></Magnetic>
```

`data-cursor="View"` on any element shows that word inside the cursor ring.

Theme with CSS variables: `--lf-glow`, `--lf-border`, `--lf-radius`, `--lf-surface`, `--lf-gap`.

## Built in

- Respects `prefers-reduced-motion` everywhere.
- Cursor, magnetic pull and smooth scroll switch off on touch devices.
- Animated text keeps a plain copy for screen readers.

## Demo

```
npm install
npm run dev
```

Powered by LaunchFlow.
