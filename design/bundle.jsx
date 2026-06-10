
// ─── tweaks-panel.jsx ─────────────────────────

// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null
      ? keyOrEdits : { [keyOrEdits]: val };
    setValues((prev) => ({ ...prev, ...edits }));
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', { detail: edits }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({ title = 'Tweaks', children }) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({ x: 16, y: 16 });
  const PAD = 16;

  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth, h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y)),
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);

  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);

  React.useEffect(() => {
    const onMsg = (e) => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);
      else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*');
  };

  const onDragStart = (e) => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX, sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = (ev) => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy),
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  if (!open) return null;
  return (
    <>
      <style>{__TWEAKS_STYLE}</style>
      <div ref={dragRef} className="twk-panel" data-omelette-chrome=""
           style={{ right: offsetRef.current.x, bottom: offsetRef.current.y }}>
        <div className="twk-hd" onMouseDown={onDragStart}>
          <b>{title}</b>
          <button className="twk-x" aria-label="Close tweaks"
                  onMouseDown={(e) => e.stopPropagation()}
                  onClick={dismiss}>✕</button>
        </div>
        <div className="twk-body">
          {children}
        </div>
      </div>
    </>
  );
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({ label, children }) {
  return (
    <>
      <div className="twk-sect">{label}</div>
      {children}
    </>
  );
}

function TweakRow({ label, value, children, inline = false }) {
  return (
    <div className={inline ? 'twk-row twk-row-h' : 'twk-row'}>
      <div className="twk-lbl">
        <span>{label}</span>
        {value != null && <span className="twk-val">{value}</span>}
      </div>
      {children}
    </div>
  );
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({ label, value, min = 0, max = 100, step = 1, unit = '', onChange }) {
  return (
    <TweakRow label={label} value={`${value}${unit}`}>
      <input type="range" className="twk-slider" min={min} max={max} step={step}
             value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </TweakRow>
  );
}

function TweakToggle({ label, value, onChange }) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl"><span>{label}</span></div>
      <button type="button" className="twk-toggle" data-on={value ? '1' : '0'}
              role="switch" aria-checked={!!value}
              onClick={() => onChange(!value)}><i /></button>
    </div>
  );
}

function TweakRadio({ label, value, options, onChange }) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = (o) => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({ 2: 16, 3: 10 }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = (s) => {
      const m = options.find((o) => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return <TweakSelect label={label} value={value} options={options}
                        onChange={(s) => onChange(resolve(s))} />;
  }
  const opts = options.map((o) => (typeof o === 'object' ? o : { value: o, label: o }));
  const idx = Math.max(0, opts.findIndex((o) => o.value === value));
  const n = opts.length;

  const segAt = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor(((clientX - r.left - 2) / inner) * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };

  const onPointerDown = (e) => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = (ev) => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <TweakRow label={label}>
      <div ref={trackRef} role="radiogroup" onPointerDown={onPointerDown}
           className={dragging ? 'twk-seg dragging' : 'twk-seg'}>
        <div className="twk-seg-thumb"
             style={{ left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
                      width: `calc((100% - 4px) / ${n})` }} />
        {opts.map((o) => (
          <button key={o.value} type="button" role="radio" aria-checked={o.value === value}>
            {o.label}
          </button>
        ))}
      </div>
    </TweakRow>
  );
}

function TweakSelect({ label, value, options, onChange }) {
  return (
    <TweakRow label={label}>
      <select className="twk-field" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => {
          const v = typeof o === 'object' ? o.value : o;
          const l = typeof o === 'object' ? o.label : o;
          return <option key={v} value={v}>{l}</option>;
        })}
      </select>
    </TweakRow>
  );
}

function TweakText({ label, value, placeholder, onChange }) {
  return (
    <TweakRow label={label}>
      <input className="twk-field" type="text" value={value} placeholder={placeholder}
             onChange={(e) => onChange(e.target.value)} />
    </TweakRow>
  );
}

