import {
  CountUp, Cursor, GlowCard, Magnetic, Marquee, Parallax, ScrollProgress,
  ScrollReveal, ShinyText, SmoothScroll, TextReveal, TextScramble,
} from "./components";

const NAMES = ["TextReveal", "TextScramble", "ShinyText", "CountUp", "Cursor", "Magnetic", "SmoothScroll", "ScrollReveal", "ScrollProgress", "Parallax", "GlowCard", "Marquee"];

const CARDS = [
  { name: "GlowCard", note: "A soft light follows the pointer and the card tilts towards it." },
  { name: "Magnetic", note: "Buttons lean towards the pointer and spring back when it leaves." },
  { name: "Cursor", note: "A trailing ring that grows over anything you can click." },
];

const STEPS = [
  { title: "Copy the folder", body: "Drop src/components into any React project. There is nothing to install." },
  { title: "Import what you need", body: "Each component is one small file with typed props." },
  { title: "Theme with variables", body: "Colours, radius and speed are CSS variables, so it takes on your brand." },
];

export function App() {
  return (
    <>
      <Cursor />
      <SmoothScroll />
      <ScrollProgress />

      <header className="hero">
        <p className="eyebrow">
          <ShinyText base="#2563eb" shine="#93c5fd">LaunchFlow UI</ShinyText>
        </p>
        <TextReveal as="h1" by="char" stagger={0.025} text="Interfaces that feel alive." />
        <TextReveal className="lede" delay={0.5} text="Twelve motion components for React. Text effects, a custom cursor, smooth scroll and scroll reveals, with no runtime dependencies." />
        <div className="actions">
          <Magnetic>
            <a className="btn primary" href="#text" data-cursor="Go">See them move</a>
          </Magnetic>
          <Magnetic>
            <a className="btn" href="#use">How to use</a>
          </Magnetic>
        </div>
      </header>

      <Marquee className="ticker" speed={40}>
        {NAMES.map((n) => <span key={n}>{n}</span>)}
      </Marquee>

      <section id="text">
        <ScrollReveal><p className="eyebrow">Text</p></ScrollReveal>
        <TextReveal as="h2" text="Words that arrive, not just appear." />
        <div className="grid three">
          <ScrollReveal className="tile">
            <span className="label">TextScramble</span>
            <p className="mono"><TextScramble text="DECODED ON ARRIVAL" /></p>
            <small>Hover it to run again.</small>
          </ScrollReveal>
          <ScrollReveal className="tile" delay={0.1}>
            <span className="label">ShinyText</span>
            <p className="big"><ShinyText>Quietly premium</ShinyText></p>
            <small>Pure CSS, any two colours.</small>
          </ScrollReveal>
          <ScrollReveal className="tile" delay={0.2}>
            <span className="label">CountUp</span>
            <p className="big"><CountUp to={12} /> components</p>
            <small><CountUp to={0} from={40} /> runtime dependencies, 1 stylesheet.</small>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <ScrollReveal><p className="eyebrow">Pointer</p></ScrollReveal>
        <TextReveal as="h2" text="The page notices the pointer." />
        <div className="grid three">
          {CARDS.map((c, i) => (
            <ScrollReveal key={c.name} delay={i * 0.1}>
              <GlowCard className="card">
                <span className="label">{c.name}</span>
                <p>{c.note}</p>
              </GlowCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="split">
        <div>
          <ScrollReveal><p className="eyebrow">Scroll</p></ScrollReveal>
          <TextReveal as="h2" text="Depth, from scrolling alone." />
          <ScrollReveal from="left">
            <p className="lede">Parallax moves layers at different speeds. SmoothScroll eases the mouse wheel and leaves touch, keyboard and nested scroll areas alone.</p>
          </ScrollReveal>
        </div>
        <div className="layers" aria-hidden="true">
          <Parallax speed={0.12}><div className="layer a" /></Parallax>
          <Parallax speed={-0.1}><div className="layer b" /></Parallax>
          <Parallax speed={0.28}><div className="layer c" /></Parallax>
        </div>
      </section>

      <section id="use">
        <ScrollReveal><p className="eyebrow">Use</p></ScrollReveal>
        <TextReveal as="h2" text="Three steps, no setup." />
        <div className="grid three">
          {STEPS.map((s, i) => (
            <ScrollReveal key={s.title} className="tile" delay={i * 0.1}>
              <span className="label">0{i + 1}</span>
              <p className="step">{s.title}</p>
              <small>{s.body}</small>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <pre><code>{`import { Cursor, SmoothScroll, TextReveal } from "./components";

<Cursor />
<SmoothScroll />
<TextReveal as="h1" by="char" text="Interfaces that feel alive." />`}</code></pre>
        </ScrollReveal>
      </section>

      <footer>Powered by LaunchFlow</footer>
    </>
  );
}
