import { CSSProperties, ReactNode, useState } from "react";
import {
  Aurora, BorderBeam, CountUp, Cursor, DepthCard, GlowCard, GradientText, Grain, Magnetic, Marquee,
  Parallax, ScrollProgress, ScrollReveal, ScrollTextFill, ShinyText, SmoothScroll, Spotlight,
  SignInFlow, Skeleton, SmokeTrail, Spinner, SuccessCheck, TextHighlight, TextReveal, TextScramble,
  Typewriter, ripple,
} from "./components";

const NAMES = [
  "TextReveal", "TextScramble", "ShinyText", "GradientText", "Typewriter", "TextHighlight", "ScrollTextFill",
  "CountUp", "Cursor", "Magnetic", "GlowCard", "DepthCard", "Spotlight", "BorderBeam", "SmoothScroll",
  "ScrollReveal", "ScrollProgress", "Parallax", "Marquee", "Aurora", "Grain", "ripple", "SmokeTrail",
  "Spinner", "Skeleton", "SuccessCheck", "OtpInput", "SignInFlow",
];

const PALETTES = {
  Ocean: ["#3b82f6", "#22d3ee", "#a78bfa"],
  Sunset: ["#f97316", "#f43f5e", "#facc15"],
  Forest: ["#22c55e", "#14b8a6", "#a3e635"],
  Candy: ["#f472b6", "#a78bfa", "#38bdf8"],
};
type Palette = keyof typeof PALETTES;

const SPINNERS = ["ring", "dots", "bars", "orbit", "pulse"] as const;

const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

const STEPS = [
  { title: "Copy the folder", body: "Drop src/components into any React project. There is nothing to install." },
  { title: "Import what you need", body: "Each component is one small file with typed props." },
  { title: "Theme with variables", body: "Colours, radius and speed are CSS variables, so it takes on your brand." },
];

const z = (px: number) => ({ "--lf-z": `${px}px` }) as CSSProperties;

type StageProps = { name: string; note: string; tone?: "dark" | "light" | "blue"; delay?: number; children: ReactNode };

function Stage({ name, note, tone = "light", delay = 0, children }: StageProps) {
  return (
    <ScrollReveal delay={delay} once={false}>
      <figure className={`stage ${tone}`}>
        <div className="stage-view">{children}</div>
        <figcaption>
          <b>{name}</b>
          <span>{note}</span>
        </figcaption>
      </figure>
    </ScrollReveal>
  );
}