function TweakNumber({ label, value, min, max, step = 1, unit = '', onChange }) {
  const clamp = (n) => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({ x: 0, val: 0 });
  const onScrubStart = (e) => {
    e.preventDefault();
    startRef.current = { x: e.clientX, val: value };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = (ev) => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return (
    <div className="twk-num">
      <span className="twk-num-lbl" onPointerDown={onScrubStart}>{label}</span>
      <input type="number" value={value} min={min} max={max} step={step}
             onChange={(e) => onChange(clamp(Number(e.target.value)))} />
      {unit && <span className="twk-num-unit">{unit}</span>}
    </div>
  );
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}

const __TwkCheck = ({ light }) => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7.2 5.8 10 11 4.2" fill="none" strokeWidth="2.2"
          strokeLinecap="round" strokeLinejoin="round"
          stroke={light ? 'rgba(0,0,0,.78)' : '#fff'} />
  </svg>
);

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({ label, value, options, onChange }) {
  if (!options || !options.length) {
    return (
      <div className="twk-row twk-row-h">
        <div className="twk-lbl"><span>{label}</span></div>
        <input type="color" className="twk-swatch" value={value}
               onChange={(e) => onChange(e.target.value)} />
      </div>
    );
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = (o) => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return (
    <TweakRow label={label}>
      <div className="twk-chips" role="radiogroup">
        {options.map((o, i) => {
          const colors = Array.isArray(o) ? o : [o];
          const [hero, ...rest] = colors;
          const sup = rest.slice(0, 4);
          const on = key(o) === cur;
          return (
            <button key={i} type="button" className="twk-chip" role="radio"
                    aria-checked={on} data-on={on ? '1' : '0'}
                    aria-label={colors.join(', ')} title={colors.join(' · ')}
                    style={{ background: hero }}
                    onClick={() => onChange(o)}>
              {sup.length > 0 && (
                <span>
                  {sup.map((c, j) => <i key={j} style={{ background: c }} />)}
                </span>
              )}
              {on && <__TwkCheck light={__twkIsLight(hero)} />}
            </button>
          );
        })}
      </div>
    </TweakRow>
  );
}

function TweakButton({ label, onClick, secondary = false }) {
  return (
    <button type="button" className={secondary ? 'twk-btn secondary' : 'twk-btn'}
            onClick={onClick}>{label}</button>
  );
}

Object.assign(window, {
  useTweaks, TweaksPanel, TweakSection, TweakRow,
  TweakSlider, TweakToggle, TweakRadio, TweakSelect,
  TweakText, TweakNumber, TweakColor, TweakButton,
});

// ─── copy.jsx ─────────────────────────
// copy.jsx — EN / ES strings for Celeste Marine homepage

const COPY = {
  en: {
    nav: ["About", "Services", "Why Electric", "Contact"],
    cta: "Request a feasibility study",
    ctaShort: "Get a quote",
    located: "Palma de Mallorca · Balearic Islands",
    hero: {
      eyebrow: "Marine electric propulsion · Lithium battery systems · Refits",
      titleA: ["Quietly", "powered", "voyages."],
      titleB: ["Creating a more", "sustainable", "yachting experience."],
      lead: "Celeste Marine Technologies is an engineering consultancy converting classic and contemporary vessels to electric and hybrid propulsion. We specify drivetrains, design lithium battery systems and supervise refits from first survey to sea trials.",
      meta: [
        ["VESSELS", "8 – 35 m"],
        ["RANGE", "Sail, motor, classic"],
        ["BASED", "Palma de Mallorca"],
      ],
    },
    about: {
      lbl: "§01 — Practice",
      title: "An engineering practice for vessels that want a second, quieter life.",
      body: [
        "We are an independent consultancy. We do not sell motors or batteries; we specify them. Owners, yards and brokers retain us when a refit needs to be done properly the first time — from heritage sailing yachts to working day-charter boats.",
        "Every project begins with a written feasibility study: weight, balance, range, charging strategy, class implications. Only then do we touch the boat.",
      ],
      tagline: "Independent · Vendor-agnostic · Class-aware",
    },
    services: {
      lbl: "§02 — Services",
      title: "Three disciplines, one drivetrain.",
      items: [
        {
          n: "01",
          tag: "Propulsion",
          title: "Electric & hybrid propulsion",
          body: "Motor selection and integration for inboard, saildrive and pod configurations. Regenerative drag under sail, controlled by the same throttle the captain already knows.",
          specs: [
            ["Power", "5 – 250 kW"],
            ["Topology", "Series · Parallel · Pure-EV"],
            ["Regen", "Sail + tide"],
          ],
        },
        {
          n: "02",
          tag: "Energy",
          title: "Lithium battery systems",
          body: "LFP and NMC packs engineered to marine class: IMO MSC.1/Circ.1647, BV NR320, custom BMS topology, thermal runaway containment, DC bus design.",
          specs: [
            ["Chemistry", "LFP · NMC"],
            ["Capacity", "10 – 600 kWh"],
            ["Class", "BV · RINA · LR"],
          ],
        },
        {
          n: "03",
          tag: "Conversions",
          title: "Conversions",
          body: "Full project management for diesel-to-electric conversions: structural survey, weight study, owner liaison, yard tendering, sea trials, handover and a year of post-handover support.",
          specs: [
            ["Duration", "4 – 14 months"],
            ["Yards", "Palma · Barcelona · Genova"],
            ["Handover", "Sea-trial + 12 mo"],
          ],
        },
      ],
    },
    projects: {
      lbl: "§03 — Selected work",
      title: "Six commissions on the water.",
      sub: "Names withheld at owners' request; full case files available on signed NDA.",
      items: [
        {
          n: "A·24",
          year: "2024",
          hull: "Sailing yacht · 18.4 m · 1978",
          title: "Sparkman & Stephens ketch — full diesel removal",
          desc: "120 kWh LFP pack, twin 30 kW shaft motors with regeneration. Owner reports 6.2 kt under power, silent at anchor for 36 hours.",
          stats: [["Range", "42 nm @ 5kt"], ["Pack", "120 kWh"], ["Saved", "1.1 t"]],
        },
        {
          n: "B·24",
          year: "2024",
          hull: "Day-charter cat · 14 m · 2019",
          title: "Hybrid retrofit, Bay of Palma",
          desc: "Parallel hybrid retrofit retaining existing twin diesels. 80 kWh assist pack, shore charge in 4 hours, fuel use down 58% on a typical charter day.",
          stats: [["Fuel −", "58 %"], ["Assist", "2 × 40 kW"], ["Charge", "4 h shore"]],
        },
        {
          n: "C·23",
          year: "2023",
          hull: "Motor yacht · 22 m · 1965",
          title: "Pure-electric pilot, Mediterranean coastal cruising",
          desc: "Class-A pleasure vessel converted to series hybrid with 240 kWh LFP and 60 kW range-extending genset. Quiet harbour entry, full diesel-free overnighting.",
          stats: [["Pack", "240 kWh"], ["Genset", "60 kW LFP-charge"], ["Class", "BV pleasure"]],
        },
      ],
    },
    why: {
      lbl: "§04 — Why electric",
      title: "Quieter water, lower cost of ownership, future-proof berths.",
      body: "Charter regulations across the western Mediterranean are tightening. Marine protected areas — Cabrera, Port-Cros, the Aeolian islands — already restrict combustion entry. Electric and hybrid drivetrains are no longer an aesthetic choice; they are an access strategy.",
      cards: [
        ["Operational cost", "−35 %", "vs equivalent diesel, over a five-year horizon"],
        ["Onboard noise", "< 45 dB", "at hull, under power — quieter than a fridge"],
        ["Maintenance hours", "−70 %", "no oil, no filters, no exhaust"],
        ["Resale", "+ value", "buyers increasingly screen for drivetrain"],
      ],
    },
    testimonials: {
      lbl: "§05 — Notes from owners",
      items: [
        {
          quote: "We hired Celeste expecting a sales pitch and got an engineering report. The refit ran two weeks under tender estimate.",
          who: "Owner, S&S ketch · Palma",
        },
        {
          quote: "The battery layout passed Bureau Veritas first time. Anyone who has tried this knows what that means.",
          who: "Project manager, Astilleros de Mallorca",
        },
        {
          quote: "Three days out of Cabrera, no diesel, no compromise. The boat sails better than it did with the old engine in.",
          who: "Owner, 14 m hybrid catamaran",
        },
      ],
    },
    location: {
      lbl: "§06 — Where we are",
      title: "Based in Palma. On the water of the western Mediterranean.",
      body: "We work across the Balearics, the eastern Spanish mainland, the south of France and the Ligurian coast — wherever the yards and the survey schedules take us. No permanent office; we meet on board, at the yard, or at the captain's table.",
      address: [
        ["Port", "Palma de Mallorca"],
        ["Reach", "Balearics · Côte d'Azur · Liguria"],
        ["Hours", "Tue – Fri · 09 – 18 CET"],
      ],
    },
    contact: {
      lbl: "§07 — Engage",
      title: "Start with a feasibility study.",
      body: "Tell us about the vessel. We will reply within two working days with a one-page response: whether the conversion is worth pursuing, what it will cost to investigate properly, and what we would do first.",
      form: {
        vessel: "Vessel name or class",
        length: "LOA (m)",
        year: "Year built",
        use: "Intended use",
        notes: "Anything else we should know",
        send: "Send to Celeste",
      },
      email: "studio@celestemarine.tech",
      phone: "+34 ··· ··· ···",
    },
    footer: {
      tag: "Celeste Marine Technologies S.L. — engineering consultancy for marine electric and hybrid propulsion.",
      cols: [
        ["Practice", ["About", "Services", "Why electric", "Selected work"]],
        ["Engage", ["Feasibility study", "Press", "Careers", "Contact"]],
        ["Legal", ["Privacy", "Terms", "Imprint"]],
      ],
      meta: "Palma de Mallorca · Balearic Islands · Spain",
      copy: "© 2024 — 2026 Celeste Marine Technologies S.L.",
    },
  },
  es: {
    nav: ["Estudio", "Servicios", "Por qué eléctrico", "Contacto"],
    cta: "Solicitar estudio de viabilidad",
    ctaShort: "Pedir presupuesto",
    located: "Palma de Mallorca · Islas Baleares",
    hero: {
      eyebrow: "Propulsión eléctrica marina · Sistemas de baterías de litio · Refits",
      titleA: ["Travesías", "silenciosas,", "eléctricas."],
      titleB: ["Creando una", "experiencia náutica", "más sostenible."],
      lead: "Celeste Marine Technologies es una consultoría de ingeniería que convierte embarcaciones clásicas y contemporáneas a propulsión eléctrica e híbrida. Especificamos sistemas, diseñamos packs de litio y supervisamos refits desde el primer informe hasta las pruebas de mar.",
      meta: [
        ["ESLORA", "8 – 35 m"],
        ["TIPOS", "Vela, motor, clásicos"],
        ["BASE", "Palma de Mallorca"],
      ],
    },
    about: {
      lbl: "§01 — Estudio",
      title: "Una práctica de ingeniería para embarcaciones que merecen una segunda vida, más silenciosa.",
      body: [
        "Somos una consultoría independiente. No vendemos motores ni baterías: los especificamos. Armadores, astilleros y brókers nos contratan cuando un refit hay que hacerlo bien a la primera — de veleros clásicos a barcos de chárter diario.",
        "Cada proyecto empieza por un estudio de viabilidad por escrito: peso, balance, autonomía, estrategia de carga, implicaciones de clase. Solo entonces tocamos el barco.",
      ],
      tagline: "Independiente · Sin marca · Conformidad de clase",
    },
    services: {
      lbl: "§02 — Servicios",
      title: "Tres disciplinas, una cadena de propulsión.",
      items: [
        {
          n: "01",
          tag: "Propulsión",
          title: "Propulsión eléctrica e híbrida",
          body: "Selección e integración de motores para configuraciones inboard, saildrive y pod. Regeneración a vela controlada con el mismo mando que conoce el patrón.",
          specs: [
            ["Potencia", "5 – 250 kW"],
            ["Topología", "Serie · Paralelo · 100 % EV"],
            ["Regen.", "Vela + corriente"],
          ],
        },
        {
          n: "02",
          tag: "Energía",
          title: "Sistemas de baterías de litio",
          body: "Packs LFP y NMC diseñados a normativa marina: IMO MSC.1/Circ.1647, BV NR320, BMS a medida, contención de fuga térmica, diseño de bus DC.",
          specs: [
            ["Química", "LFP · NMC"],
            ["Capacidad", "10 – 600 kWh"],
            ["Clase", "BV · RINA · LR"],
          ],
        },
        {
          n: "03",
          tag: "Conversiones",
          title: "Conversiones",
          body: "Gestión integral de conversiones diésel-eléctrico: inspección estructural, estudio de pesos, licitación de astillero, pruebas de mar, entrega y un año de soporte posterior.",
          specs: [
            ["Duración", "4 – 14 meses"],
            ["Astilleros", "Palma · Barcelona · Génova"],
            ["Entrega", "Pruebas + 12 m."],
          ],
        },
      ],
    },
    projects: {
      lbl: "§03 — Trabajos seleccionados",
      title: "Seis encargos en el agua.",
      sub: "Nombres reservados a petición de los armadores; expedientes completos bajo NDA.",
      items: [
        {
          n: "A·24",
          year: "2024",
          hull: "Velero · 18,4 m · 1978",
          title: "Ketch Sparkman & Stephens — eliminación total del diésel",
          desc: "Pack LFP de 120 kWh, dos motores de eje de 30 kW con regeneración. El armador reporta 6,2 nudos a motor, 36 horas en silencio fondeado.",
          stats: [["Autonomía", "42 mn @ 5kn"], ["Pack", "120 kWh"], ["Ahorro", "1,1 t"]],
        },
        {
          n: "B·24",
          year: "2024",
          hull: "Cat. chárter · 14 m · 2019",
          title: "Retrofit híbrido, Bahía de Palma",
          desc: "Híbrido en paralelo manteniendo los dos diésel existentes. Pack de asistencia de 80 kWh, carga a tierra en 4 horas, −58 % de consumo en chárter típico.",
          stats: [["Consumo −", "58 %"], ["Asist.", "2 × 40 kW"], ["Carga", "4 h muelle"]],
        },
        {
          n: "C·23",
          year: "2023",
          hull: "Motor · 22 m · 1965",
          title: "Piloto 100 % eléctrico, cabotaje mediterráneo",
          desc: "Embarcación clase A convertida a híbrido serie con 240 kWh LFP y grupo de 60 kW como range-extender. Entrada silenciosa a puerto, noches sin diésel.",
          stats: [["Pack", "240 kWh"], ["Grupo", "60 kW"], ["Clase", "BV recreo"]],
        },
      ],
    },
    why: {
      lbl: "§04 — Por qué eléctrico",
      title: "Aguas más silenciosas, menor coste de propiedad, amarres a prueba de futuro.",
      body: "La regulación del chárter en el Mediterráneo occidental se está endureciendo. Áreas marinas protegidas — Cabrera, Port-Cros, las Eolias — ya restringen la entrada de motores de combustión. Eléctrico e híbrido dejan de ser una opción estética: son una estrategia de acceso.",
      cards: [
        ["Coste operativo", "−35 %", "frente a un diésel equivalente, a cinco años"],
        ["Ruido a bordo", "< 45 dB", "en casco, a motor — más silencioso que una nevera"],
        ["Mantenimiento", "−70 %", "sin aceite, sin filtros, sin escape"],
        ["Reventa", "+ valor", "los compradores ya filtran por propulsión"],
      ],
    },
    testimonials: {
      lbl: "§05 — Notas de armadores",
      items: [
        {
          quote: "Esperábamos un pitch comercial y recibimos un informe de ingeniería. El refit acabó dos semanas por debajo del presupuesto.",
          who: "Armador, ketch S&S · Palma",
        },
        {
          quote: "El plano de baterías pasó Bureau Veritas a la primera. Quien lo ha intentado sabe lo que eso significa.",
          who: "Jefe de proyecto, Astilleros de Mallorca",
        },
        {
          quote: "Tres días saliendo de Cabrera, sin diésel, sin renuncias. El barco navega mejor que con el motor antiguo dentro.",
          who: "Armador, catamarán híbrido 14 m",
        },
      ],
    },
    location: {
      lbl: "§06 — Dónde estamos",
      title: "Base en Palma. Sobre las aguas del Mediterráneo occidental.",
      body: "Trabajamos en Baleares, levante peninsular, Costa Azul y costa de Liguria — donde nos llevan los astilleros y los calendarios de inspección. Sin oficina permanente; nos vemos a bordo, en el astillero o en la mesa del patrón.",
      address: [
        ["Puerto", "Palma de Mallorca"],
        ["Alcance", "Baleares · Costa Azul · Liguria"],
        ["Horario", "Mar – Vie · 09 – 18 CET"],
      ],
    },
    contact: {
      lbl: "§07 — Contacto",
      title: "Empieza por un estudio de viabilidad.",
      body: "Háblanos de la embarcación. Te contestamos en dos días laborables con una respuesta de una página: si la conversión merece la pena, qué cuesta investigarla bien y por dónde empezaríamos.",
      form: {
        vessel: "Nombre o tipo de embarcación",
        length: "Eslora (m)",
        year: "Año de construcción",
        use: "Uso previsto",
        notes: "Algo más que debamos saber",
        send: "Enviar a Celeste",
      },
      email: "estudio@celestemarine.tech",
      phone: "+34 ··· ··· ···",
    },
    footer: {
      tag: "Celeste Marine Technologies S.L. — consultoría de ingeniería para propulsión marina eléctrica e híbrida.",
      cols: [
        ["Estudio", ["Nosotros", "Servicios", "Por qué eléctrico", "Trabajos"]],
        ["Contacto", ["Estudio de viabilidad", "Prensa", "Trabajo", "Contacto"]],
        ["Legal", ["Privacidad", "Términos", "Aviso legal"]],
      ],
      meta: "Palma de Mallorca · Islas Baleares · España",
      copy: "© 2024 — 2026 Celeste Marine Technologies S.L.",
    },
  },
};

window.COPY = COPY;

// ─── sections.jsx ─────────────────────────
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
      background: "var(--slab-bg)", color: "var(--slab-fg)",
    }}>
      <Container>
        <div className="hairline" style={{ background: "var(--slab-line)" }} />
        <div className="row between" style={{ paddingTop: 32, paddingBottom: 32 }}>
          <span className="lbl" style={{ color: "var(--slab-accent)" }}>{copy.why.lbl}</span>
          <span className="lbl" style={{ color: "var(--slab-muted)" }}>Position paper</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 64, marginBottom: 80 }}>
          <h2 className="h-section" style={{ maxWidth: "18ch", color: "var(--slab-fg)" }}>{copy.why.title}</h2>
          <p className="body-lg" style={{ color: "var(--slab-muted)" }}>{copy.why.body}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: "1px solid var(--slab-line)" }}>
          {copy.why.cards.map(([k, big, sub], i) => (
            <div key={i} style={{
              padding: "32px 24px 40px",
              borderRight: i < 3 ? "1px solid var(--slab-line)" : "none",
              display: "flex", flexDirection: "column", gap: 16,
            }}>
              <span className="lbl" style={{ color: "var(--slab-accent)" }}>{k}</span>
              <div style={{ fontFamily: "var(--sans)", fontSize: "clamp(40px, 4vw, 56px)", fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1, color: "var(--slab-fg)" }}>{big}</div>
              <p className="body" style={{ color: "var(--slab-muted)", fontSize: 14.5 }}>{sub}</p>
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
              <Label tone="marine">Chart · Western Mediterranean</Label>
              <Label>fig. 02</Label>
            </div>
            <image-slot
              id="loc-map"
              shape="rect"
              placeholder="Drop a satellite / chart image of the western Mediterranean & Balearic Islands"
              style={{
                display: "block",
                width: "100%",
                aspectRatio: "800 / 420",
                background: "#e8edf3",
                color: "rgba(10, 31, 61, 0.7)",
              }}
            ></image-slot>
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
    <footer style={{ background: "var(--slab-bg)", color: "var(--slab-fg)", paddingTop: 64, paddingBottom: 32 }}>
      <Container>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: 48, paddingBottom: 56 }}>
          <div className="col gap-6">
            <div className="logo" style={{ color: "var(--slab-fg)" }}>
              <div className="logo-mark" style={{ borderColor: "var(--slab-fg)", color: "var(--slab-fg)" }}>C</div>
              <div className="logo-word">Celeste <em style={{ color: "var(--slab-muted)" }}>marine technologies</em></div>
            </div>
            <p className="body" style={{ color: "var(--slab-muted)", maxWidth: "42ch", fontSize: 14.5 }}>{copy.footer.tag}</p>
            <span className="lbl" style={{ color: "var(--slab-accent)" }}>{copy.footer.meta}</span>
          </div>
          {copy.footer.cols.map(([h, links], i) => (
            <div key={i} className="col gap-4">
              <span className="lbl" style={{ color: "var(--slab-accent)" }}>{h}</span>
              {links.map((l, j) => (
                <a key={j} href="#" style={{ color: "var(--slab-fg)", fontSize: 14.5, opacity: 0.85 }}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="hairline" style={{ background: "var(--slab-line)" }} />
        <div className="row between" style={{ paddingTop: 24 }}>
          <span className="lbl" style={{ color: "var(--slab-muted)" }}>{copy.footer.copy}</span>
          <span className="lbl" style={{ color: "var(--slab-muted)" }}>v1.0 · drawing rev. 03</span>
        </div>
      </Container>
    </footer>
  );
}

Object.assign(window, {
  Nav, Hero, About, Services, Projects, WhyElectric,
  Testimonials, Location, Contact, Footer,
});

// ─── app.jsx ─────────────────────────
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
        <WhyElectric copy={copy} id="s2" />
        <Location copy={copy} id="s-loc" />
        <Contact copy={copy} id="s3" />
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

