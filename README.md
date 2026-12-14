# LaunchFlow UI

Twenty-eight motion components for React. No runtime dependencies, one stylesheet, typed props.

Live demo: https://ui.launchflow.co.uk

| Component | What it does |
|---|---|
| `TextReveal` | Words or letters rise out of a blur, one after another |
| `TextScramble` | Text decodes from random glyphs; runs again on hover |
| `ShinyText` | A band of light sweeps across the text (pure CSS) |
| `GradientText` | Text filled with a gradient that flows sideways (pure CSS) |
| `Typewriter` | Types, pauses, deletes and moves to the next word |
| `TextHighlight` | A marker stroke draws itself under the text |
| `ScrollTextFill` | Faint text fills in word by word as you scroll |
| `CountUp` | Counts to a number when scrolled into view |
| `Cursor` | Dot plus trailing ring that grows over links and buttons |
| `Magnetic` | Pulls its child towards the pointer |
| `SmoothScroll` | Eases mouse-wheel scrolling |
| `ScrollReveal` | Fades and slides children in on scroll |
| `ScrollProgress` | Reading-progress bar across the top |
| `Parallax` | Moves children at a different speed from the page |
| `GlowCard` | Card with a pointer-following light and 3D tilt |
| `DepthCard` | Real 3D tilt; children sit at their own depth via `--lf-z` |
| `Spotlight` | A section whose background is lit by the pointer |
| `BorderBeam` | A light that runs round a border (pure CSS) |
| `Aurora` | Slow drifting colour clouds for a background (pure CSS) |
| `Grain` | Film-grain overlay (pure CSS) |
| `ripple` | Click ripple: `<button onPointerDown={ripple}>` |
| `SmokeTrail` | Coloured smoke that trails the pointer across a section |
| `Spinner` | Five loaders in one: ring, dots, bars, orbit, pulse (pure CSS) |
| `Skeleton` | Shimmering placeholder while content loads |
| `SuccessCheck` | A tick that draws itself |
| `OtpInput` | One-time-code boxes with auto-advance and paste |
| `SignInFlow` | Email, code, success: a passwordless sign-in in three animated steps |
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

Theme with CSS variables: `--lf-glow`, `--lf-spot`, `--lf-border`, `--lf-radius`, `--lf-surface`, `--lf-gap`.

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
