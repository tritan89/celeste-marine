// sections.jsx — Celeste Marine homepage components

const { useState, useEffect, useRef } = React;

// ─── small primitives ───────────────────────────────────────────────────────

function Container({ children, style }) {
  return <div className="container" style={style}>{children}</div>;
}

function Label({ children, tone = "muted" }) {
  return <span className={"lbl" + (tone === "ink" ? " ink" : tone === "marine" ? " marine" : "")}>{children}</span>;
}

function Hairline() { return <div className="hairline" />; }
function HairlineStrong() { return <div className="hairline-strong" />; }

function Btn({ children, ghost, onClick }) {
  return (
    <button type="button" onClick={onClick} className={"btn" + (ghost ? " btn-ghost" : "")}>
      {children}
      <span className="arrow" aria-hidden>→</span>
    </button>
  );
}

function Photo({ label, corner, height = 320, style = {} }) {
  return (
    <div className="photo" style={{ height, ...style }}>
      <span className="photo-corner">{corner}</span>
      <span className="photo-lbl">{label}</span>
    </div>
  );
}

// ─── Nav ────────────────────────────────────────────────────────────────────

function Nav({ copy, lang, setLang }) {
  return (
    <nav className="nav">
      <Container>
        <div className="nav-inner">
          <div className="logo">
            <div className="logo-mark" aria-label="Celeste mark">C</div>
            <div className="logo-word">Celeste <em>marine technologies</em></div>
          </div>
          <div className="nav-links">
            {copy.nav.map((l, i) => <a key={i} href={"#s" + i}>{l}</a>)}
          </div>
          <div className="nav-right">
            <div className="lang" role="group">
              <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
              <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
}

// ─── Drivetrain Schematic (SVG) ────────────────────────────────────────────
// A clean line-schematic. Just boxes, lines and labels — no freehand illustration.

function DrivetrainDiagram({ compact = false }) {
  // viewBox base
  const W = 1280, H = compact ? 360 : 520;

  // colors via CSS vars so it tracks light/dark
  const ink = "var(--ink)";
  const ink2 = "var(--ink-2)";
  const marine = "var(--marine)";
  const line = "var(--line-strong)";

  const Block = ({ x, y, w, h, code, name, sub }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={ink} strokeWidth="1.2" />
      <text x={x + 10} y={y + 16} fontFamily="var(--mono)" fontSize="10" letterSpacing="1.2" fill={marine}>{code}</text>
      <text x={x + 10} y={y + h - 28} fontFamily="var(--sans)" fontSize="15" fontWeight="500" fill={ink}>{name}</text>
      {sub && <text x={x + 10} y={y + h - 12} fontFamily="var(--mono)" fontSize="10" letterSpacing="0.6" fill={ink2}>{sub}</text>}
    </g>
  );

  // layout — a single row
  const rowY = compact ? 140 : 200;
  const blockW = 170;
  const blockH = compact ? 110 : 130;
  const positions = [
    { x: 40,   code: "A.01", name: "Shore / Solar",   sub: "32 A · 22 kW · MPPT" },
    { x: 250,  code: "A.02", name: "DC Charger",       sub: "Isolated · CCS-2" },
    { x: 460,  code: "B.01", name: "Lithium Pack",     sub: "LFP · 120 kWh · BMS" },
    { x: 670,  code: "B.02", name: "DC Bus / Inv.",    sub: "800 V · liquid cool" },
    { x: 880,  code: "C.01", name: "Motor",            sub: "2 × 30 kW PMSM" },
    { x: 1090, code: "C.02", name: "Shaft + Prop",     sub: "Regen-capable" },
  ];

  // connecting lines
  const lines = [];
  for (let i = 0; i < positions.length - 1; i++) {
    const x1 = positions[i].x + blockW;
    const x2 = positions[i + 1].x;
    const y = rowY + blockH / 2;
    lines.push(
      <g key={i}>
        <line x1={x1} y1={y} x2={x2} y2={y} stroke={ink} strokeWidth="1" />
        <polygon points={`${x2},${y} ${x2 - 6},${y - 4} ${x2 - 6},${y + 4}`} fill={ink} />
      </g>
    );
  }

  // top measurement bar (drawing-style)
  const topY = compact ? 70 : 90;
  const measureBar = (
    <g>
      <line x1={40} y1={topY} x2={40 + 1220} y2={topY} stroke={line} strokeWidth="1" />
      <line x1={40} y1={topY - 6} x2={40} y2={topY + 6} stroke={line} strokeWidth="1" />
      <line x1={40 + 1220} y1={topY - 6} x2={40 + 1220} y2={topY + 6} stroke={line} strokeWidth="1" />
      <text x={40 + 610} y={topY - 10} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" letterSpacing="1.4" fill={ink2}>
        SYSTEM SCHEMATIC — REV 03 / S&amp;S 18.4 M
      </text>
    </g>
  );

  // corner stamp
  const stamp = (
    <g>
      <rect x={W - 220} y={H - 70} width={180} height={50} fill="none" stroke={line} />
      <text x={W - 210} y={H - 52} fontFamily="var(--mono)" fontSize="9" letterSpacing="1.4" fill={ink2}>DOC · CEL-A24-001</text>
      <text x={W - 210} y={H - 36} fontFamily="var(--mono)" fontSize="9" letterSpacing="1.4" fill={ink2}>SCALE · NOT TO SCALE</text>
      <text x={W - 210} y={H - 22} fontFamily="var(--mono)" fontSize="9" letterSpacing="1.4" fill={marine}>CELESTE MARINE · PALMA</text>
    </g>
  );

  // legend at the bottom
  const legendY = compact ? 320 : 460;
  const legend = (
    <g>
      <text x={40} y={legendY} fontFamily="var(--mono)" fontSize="10" letterSpacing="1.4" fill={ink2}>A — INPUT</text>
      <text x={250} y={legendY} fontFamily="var(--mono)" fontSize="10" letterSpacing="1.4" fill={ink2}>B — STORAGE / DISTRIBUTION</text>
      <text x={670} y={legendY} fontFamily="var(--mono)" fontSize="10" letterSpacing="1.4" fill={ink2}>C — DRIVE</text>
    </g>
  );

  // small ticks / dimensions under each block
  const dims = positions.map((p, i) => (
    <text key={i} x={p.x + blockW / 2} y={rowY + blockH + 24} textAnchor="middle" fontFamily="var(--mono)" fontSize="10" letterSpacing="1" fill={ink2}>
      {String(i + 1).padStart(2, "0")} / 06
    </text>
  ));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Electric drivetrain schematic">
      {measureBar}
      {lines}
      {positions.map((p, i) => (
        <Block key={i} x={p.x} y={rowY} w={blockW} h={blockH} code={p.code} name={p.name} sub={p.sub} />
      ))}
      {dims}
      {!compact && legend}
      {!compact && stamp}
      {/* center axis tick */}
      <line x1={W / 2} y1={rowY + blockH + 40} x2={W / 2} y2={rowY + blockH + 60} stroke={line} />
    </svg>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────

function Hero({ copy, variation }) {
  const isAtlas = variation === "atlas";
  const title = isAtlas ? copy.hero.titleA : copy.hero.titleB;

  return (
    <section id="s-hero" style={{ paddingTop: 56, paddingBottom: "var(--density-pad)" }}>
      <Container>
        {/* top run of meta */}
        <div className="row between center" style={{ paddingBottom: 28 }}>
          <Label>{copy.hero.eyebrow}</Label>
          <Label>{copy.located}</Label>
        </div>
        <HairlineStrong />

        {isAtlas ? (
          // ── Variation A: Atlas — diagram dominant, headline + meta below ──
          <div style={{ paddingTop: 40 }}>
            <div style={{
              padding: "32px 24px 8px",
              background: "color-mix(in oklab, var(--paper-2) 50%, transparent)",
              border: "1px solid var(--line)",
              position: "relative",
            }}>
              <div className="row between" style={{ marginBottom: 12 }}>
                <Label tone="marine">Drawing · System schematic</Label>
                <Label>fig. 01</Label>
              </div>
              <DrivetrainDiagram />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, paddingTop: 56 }}>
              <h1 className="h-display">
                {title[0]}<br />
                {title[1]}<br />
                <span style={{ color: "var(--marine)" }}>{title[2]}</span>
              </h1>
              <div className="col gap-6">
                <p className="body-lg">{copy.hero.lead}</p>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <Btn>{copy.cta}</Btn>
                  <Btn ghost>{copy.nav[1]}</Btn>
                </div>
                <dl className="spec" style={{ marginTop: 24 }}>
                  {copy.hero.meta.map(([k, v], i) => (
                    <React.Fragment key={i}><dt>{k}</dt><dd>{v}</dd></React.Fragment>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        ) : (
          // ── Variation B: Editorial — headline dominant, diagram below ──
          <div style={{ paddingTop: 80 }}>
            <h1 className="h-display" style={{ maxWidth: "16ch" }}>
              {title[0]}{" "}
              <span style={{ color: "var(--marine)" }}>{title[1]}</span>{" "}
              {title[2]}
            </h1>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, paddingTop: 72, alignItems: "end" }}>
              <p className="body-lg">{copy.hero.lead}</p>
              <div className="col gap-6" style={{ alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <Btn>{copy.cta}</Btn>
                  <Btn ghost>{copy.nav[1]}</Btn>
                </div>
                <dl className="spec" style={{ width: "100%", marginTop: 8 }}>
                  {copy.hero.meta.map(([k, v], i) => (
                    <React.Fragment key={i}><dt>{k}</dt><dd>{v}</dd></React.Fragment>
                  ))}
                </dl>
              </div>
            </div>

            <div style={{ marginTop: 96, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
              <div className="row between" style={{ marginBottom: 20 }}>
                <Label tone="marine">Drawing · Indicative system schematic</Label>
                <Label>fig. 01</Label>
              </div>
              <DrivetrainDiagram compact />
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

// ─── About ──────────────────────────────────────────────────────────────────

function About({ copy, id }) {
  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)" }}>
      <Container>
        <HairlineStrong />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 64, paddingTop: 32 }}>
          <Label tone="marine">{copy.about.lbl}</Label>
          <div className="col gap-8">
            <h2 className="h-section" style={{ maxWidth: "18ch" }}>{copy.about.title}</h2>
            <div className="col gap-6">
              {copy.about.body.map((p, i) => <p key={i} className="body-lg">{p}</p>)}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 12 }}>
              <span style={{ width: 28, height: 1, background: "var(--marine)" }} />
              <Label tone="marine">{copy.about.tagline}</Label>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

// ─── Services ───────────────────────────────────────────────────────────────

function Services({ copy, id }) {
  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)", background: "var(--paper-2)" }}>
      <Container>
        <HairlineStrong />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 48 }}>
          <Label tone="marine">{copy.services.lbl}</Label>
          <Label>03 / 03</Label>
        </div>

        <h2 className="h-section" style={{ maxWidth: "20ch", marginBottom: 64 }}>{copy.services.title}</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--line)" }}>
          {copy.services.items.map((s, i) => (
            <div key={i} style={{
              padding: "32px 28px 36px",
              borderRight: i < 2 ? "1px solid var(--line)" : "none",
              display: "flex", flexDirection: "column", gap: 20, minHeight: 460,
            }}>
              <div className="row between center">
                <Label tone="marine">{s.tag}</Label>
                <span style={{ fontFamily: "var(--mono)", fontSize: 11, color: "var(--muted)", letterSpacing: "0.1em" }}>· {s.n} ·</span>
              </div>
              <h3 className="h-sub" style={{ marginTop: 4 }}>{s.title}</h3>
              <p className="body" style={{ color: "var(--ink-2)" }}>{s.body}</p>
              <div style={{ flex: 1 }} />
              <dl className="spec">
                {s.specs.map(([k, v], j) => (
                  <React.Fragment key={j}><dt>{k}</dt><dd>{v}</dd></React.Fragment>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ─── Projects ───────────────────────────────────────────────────────────────

function Projects({ copy, id, variation }) {
  const isAtlas = variation === "atlas";

  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)" }}>
      <Container>
        <HairlineStrong />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 16 }}>
          <Label tone="marine">{copy.projects.lbl}</Label>
          <Label>archive · 2021 — present</Label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 48, marginBottom: 64, alignItems: "end" }}>
          <h2 className="h-section" style={{ maxWidth: "16ch" }}>{copy.projects.title}</h2>
          <p className="body" style={{ color: "var(--muted)" }}>{copy.projects.sub}</p>
        </div>

        {isAtlas ? (
          // Vertical cards — data-dense
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {copy.projects.items.map((p, i) => (
              <article key={i} style={{ border: "1px solid var(--line)", display: "flex", flexDirection: "column" }}>
                <Photo label={`vessel · ${p.hull}`} corner={p.n} height={260} style={{ borderTop: 0, borderLeft: 0, borderRight: 0 }} />
                <div style={{ padding: "20px 22px 26px", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div className="row between">
                    <Label tone="marine">{p.n}</Label>
                    <Label>{p.year}</Label>
                  </div>
                  <h3 className="h-sub" style={{ fontSize: 22 }}>{p.title}</h3>
                  <p className="body" style={{ fontSize: 14.5 }}>{p.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                    {p.stats.map(([k, v], j) => (
                      <div key={j} className="col" style={{ gap: 4 }}>
                        <span className="lbl" style={{ fontSize: 10 }}>{k}</span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 16, color: "var(--ink)" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          // Horizontal cards — wide
          <div style={{ display: "flex", flexDirection: "column", gap: 0, borderTop: "1px solid var(--line)" }}>
            {copy.projects.items.map((p, i) => (
              <article key={i} style={{
                display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 56,
                padding: "40px 0", borderBottom: "1px solid var(--line)",
                alignItems: "start",
              }}>
                <Photo label={`vessel · ${p.hull}`} corner={p.n} height={320} />
                <div className="col" style={{ gap: 20, paddingTop: 8 }}>
                  <div className="row between center">
                    <Label tone="marine">{p.n} · {p.year}</Label>
                    <Label>{p.hull}</Label>
                  </div>
                  <h3 className="h-sub" style={{ maxWidth: "22ch" }}>{p.title}</h3>
                  <p className="body-lg" style={{ maxWidth: "60ch" }}>{p.desc}</p>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, max-content)", gap: 48, paddingTop: 16, borderTop: "1px solid var(--line)", marginTop: 8 }}>
                    {p.stats.map(([k, v], j) => (
                      <div key={j} className="col" style={{ gap: 4 }}>
                        <span className="lbl">{k}</span>
                        <span style={{ fontFamily: "var(--mono)", fontSize: 22, color: "var(--ink)" }}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

// ─── Why Electric ───────────────────────────────────────────────────────────

function WhyElectric({ copy, id }) {
  return (
    <section id={id} style={{
      paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)",
      background: "var(--ink)", color: "var(--paper)",
    }}>
      <Container>
        <div className="hairline" style={{ background: "rgba(244,241,234,0.18)" }} />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 32 }}>
          <span className="lbl" style={{ color: "var(--marine-2)" }}>{copy.why.lbl}</span>
          <span className="lbl" style={{ color: "rgba(244,241,234,0.6)" }}>Position paper</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, marginBottom: 80 }}>
          <h2 className="h-section" style={{ maxWidth: "18ch", color: "var(--paper)" }}>{copy.why.title}</h2>
          <p className="body-lg" style={{ color: "rgba(244,241,234,0.78)" }}>{copy.why.body}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: "1px solid rgba(244,241,234,0.18)" }}>
          {copy.why.cards.map(([k, big, sub], i) => (
            <div key={i} style={{
              padding: "32px 24px 40px",
              borderRight: i < 3 ? "1px solid rgba(244,241,234,0.18)" : "none",
              display: "flex", flexDirection: "column", gap: 16,
            }}>
              <span className="lbl" style={{ color: "var(--marine-2)" }}>{k}</span>
              <div style={{ fontFamily: "var(--sans)", fontSize: "clamp(40px, 4vw, 56px)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--paper)" }}>{big}</div>
              <p className="body" style={{ color: "rgba(244,241,234,0.7)", fontSize: 14.5 }}>{sub}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ─── Testimonials ───────────────────────────────────────────────────────────

function Testimonials({ copy, id }) {
  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)" }}>
      <Container>
        <HairlineStrong />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 48 }}>
          <Label tone="marine">{copy.testimonials.lbl}</Label>
          <Label>03 entries</Label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--line)" }}>
          {copy.testimonials.items.map((t, i) => (
            <figure key={i} style={{
              margin: 0, padding: "36px 28px 32px",
              borderRight: i < 2 ? "1px solid var(--line)" : "none",
              display: "flex", flexDirection: "column", gap: 24, minHeight: 280,
            }}>
              <div style={{ fontFamily: "var(--serif)", fontSize: 42, lineHeight: 0.8, color: "var(--marine)" }}>“</div>
              <blockquote style={{ margin: 0, fontSize: 18, lineHeight: 1.45, color: "var(--ink)", letterSpacing: "-0.005em" }}>
                {t.quote}
              </blockquote>
              <div style={{ flex: 1 }} />
              <figcaption className="lbl">— {t.who}</figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

// ─── Location ───────────────────────────────────────────────────────────────

function Location({ copy, id }) {
  // simple line-drawn map of the western Med with a Palma marker.
  const Map = () => (
    <svg viewBox="0 0 800 420" width="100%" preserveAspectRatio="xMidYMid meet" aria-label="Western Mediterranean — Palma de Mallorca">
      {/* frame */}
      <rect x="0.5" y="0.5" width="799" height="419" fill="none" stroke="var(--line)" />
      {/* grid */}
      {Array.from({ length: 7 }, (_, i) => (
        <line key={"v" + i} x1={(i + 1) * 100} y1="0" x2={(i + 1) * 100} y2="420" stroke="var(--line)" />
      ))}
      {Array.from({ length: 3 }, (_, i) => (
        <line key={"h" + i} x1="0" y1={(i + 1) * 105} x2="800" y2={(i + 1) * 105} stroke="var(--line)" />
      ))}
      {/* abstract coastlines — simple polylines, just suggestive */}
      <path d="M40 80 L120 70 L200 90 L260 60 L320 80 L380 70 L420 100 L460 80 L520 110 L580 90 L640 120 L720 100 L770 130"
            fill="none" stroke="var(--ink-2)" strokeWidth="1.2" />
      <path d="M60 320 L140 310 L220 340 L300 320 L360 360 L440 340 L520 380 L600 360 L680 390 L760 380"
            fill="none" stroke="var(--ink-2)" strokeWidth="1.2" />
      {/* Balearics — small islands as ellipses */}
      <ellipse cx="350" cy="220" rx="46" ry="14" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
      <ellipse cx="430" cy="200" rx="28" ry="10" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
      <ellipse cx="295" cy="240" rx="22" ry="8" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
      {/* Palma marker */}
      <circle cx="338" cy="222" r="4" fill="var(--marine)" />
      <circle cx="338" cy="222" r="14" fill="none" stroke="var(--marine)" />
      <line x1="338" y1="222" x2="338" y2="160" stroke="var(--marine)" strokeDasharray="2 3" />
      <text x="338" y="150" textAnchor="middle" fontFamily="var(--mono)" fontSize="11" letterSpacing="1.4" fill="var(--marine)">
        PALMA · 39.57°N 2.65°E
      </text>
      {/* compass */}
      <g transform="translate(720,340)">
        <circle r="22" fill="none" stroke="var(--line-strong)" />
        <line x1="0" y1="-22" x2="0" y2="22" stroke="var(--line-strong)" />
        <line x1="-22" y1="0" x2="22" y2="0" stroke="var(--line-strong)" />
        <text x="0" y="-28" textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill="var(--muted)">N</text>
      </g>
      {/* scale */}
      <g transform="translate(40,400)">
        <line x1="0" y1="-6" x2="0" y2="0" stroke="var(--muted)" />
        <line x1="0" y1="-3" x2="120" y2="-3" stroke="var(--muted)" />
        <line x1="120" y1="-6" x2="120" y2="0" stroke="var(--muted)" />
        <text x="60" y="-10" textAnchor="middle" fontFamily="var(--mono)" fontSize="10" fill="var(--muted)">200 nm</text>
      </g>
    </svg>
  );

  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)", background: "var(--paper-2)" }}>
      <Container>
        <HairlineStrong />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 48 }}>
          <Label tone="marine">{copy.location.lbl}</Label>
          <Label>39.5696°N · 2.6502°E</Label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64, alignItems: "start" }}>
          <div className="col gap-8">
            <h2 className="h-section">{copy.location.title}</h2>
            <p className="body-lg">{copy.location.body}</p>
            <dl className="spec">
              {copy.location.address.map(([k, v], i) => (
                <React.Fragment key={i}><dt>{k}</dt><dd>{v}</dd></React.Fragment>
              ))}
            </dl>
          </div>
          <div style={{ background: "var(--paper)", border: "1px solid var(--line)", padding: 24 }}>
            <div className="row between" style={{ marginBottom: 12 }}>
              <Label tone="marine">Chart · WESTERN MED. — schematic</Label>
              <Label>fig. 02</Label>
            </div>
            <Map />
          </div>
        </div>
      </Container>
    </section>
  );
}

// ─── Contact ────────────────────────────────────────────────────────────────

function Contact({ copy, id }) {
  const [form, setForm] = useState({ vessel: "", length: "", year: "", use: "", notes: "" });
  const [sent, setSent] = useState(false);

  const Field = ({ k, label, type = "text", wide = false }) => (
    <label style={{
      display: "flex", flexDirection: "column", gap: 6,
      borderBottom: "1px solid var(--line-strong)", paddingBottom: 10,
      gridColumn: wide ? "1 / -1" : "auto",
    }}>
      <span className="lbl">{label}</span>
      <input
        type={type}
        value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        style={{
          appearance: "none", border: 0, background: "transparent",
          font: "inherit", color: "var(--ink)", padding: "4px 0",
          fontSize: 17, outline: "none",
        }}
      />
    </label>
  );

  return (
    <section id={id} style={{ paddingTop: "var(--density-pad)", paddingBottom: "var(--density-pad)" }}>
      <Container>
        <HairlineStrong />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 48 }}>
          <Label tone="marine">{copy.contact.lbl}</Label>
          <Label>response · ≤ 2 working days</Label>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 80, alignItems: "start" }}>
          <div className="col gap-8">
            <h2 className="h-section" style={{ maxWidth: "14ch" }}>{copy.contact.title}</h2>
            <p className="body-lg">{copy.contact.body}</p>
            <div className="col gap-3" style={{ paddingTop: 16, borderTop: "1px solid var(--line)" }}>
              <div className="row between" style={{ paddingTop: 16 }}>
                <Label>e-mail</Label>
                <span style={{ fontFamily: "var(--mono)", fontSize: 14, color: "var(--ink)" }}>{copy.contact.email}</span>
              </div>
              <div className="row between" style={{ paddingTop: 8 }}>
                <Label>tel.</Label>
                <span style={{ fontFamily: "var(--mono)", fontSize: 14, color: "var(--ink)" }}>{copy.contact.phone}</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            style={{
              background: "var(--paper-2)", border: "1px solid var(--line)",
              padding: 32, display: "grid", gridTemplateColumns: "1fr 1fr",
              gap: "24px 32px",
            }}
          >
            <Field k="vessel" label={copy.contact.form.vessel} wide />
            <Field k="length" label={copy.contact.form.length} />
            <Field k="year" label={copy.contact.form.year} />
            <Field k="use" label={copy.contact.form.use} wide />
            <Field k="notes" label={copy.contact.form.notes} wide />

            <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8 }}>
              <span className="lbl">{sent ? "✓ received · we will reply." : "form · CEL-FS-01"}</span>
              <Btn>{copy.contact.form.send}</Btn>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

// ─── Footer ─────────────────────────────────────────────────────────────────

function Footer({ copy }) {
  return (
    <footer style={{ background: "var(--ink)", color: "var(--paper)", paddingTop: 64, paddingBottom: 32 }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 48, paddingBottom: 56 }}>
          <div className="col gap-6">
            <div className="logo" style={{ color: "var(--paper)" }}>
              <div className="logo-mark" style={{ borderColor: "var(--paper)", color: "var(--paper)" }}>C</div>
              <div className="logo-word">Celeste <em style={{ color: "rgba(244,241,234,0.55)" }}>marine technologies</em></div>
            </div>
            <p className="body" style={{ color: "rgba(244,241,234,0.7)", maxWidth: "42ch", fontSize: 14.5 }}>{copy.footer.tag}</p>
            <span className="lbl" style={{ color: "var(--marine-2)" }}>{copy.footer.meta}</span>
          </div>
          {copy.footer.cols.map(([h, links], i) => (
            <div key={i} className="col gap-4">
              <span className="lbl" style={{ color: "var(--marine-2)" }}>{h}</span>
              {links.map((l, j) => (
                <a key={j} href="#" style={{ color: "rgba(244,241,234,0.82)", fontSize: 14.5 }}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="hairline" style={{ background: "rgba(244,241,234,0.18)" }} />
        <div className="row between" style={{ paddingTop: 24 }}>
          <span className="lbl" style={{ color: "rgba(244,241,234,0.55)" }}>{copy.footer.copy}</span>
          <span className="lbl" style={{ color: "rgba(244,241,234,0.55)" }}>v1.0 · drawing rev. 03</span>
        </div>
      </Container>
    </footer>
  );
}

Object.assign(window, {
  Nav, Hero, About, Services, Projects, WhyElectric,
  Testimonials, Location, Contact, Footer,
});
