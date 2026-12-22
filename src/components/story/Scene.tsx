/**
 * The object of the scroll story: a frameless browser window (+ a phone-width copy) that builds a
 * fictional client website. Purely illustrative, so it is aria-hidden; the headlines carry the meaning.
 * `state` renders a static step (stills, 404); without it, CSS shows step 1 and GSAP animates the rest.
 */
export type SceneStrings = {
  emptyUrl: string; url: string; brand: string;
  link1: string; link2: string; link3: string; link4: string;
  book: string; call: string; kicker: string; heading: string; text: string;
  card1: string; card2: string; card3: string;
  bookingTitle: string; day1: string; day2: string; day3: string; time: string; email: string; send: string;
  live: string; toastTitle: string; toastText: string; palette: string; mobileReady: string;
};

export const SCENE_KEYS: (keyof SceneStrings)[] = [
  "emptyUrl", "url", "brand", "link1", "link2", "link3", "link4", "book", "call", "kicker", "heading", "text",
  "card1", "card2", "card3", "bookingTitle", "day1", "day2", "day3", "time", "email", "send", "live",
  "toastTitle", "toastText", "palette", "mobileReady",
];

const r = (x: number, y: number, w: number, h: number, rx = 4) => ({ x, y, width: w, height: h, rx });

const WIDE_WIRE = [
  r(32, 20, 22, 22, 11), r(60, 26, 90, 10), r(440, 26, 250, 10), r(710, 20, 98, 22, 11),
  r(32, 92, 150, 8), r(32, 110, 330, 34), r(32, 150, 220, 34), r(32, 196, 300, 10), r(32, 212, 240, 10),
  r(32, 240, 90, 28, 14), r(130, 240, 70, 28, 14), r(472, 84, 336, 230, 12),
  r(32, 342, 250, 96, 10), r(294, 342, 250, 96, 10), r(556, 342, 252, 96, 10),
];
const NARROW_WIRE = [
  r(16, 18, 80, 12), r(208, 20, 16, 8, 2), r(16, 52, 200, 24), r(16, 80, 150, 24),
  r(16, 114, 190, 8), r(16, 126, 140, 8), r(16, 148, 84, 26, 13), r(16, 190, 208, 152, 10), r(16, 356, 208, 70, 10),
];

function Wire({ rects, cross, viewBox, id }: { rects: ReturnType<typeof r>[]; cross: [number, number, number, number]; viewBox: string; id: string }) {
  const [x, y, w, h] = cross;
  return (
    <svg className="wire" data-s={id} viewBox={viewBox} preserveAspectRatio="none" focusable="false">
      {rects.map((p, i) => (
        <rect key={i} {...p} pathLength={1} />
      ))}
      <line x1={x} y1={y} x2={x + w} y2={y + h} pathLength={1} />
      <line x1={x + w} y1={y} x2={x} y2={y + h} pathLength={1} />
    </svg>
  );
}

const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="#E6D9BF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export function Scene({ s, state, className }: { s: SceneStrings; state?: number; className?: string }) {
  return (
    <div className={`scene${className ? ` ${className}` : ""}`} data-state={state} aria-hidden="true">
      <div className="win" data-s="win">
        <div className="chrome">
          <i /><i /><i />
          <span className="url"><span data-s="url-a">{s.emptyUrl}</span><span data-s="url-b">{s.url}</span></span>
          <span className="live" data-s="live">{s.live}</span>
        </div>
        <div className="page">
          <span className="caret" data-s="caret" />
          <Wire id="wire" rects={WIDE_WIRE} cross={[472, 84, 336, 230]} viewBox="0 0 840 482" />
          <div className="dsn" data-s="design">
            <div className="d-nav" data-s="d-part">
              <span className="d-logo"><b />{s.brand}</span>
              <span className="d-links"><span>{s.link1}</span><span>{s.link2}</span><span>{s.link3}</span><span>{s.link4}</span></span>
              <span className="d-btn">{s.book}</span>
            </div>
            <div className="d-hero" data-s="d-part">
              <p className="d-kicker">{s.kicker}</p>
              <p className="d-h">{s.heading}</p>
              <p className="d-p">{s.text}</p>
              <div className="d-ctas"><span className="d-btn">{s.book}</span><span className="d-ghost">{s.call}</span></div>
            </div>
            <div className="d-img" data-s="d-img" />
            <div className="d-cards" data-s="d-part">
              {[s.card1, s.card2, s.card3].map((c) => (
                <div className="d-card" key={c}><i /><b>{c}</b><s /><s /></div>
              ))}
            </div>
          </div>
          <div className="book" data-s="book">
            <h4>{s.bookingTitle}</h4>
            <div className="chips">
              <span className="chip">{s.day1}</span>
              <span className="chip" data-s="chip-target">{s.day2}<span className="chip-on" data-s="chip-on">{s.day2}</span></span>
              <span className="chip">{s.day3}</span>
            </div>
            <div className="field">{s.time}</div>
            <div className="field">{s.email}</div>
            <div className="send">{s.send}</div>
          </div>
          <svg className="pointer" data-s="pointer" viewBox="0 0 18 22" focusable="false">
            <path d="M1.5 1.5v16l4.2-4 3 6.6 2.6-1.2-3-6.5h6z" fill="#1C1F17" stroke="#FBF7EE" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="nar" data-s="nar">
        <div className="chrome">
          <span className="url"><span data-s="n-url-a">{s.emptyUrl}</span><span data-s="n-url-b">{s.url}</span></span>
        </div>
        <div className="page">
          <span className="caret" data-s="n-caret" />
          <Wire id="n-wire" rects={NARROW_WIRE} cross={[16, 190, 208, 152]} viewBox="0 0 240 450" />
          <div className="n-dsn" data-s="n-design">
            <div className="n-top" data-s="n-part"><span className="d-logo"><b />{s.brand}</span><span className="n-burger" /></div>
            <p className="n-h" data-s="n-part">{s.heading}</p>
            <p className="n-p" data-s="n-part">{s.text}</p>
            <span className="d-btn" data-s="n-part">{s.book}</span>
            <div className="n-img" data-s="n-part" />
          </div>
          <div className="n-sheet" data-s="n-sheet">
            <h4>{s.bookingTitle}</h4>
            <div className="chips">
              <span className="chip">{s.day1}</span>
              <span className="chip">{s.day2}<span className="chip-on" data-s="n-chip-on">{s.day2}</span></span>
              <span className="chip">{s.day3}</span>
            </div>
            <div className="send">{s.send}</div>
          </div>
        </div>
      </div>

      <div className="toast" data-s="toast">
        <span className="toast-icon"><Check /></span>
        <span><b>{s.toastTitle}</b><span>{s.toastText}</span></span>
      </div>
      <div className="frag" data-s="frag-palette">
        <span className="sw" style={{ background: "#2F4A2C" }} />
        <span className="sw" style={{ background: "#A8B88A" }} />
        <span className="sw" style={{ background: "#E6D9BF" }} />
        {s.palette}
      </div>
      <div className="frag frag-type" data-s="frag-type">Aa</div>
      <div className="frag" data-s="frag-mobile">✓ {s.mobileReady}</div>
    </div>
  );
}
