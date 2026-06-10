// app.jsx — Celeste Marine homepage composition + Tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "variation": "atlas",
  "lang": "en",
  "palette": ["#0a1f3d", "#1e5fa8", "#f4f1ea"],
  "type": "sans",
  "density": "regular",
  "dark": true,
  "heroLayout": "diagram-first"
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [lang, setLang] = React.useState(t.lang || "en");

  // sync tweaks ↔ body data attrs / CSS vars
  React.useEffect(() => {
    document.body.dataset.density = t.density;
    document.body.dataset.dark = String(!!t.dark);
    document.body.dataset.type = t.type;

    // palette
    if (Array.isArray(t.palette) && t.palette.length >= 3) {
      const [ink, marine, paper] = t.palette;
      const root = document.documentElement.style;
      // only override in light mode — dark mode uses inverted set
      if (!t.dark) {
        root.setProperty("--ink", ink);
        root.setProperty("--marine", marine);
        root.setProperty("--paper", paper);
        // derive a soft secondary paper
        root.setProperty("--paper-2", mix(paper, ink, 0.06));
        root.setProperty("--paper-3", mix(paper, ink, 0.12));
      } else {
        // restore defaults so dark scheme works
        root.removeProperty("--ink");
        root.removeProperty("--marine");
        root.removeProperty("--paper");
        root.removeProperty("--paper-2");
        root.removeProperty("--paper-3");
      }
    }
  }, [t.density, t.dark, t.type, t.palette]);

  // keep lang in sync with tweak
  React.useEffect(() => { if (t.lang && t.lang !== lang) setLang(t.lang); }, [t.lang]);
  const setLanguage = (l) => { setLang(l); setTweak("lang", l); };

  const copy = window.COPY[lang];
  const variation = t.heroLayout === "type-first" ? "editorial" : "atlas";
  // also let "variation" override for explicit comparison
  const effectiveVariation = t.variation || variation;

  return (
    <React.Fragment>
      <Nav copy={copy} lang={lang} setLang={setLanguage} />
      <main>
        <Hero copy={copy} variation={effectiveVariation} />
        <About copy={copy} id="s0" />
        <Services copy={copy} id="s1" />
        <WhyElectric copy={copy} id="s3" />
        <Testimonials copy={copy} id="s4-test" />
        <Location copy={copy} id="s-loc" />
        <Contact copy={copy} id="s4" />
      </main>
      <Footer copy={copy} />

      <TweaksPanel>
        <TweakSection label="Variation" />
        <TweakRadio
          label="Direction"
          value={t.variation}
          options={["atlas", "editorial"]}
          onChange={(v) => setTweak("variation", v)}
        />

        <TweakSection label="Language" />
        <TweakRadio
          label="Copy"
          value={lang}
          options={["en", "es"]}
          onChange={setLanguage}
        />

        <TweakSection label="Theme" />
        <TweakToggle
          label="Dark mode"
          value={!!t.dark}
          onChange={(v) => setTweak("dark", v)}
        />
        <TweakColor
          label="Palette"
          value={t.palette}
          options={[
            ["#0a1f3d", "#1e5fa8", "#f4f1ea"],
            ["#04132a", "#2b7fb8", "#ffffff"],
            ["#0d2b4a", "#3a8ec4", "#e8e3d5"],
            ["#08213d", "#0066a8", "#eef1ee"],
            ["#0b1d2e", "#5a8ec9", "#f6f3eb"],
          ]}
          onChange={(v) => setTweak("palette", v)}
        />

        <TweakSection label="Typography" />
        <TweakRadio
          label="Type system"
          value={t.type}
          options={["sans", "serif-display"]}
          onChange={(v) => setTweak("type", v)}
        />

        <TweakSection label="Layout" />
        <TweakRadio
          label="Density"
          value={t.density}
          options={["compact", "regular", "comfy"]}
          onChange={(v) => setTweak("density", v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

// linear blend of two #rrggbb colors, t in [0,1]
function mix(aHex, bHex, ratio) {
  const a = parseHex(aHex), b = parseHex(bHex);
  const r = Math.round(a[0] * (1 - ratio) + b[0] * ratio);
  const g = Math.round(a[1] * (1 - ratio) + b[1] * ratio);
  const bl = Math.round(a[2] * (1 - ratio) + b[2] * ratio);
  return "#" + [r, g, bl].map(n => n.toString(16).padStart(2, "0")).join("");
}
function parseHex(h) {
  const s = h.replace("#", "");
  return [s.slice(0, 2), s.slice(2, 4), s.slice(4, 6)].map(p => parseInt(p, 16));
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