export function App() {
  const [palette, setPalette] = useState<Palette>("Ocean");
  return (
    <>
      <Cursor />
      <SmoothScroll />
      <ScrollProgress color="linear-gradient(90deg,#3b82f6,#a78bfa,#22d3ee)" />

      <Spotlight as="header" className="hero dark">
        <Aurora />
        <SmokeTrail />
        <Grain />
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <p className="pill">{NAMES.length} components · 0 dependencies</p>
            <h1>
              <TextReveal as="span" by="char" stagger={0.025} text="Interfaces that" />
              <span className="rise"><GradientText>feel alive.</GradientText></span>
            </h1>
            <p className="lede">
              Motion for <Typewriter words={["landing pages", "dashboards", "product launches", "client portals"]} />
            </p>
            <div className="actions">
              <Magnetic>
                <a className="btn primary" href="#text" data-cursor="Go" onPointerDown={ripple}>See them move</a>
              </Magnetic>
              <Magnetic>
                <a className="btn ghost" href="#use" onPointerDown={ripple}>How to use</a>
              </Magnetic>
            </div>
          </div>

          <DepthCard className="mock" tilt={16}>
            <div className="mock-orb" style={z(-60)} />
            <div className="mock-panel" style={z(0)}>
              <div className="dots"><i /><i /><i /></div>
              {NAMES.slice(0, 5).map((n) => (
                <div className="row" key={n}><span>{n}</span><em /></div>
              ))}
            </div>
            <div className="mock-chip a" style={z(70)}>0 dependencies</div>
            <div className="mock-chip b" style={z(120)}><CountUp to={NAMES.length} /> components</div>
          </DepthCard>
        </div>
        <Marquee className="ticker" speed={55}>
          {NAMES.map((n) => <span key={n}>{n}</span>)}
        </Marquee>
      </Spotlight>

      <section id="text" className="tint">
        <div className="wrap">
          <p className="eyebrow">Text</p>
          <TextReveal as="h2" text="Words that arrive, not just appear." />
          <div className="grid">
            <Stage name="TextScramble" note="Decodes on arrival. Hover to run again." tone="dark">
              <span className="mono cyan"><TextScramble text="ACCESS GRANTED" /></span>
            </Stage>
            <Stage name="ShinyText" note="A band of light sweeps across." tone="dark" delay={0.08}>
              <span className="show"><ShinyText base="#475569" shine="#ffffff">Quietly premium</ShinyText></span>
            </Stage>
            <Stage name="GradientText" note="A gradient that flows sideways." delay={0.16}>
              <span className="show"><GradientText colors={["#2563eb", "#7c3aed", "#db2777"]}>Colour in motion</GradientText></span>
            </Stage>
            <Stage name="Typewriter" note="Types, pauses, deletes, repeats.">
              <span className="show small">We build <Typewriter words={["websites", "booking apps", "dashboards"]} /></span>
            </Stage>
            <Stage name="TextHighlight" note="A marker stroke draws itself in." delay={0.08}>
              <span className="show small">Make the <TextHighlight>important bit</TextHighlight> land.</span>
            </Stage>
            <Stage name="CountUp" note="Counts when it scrolls into view." tone="blue" delay={0.16}>
              <span className="show big"><CountUp to={NAMES.length} /></span>
            </Stage>
          </div>
        </div>
      </section>

      <section className="dark statement">
        <div className="wrap">
          <p className="eyebrow">ScrollTextFill</p>
          <ScrollTextFill className="fill" text="Good motion is not decoration. It tells people where to look, what just changed, and what to do next. Scroll, and this sentence fills in one word at a time." />
        </div>
      </section>

      <section className="dark smoke">
        <SmokeTrail colors={PALETTES[palette]} size={150} />
        <div className="wrap">
          <p className="eyebrow">SmokeTrail</p>
          <h2>Move your cursor through here.</h2>
          <p className="lede">Coloured smoke follows the pointer, drifts and fades. Pick the colours:</p>
          <div className="chips">
            {(Object.keys(PALETTES) as Palette[]).map((name) => (
              <button key={name} className="swatch" aria-pressed={palette === name} onClick={() => setPalette(name)} onPointerDown={ripple}>
                <i style={{ background: `linear-gradient(135deg, ${PALETTES[name].join(",")})` }} />
                {name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <Spotlight as="section" className="dark">
        <div className="wrap">
          <p className="eyebrow">Pointer</p>
          <TextReveal as="h2" text="The page notices the pointer." />
          <p className="lede">This whole section is a Spotlight. Move across it and the background lights up.</p>
          <div className="grid">
            <ScrollReveal once={false}>
              <GlowCard className="card">
                <b>GlowCard</b>
                <p>A soft light follows the pointer and the card tilts towards it.</p>
              </GlowCard>
            </ScrollReveal>
            <ScrollReveal once={false} delay={0.08}>
              <BorderBeam className="card beam">
                <b>BorderBeam</b>
                <p>A light runs round the border. Good for the plan you want people to pick.</p>
              </BorderBeam>
            </ScrollReveal>
            <ScrollReveal once={false} delay={0.16}>
              <DepthCard className="card depth">
                <b style={z(50)}>DepthCard</b>
                <p style={z(25)}>Real 3D. Each layer sits at its own depth and separates as you move.</p>
                <i className="disc" style={z(90)} />
              </DepthCard>
            </ScrollReveal>
            <ScrollReveal once={false}>
              <div className="card plain">
                <b>Magnetic + ripple</b>
                <p>The button leans towards you, then ripples on click.</p>
                <Magnetic strength={0.5}>
                  <button className="btn primary" onPointerDown={ripple}>Press me</button>
                </Magnetic>
              </div>
            </ScrollReveal>
            <ScrollReveal once={false} delay={0.08}>
              <div className="card plain zone" data-cursor="Drag">
                <b>Cursor</b>
                <p>The ring grows over anything clickable. This card sets its own label.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal once={false} delay={0.16}>
              <div className="card plain zone" data-cursor="View">
                <b>Cursor labels</b>
                <p>One attribute, data-cursor, puts a word inside the ring.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </Spotlight>

      <section>
        <div className="wrap split">
          <div>
            <p className="eyebrow">Scroll</p>
            <TextReveal as="h2" text="Depth, from scrolling alone." />
            <p className="lede">Parallax moves layers at different speeds. SmoothScroll eases the mouse wheel and leaves touch, keyboard and nested scroll areas alone.</p>
            <div className="chips">
              {(["up", "down", "left", "right"] as const).map((from, i) => (
                <ScrollReveal key={from} from={from} delay={i * 0.1} distance={40} once={false}>
                  <span className="chip">from {from}</span>
                </ScrollReveal>
              ))}
            </div>
          </div>
          <div className="layers" aria-hidden="true">
            <Parallax speed={0.1}><div className="layer a" /></Parallax>
            <Parallax speed={-0.12}><div className="layer b" /></Parallax>
            <Parallax speed={0.3}><div className="layer c" /></Parallax>
            <Parallax speed={-0.25}><div className="layer d" /></Parallax>
          </div>
        </div>
      </section>

      <section className="tint">
        <div className="wrap">
          <p className="eyebrow">Loading</p>
          <TextReveal as="h2" text="Waiting, made pleasant." />
          <div className="grid five">
            {SPINNERS.map((variant, i) => (
              <Stage key={variant} name={`Spinner: ${variant}`} note="Pure CSS, any size or colour." tone={i % 2 ? "light" : "dark"} delay={i * 0.06}>
                <span className={i % 2 ? "ink" : "sky"}><Spinner variant={variant} size={48} /></span>
              </Stage>
            ))}
          </div>
          <div className="grid">
            <Stage name="Skeleton" note="A shimmering placeholder while content loads.">
              <div className="skeleton-card">
                <Skeleton width={48} height={48} radius="50%" />
                <div><Skeleton width="70%" /><Skeleton width="45%" height={12} /></div>
                <Skeleton height={64} radius={12} />
              </div>
            </Stage>
            <Stage name="SuccessCheck" note="A tick that draws itself." tone="dark" delay={0.08}>
              <SuccessCheck size={84} />
            </Stage>
            <Stage name="Spinner in a button" note="Drop one inside any button." tone="blue" delay={0.16}>
              <button className="btn busy" disabled><Spinner size={18} /> Saving</button>
            </Stage>
          </div>
        </div>
      </section>

      <section className="dark signin">
        <Aurora colors={["#7c3aed", "#2563eb", "#db2777"]} />
        <Grain />
        <div className="wrap split">
          <div>
            <p className="eyebrow">SignInFlow</p>
            <TextReveal as="h2" text="A sign-in people enjoy." />
            <p className="lede">Email, a six-digit code, then a drawn tick. The code boxes advance on their own and accept a pasted code. You supply two functions: send the code, check the code.</p>
            <p className="note">Demo only: nothing is sent or stored. Any six digits work, except 000000, which shows the error state.</p>
          </div>
          <SignInFlow className="glass" onEmail={() => wait(1200)} onVerify={async (code) => { await wait(1200); return code !== "000000"; }} />
        </div>
      </section>

      <section id="use" className="tint">
        <div className="wrap">
          <p className="eyebrow">Use</p>
          <TextReveal as="h2" text="Three steps, no setup." />
          <div className="grid">
            {STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.08}>
                <div className="step">
                  <span>0{i + 1}</span>
                  <b>{s.title}</b>
                  <p>{s.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal>
            <pre><code>{`import { Aurora, Cursor, SmoothScroll, TextReveal } from "./components";

<Cursor />
<SmoothScroll />
<TextReveal as="h1" by="char" text="Interfaces that feel alive." />`}</code></pre>
          </ScrollReveal>
        </div>
      </section>

      <footer className="dark">Powered by LaunchFlow</footer>
    </>
  );
}
