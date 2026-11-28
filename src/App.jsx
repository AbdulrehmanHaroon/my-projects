import { useState, useEffect, useRef } from "react";

/* ───────── EDIT EVERYTHING HERE ───────── */
export const CONFIG = {
  bride: "Rukhsana Haroon",
  groom: "Ibrar Zahoor",
  brideParents: "Daughter of Mr. & Mrs. Haroon",
  groomParents: "Son of Mr. & Mrs. Zahoor",
  weddingDate: "2026-12-26T18:00:00", // local time
  displayDate: "Saturday, the Twenty-Sixth of December, 2026",
  events: [
    {
      title: "Mehndi",
      date: "Friday, 25 December 2026",
      time: "6:00 PM",
      venue: "Muhammad Rasheed House",
      address: "House no.232 Sector 1 Block D1, Umerchowk Lahore",
      motif: "✿",
    },
    {
      title: "Barat",
      date: "Saturday, 26 December 2026",
      time: "1:00 PM",
      venue: "Grace Fort Event Complex",
      address: "18, near Hamdard chowk Township, Twp Commercial Area",
      motif: "❖",
    },
    {
      title: "Walima",
      date: "Sunday, 27 December 2026",
      time: "7:30 PM",
      venue: "The Pearl Ballroom",
      address: "5 Harbour Road, Amsterdam",
      motif: "❦",
    },
  ],
  mainVenue: {
    name: "Grace Fort Event Complex",
    address: "18, near Hamdard chowk Township, Twp Commercial Area",
    note: "Parking is available in front of hall.",
  },
  closing: "With love and gratitude, the families of Rukhsana & Ibrar",
};

const initials = `${CONFIG.bride[0]}${CONFIG.groom[0]}`;
const mapsUrl = (v, a) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${v}, ${a}`)}`;

const guestName = () =>
  typeof window === "undefined"
    ? ""
    : (new URLSearchParams(window.location.search).get("guest") || "").slice(
        0,
        60,
      );

/* ───────── Small pieces ───────── */
const PETALS = Array.from({ length: 16 }, (_, i) => ({
  l: (i * 61) % 100,
  d: 9 + ((i * 7) % 8),
  w: (i * 1.3) % 9,
  s: 10 + ((i * 5) % 12),
}));
const Petals = () => (
  <div className="petals" aria-hidden="true">
    {PETALS.map((p, i) => (
      <i
        key={i}
        style={{
          left: `${p.l}%`,
          width: p.s,
          height: p.s * 1.4,
          animationDuration: `${p.d}s`,
          animationDelay: `${p.w}s`,
        }}
      />
    ))}
  </div>
);
const Floral = ({ flip, className = "" }) => (
  <svg
    className={`floral ${className}`}
    style={flip ? { transform: "scaleX(-1)" } : null}
    viewBox="0 0 120 120"
    aria-hidden="true"
  >
    <g fill="none" strokeLinecap="round">
      <path d="M8 112C28 80 40 54 70 30" stroke="#7f9275" strokeWidth="1.4" />
      {[
        [30, 86],
        [44, 66],
        [58, 46],
      ].map(([x, y], i) => (
        <ellipse
          key={i}
          cx={x + 8}
          cy={y - 4}
          rx="11"
          ry="4.5"
          transform={`rotate(-40 ${x + 8} ${y - 4})`}
          fill="#a9b99b"
          stroke="#7f9275"
          strokeWidth=".8"
        />
      ))}
      <g transform="translate(78 26)">
        {[0, 72, 144, 216, 288].map((r) => (
          <ellipse
            key={r}
            cx="0"
            cy="-10"
            rx="6"
            ry="11"
            transform={`rotate(${r})`}
            fill="#f6e9e0"
            stroke="#c9a867"
            strokeWidth=".9"
          />
        ))}
        <circle r="4" fill="#c9a867" />
      </g>
    </g>
  </svg>
);

const Divider = () => (
  <div className="divider" aria-hidden="true">
    <span />
    <i>❖</i>
    <span />
  </div>
);

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}
const Section = ({ id, children, className = "" }) => {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={`sec reveal ${className}`}>
      {children}
    </section>
  );
};

function Countdown() {
  const target = new Date(CONFIG.weddingDate).getTime();
  const calc = () => Math.max(0, target - Date.now());
  const [ms, setMs] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setMs(calc()), 1000);
    return () => clearInterval(t);
  }, []); // eslint-disable-line
  if (Number.isNaN(target))
    return <p className="muted">Please set a valid weddingDate in CONFIG.</p>;
  if (ms === 0)
    return (
      <p className="script big" role="status">
        The celebration has begun. Thank you for being part of it.
      </p>
    );
  const s = Math.floor(ms / 1000);
  const parts = [
    ["Days", Math.floor(s / 86400)],
    ["Hours", Math.floor(s / 3600) % 24],
    ["Minutes", Math.floor(s / 60) % 60],
    ["Seconds", s % 60],
  ];
  return (
    <div className="count" role="timer" aria-label="Time until the wedding">
      {parts.map(([l, v], i) => (
        <div key={l} className="cu">
          <b>{String(v).padStart(2, "0")}</b>
          <small>{l}</small>
          {i < 3 && <em aria-hidden="true">|</em>}
        </div>
      ))}
    </div>
  );
}

const Monogram = ({ wax }) => {
  const c = wax ? "#f0d98c" : "#b8934a";
  const f = "'Pinyon Script', cursive";
  return (
    <svg
      viewBox="0 0 100 100"
      className={wax ? "mg-svg" : "mono-svg"}
      role={wax ? undefined : "img"}
      aria-hidden={wax ? "true" : undefined}
      aria-label={wax ? undefined : `Monogram ${initials}`}
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={c}
        strokeWidth="1.7"
        strokeDasharray="0 3.6"
        strokeLinecap="round"
      />
      <circle cx="50" cy="50" r="38" fill="none" stroke={c} strokeWidth=".7" />
      <path d="M50 17l3 4-3 4-3-4z" fill={c} />
      <text
        x="39"
        y="65"
        fontSize="52"
        fill={c}
        fontFamily={f}
        textAnchor="middle"
      >
        {CONFIG.bride[0]}
      </text>
      <text
        x="63"
        y="71"
        fontSize="44"
        fill={c}
        fillOpacity=".92"
        fontFamily={f}
        textAnchor="middle"
      >
        {CONFIG.groom[0]}
      </text>
      <path
        d="M27 81Q50 90 73 81"
        fill="none"
        stroke={c}
        strokeWidth=".8"
        strokeLinecap="round"
      />
      <circle cx="24" cy="78" r="1.2" fill={c} />
      <circle cx="76" cy="78" r="1.2" fill={c} />
    </svg>
  );
};

/* ───────── Opening cover: Mughal arch doors ───────── */
const SPARKS = Array.from({ length: 16 }, (_, i) => (
  <b
    key={i}
    className="sp"
    style={{ "--a": `${i * 22.5}deg`, animationDelay: `${(i % 4) * 0.04}s` }}
  />
));
const STAR = Array.from({ length: 16 }, (_, k) => {
  const r = k % 2 ? 24 : 36,
    a = (k * Math.PI) / 8;
  return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`;
}).join(" ");

function Cover({ phase, onOpen }) {
  return (
    <div className={`cover ${phase}`} aria-hidden={phase === "open"}>
      <div className="dust" aria-hidden="true" />
      <Floral className="cf a" />
      <Floral className="cf b" />
      <div className="stage">
        <p className="tag script">You are cordially invited</p>
        <button
          className="arch"
          onClick={onOpen}
          disabled={phase !== "closed"}
          aria-label="Tap to open your invitation"
        >
          <svg className="finial" viewBox="0 0 24 30" aria-hidden="true">
            <path
              d="M12 1l4.5 9L12 17 7.5 10z"
              fill="#e3c97f"
              stroke="#b8934a"
            />
            <circle cx="12" cy="23" r="3" fill="#b8934a" />
            <path d="M5 29h14" stroke="#b8934a" strokeLinecap="round" />
          </svg>
          <span className="scene">
            <span className="rays" />
            <span className="sc-in">
              <span className="arabic" lang="ar" dir="rtl">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </span>
              <small>Together with their families</small>
              <span className="script nm">{CONFIG.bride}</span>
              <small className="par">{CONFIG.brideParents}</small>
              <span className="amp">&amp;</span>
              <span className="script nm">{CONFIG.groom}</span>
              <small className="par">{CONFIG.groomParents}</small>
              <small className="dt">{CONFIG.displayDate}</small>
            </span>
          </span>
          <span className="doors" aria-hidden="true">
            <span className="door l">
              <span className="in" />
            </span>
            <span className="door r">
              <span className="in" />
            </span>
          </span>
          <span className="seal">
            <svg className="med" viewBox="-50 -50 100 100" aria-hidden="true">
              <circle r="46" fill="none" stroke="#d9bd7e" strokeWidth=".7" />
              <circle
                r="42"
                fill="none"
                stroke="#b8934a"
                strokeWidth="1.4"
                strokeDasharray="0 4"
                strokeLinecap="round"
              />
              <polygon
                points={STAR}
                fill="rgba(217,189,126,.28)"
                stroke="#b8934a"
                strokeWidth=".8"
              />
            </svg>
            <span className="mg">
              <Monogram wax />
            </span>
            <i />
            {SPARKS}
          </span>
        </button>
        <p className="hint">Tap the door to open</p>
      </div>
    </div>
  );
}

/* ───────── App ───────── */
export default function WeddingInvitation() {
  const [phase, setPhase] = useState("closed"); // closed | opening | open
  const [guest] = useState(guestName);
  const [prog, setProg] = useState(0);
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    document.body.style.overflow = phase === "open" ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setProg(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight));
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const open = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setPhase("open"), reduce ? 200 : 3200);
  };
  const replay = () => {
    window.scrollTo({ top: 0 });
    setPhase("closed");
  };
  const go = (id) => (e) => {
    e.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="wi">
      <style>{CSS}</style>
      <Cover phase={phase} onOpen={open} />

      {phase === "open" && (
        <main>
          {phase === "open" && <Petals />}
          <div
            className="prog"
            style={{ transform: `scaleX(${prog})` }}
            aria-hidden="true"
          />
          <nav className="topnav" aria-label="Invitation sections">
            {[
              ["events", "Events"],
              ["venue", "Venue"],
            ].map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={go(id)}>
                {l}
              </a>
            ))}
            <button onClick={replay}>Replay Invitation</button>
          </nav>

          <header className="card">
            <div className="frame">
              <Floral className="c tl" />
              <Floral flip className="c tr" />
              <p className="arabic" lang="ar" dir="rtl">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
              </p>
              <p className="small">Bismillah-ir-Rahman-ir-Raheem</p>
              <Divider />
              {guest && <p className="script dear">Dear {guest},</p>}
              <p className="serif it">Together With Their Families</p>
              <h1 className="script names">
                {CONFIG.bride}
                <small>{CONFIG.brideParents}</small>
                <span>&amp;</span>
                {CONFIG.groom}
                <small>{CONFIG.groomParents}</small>
              </h1>
              <p className="serif">
                Request the honour of your presence as they begin their
                beautiful journey together.
              </p>
              <Divider />
              <p className="date">{CONFIG.displayDate}</p>
              <a className="scroll" href="#events" onClick={go("events")}>
                Continue reading
              </a>
            </div>
          </header>

          <Section id="events">
            <h2 className="script">The Celebrations</h2>
            {CONFIG.events.map((e) => (
              <article key={e.title} className="event">
                <span className="motif" aria-hidden="true">
                  {e.motif}
                </span>
                <h3>{e.title}</h3>
                <p className="date">{e.date}</p>
                <p className="serif">{e.time}</p>
                <p className="serif it">{e.venue}</p>
                <p className="small">{e.address}</p>
                <a
                  className="link"
                  href={mapsUrl(e.venue, e.address)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions
                </a>
              </article>
            ))}
          </Section>

          <Section id="countdown">
            <h2 className="script">Until We Celebrate</h2>
            <Countdown />
          </Section>

          <Section id="venue">
            <h2 className="script">Venue &amp; Directions</h2>
            <p className="serif it">{CONFIG.mainVenue.name}</p>
            <p className="small">{CONFIG.mainVenue.address}</p>
            <p className="serif body">{CONFIG.mainVenue.note}</p>
            <a
              className="btn"
              href={mapsUrl(CONFIG.mainVenue.name, CONFIG.mainVenue.address)}
              target="_blank"
              rel="noreferrer"
            >
              Open in Maps
            </a>
          </Section>

          <footer className="sec close">
            <Divider />
            <p className="script big">{CONFIG.closing}</p>
            <Monogram />
            <a
              className="btn"
              href={`https://wa.me/?text=${encodeURIComponent(`You are invited to the wedding of ${CONFIG.bride} & ${CONFIG.groom}: ${typeof window !== "undefined" ? window.location.href.split("?")[0] : ""}`)}`}
              target="_blank"
              rel="noreferrer"
            >
              Share this invitation
            </a>
          </footer>
        </main>
      )}
    </div>
  );
}

/* ───────── Styles ───────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Amiri&display=swap');
.wi{--ivory:#f8f1e4;--parch:#efe3cb;--gold:#b8934a;--goldl:#d9bd7e;--sage:#7f9275;--ink:#3a3128;
 --script:'Pinyon Script',cursive;--serif:'Cormorant Garamond',Georgia,serif;
 font-family:var(--serif);color:var(--ink);background:var(--parch);min-height:100vh;overflow-x:hidden;font-size:19px;line-height:1.6}
.wi *{box-sizing:border-box}
.wi button{font:inherit;cursor:pointer}
.wi :focus-visible{outline:2px solid var(--gold);outline-offset:3px}
.script{font-family:var(--script);font-weight:400}.serif{font-family:var(--serif)}.it{font-style:italic}
.small{font-size:.85rem;letter-spacing:.08em;margin:.2rem 0}.muted{opacity:.7}
.arabic{font-family:'Amiri',serif;font-size:1.7rem;color:var(--gold);margin:0}
.date{letter-spacing:.14em;font-size:1rem;margin:.4rem 0;font-weight:600}
.floral{width:90px;height:90px}

/* cover */
.cover{position:fixed;inset:0;z-index:50;display:grid;place-items:center;overflow:hidden;
 background:radial-gradient(ellipse at 50% 30%,#fcf6e8,#ead8b8 88%);transition:opacity .9s ease,visibility 0s .9s}
.cover.open{opacity:0;visibility:hidden;pointer-events:none}
.dust{position:absolute;inset:0;opacity:.5;background-image:radial-gradient(circle,rgba(184,147,74,.5) 1px,transparent 1.6px);background-size:46px 46px;animation:drift 60s linear infinite}
@keyframes drift{to{background-position:460px 460px}}
.cf{position:absolute;width:min(46vw,230px);height:auto;opacity:.6}.cf.a{left:-24px;bottom:-16px}.cf.b{right:-24px;top:-16px;transform:rotate(180deg)}
.stage{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center}
.tag{font-size:1.7rem;color:#6b4f1a;margin:0 0 2.4rem;transition:opacity .4s}
.arch{all:unset;box-sizing:border-box;position:relative;display:block;width:min(76vw,340px);height:min(56vh,500px);height:min(56svh,500px);
 border:3px solid var(--gold);border-radius:999px 999px 0 0;background:#e9d9b5;cursor:pointer;
 box-shadow:0 0 0 8px rgba(217,189,126,.25),0 0 0 9px var(--goldl),0 30px 50px rgba(80,55,20,.35)}
.arch:disabled{cursor:default}
.cover.closed .arch{animation:glow 3.5s ease-in-out infinite}
@keyframes glow{50%{box-shadow:0 0 0 8px rgba(217,189,126,.4),0 0 0 9px var(--goldl),0 30px 60px rgba(184,147,74,.5)}}
.arch>span{position:absolute;display:block}
.finial{position:absolute;top:-46px;left:50%;width:24px;height:30px;margin-left:-12px}
.scene{inset:0;z-index:1;border-radius:999px 999px 0 0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(circle at 50% 55%,#fff8e2,#f3e1b0 65%,#e2c985)}
.rays{position:absolute;inset:-60%;opacity:0;background:repeating-conic-gradient(rgba(255,255,255,.4) 0 6deg,transparent 6deg 18deg);
 -webkit-mask-image:radial-gradient(circle,#000,transparent 65%);mask-image:radial-gradient(circle,#000,transparent 65%);animation:spin 60s linear infinite;transition:opacity 1.2s ease .6s}
.sc-in{position:relative;display:grid;gap:.2rem;justify-items:center;padding:0 1rem;margin-top:8%;opacity:0;transform:scale(.9);transition:opacity .9s ease .7s,transform 1.2s ease .7s}
.sc-in .arabic{font-size:1.3rem}.sc-in small{font-size:.66rem;font-style:italic;letter-spacing:.12em}
.sc-in .nm{font-size:1.9rem;line-height:1.1;color:#6b4f1a}.sc-in .amp{font-size:1.1rem;color:var(--gold);line-height:1}.sc-in .dt{margin-top:.5rem;font-style:normal;letter-spacing:.14em}
.doors{inset:0;z-index:2;perspective:900px}
.door{position:absolute;top:0;bottom:0;width:50%;background:linear-gradient(160deg,#718968,#4e6347);border:2px solid var(--gold);
 transition:transform 1.4s cubic-bezier(.6,.05,.2,1) .35s,opacity .4s ease 1.3s}
.door.l{left:0;transform-origin:left center;border-radius:999px 0 0 0;border-right-width:1px}
.door.r{right:0;transform-origin:right center;border-radius:0 999px 0 0;border-left-width:1px}
.door .in{position:absolute;inset:12px;border:1px solid var(--goldl);
 background-image:repeating-linear-gradient(45deg,rgba(217,189,126,.3) 0 1px,transparent 1px 13px),repeating-linear-gradient(-45deg,rgba(217,189,126,.3) 0 1px,transparent 1px 13px);box-shadow:inset 0 0 18px rgba(0,0,0,.25)}
.door.l .in{border-radius:999px 0 0 0;right:7px}.door.r .in{border-radius:0 999px 0 0;left:7px}
.seal{left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;z-index:6}
.seal .med{position:absolute;left:50%;top:50%;width:140px;height:140px;margin:-70px 0 0 -70px;animation:spin 40s linear infinite;transition:opacity .4s}
@keyframes spin{to{transform:rotate(360deg)}}
.seal .mg{position:absolute;inset:0;border-radius:50%;display:grid;place-items:center;
 background:radial-gradient(circle at 35% 30%,#b04545,#7a2228 65%,#5a161b);box-shadow:0 4px 10px rgba(0,0,0,.5),inset 0 0 0 3px rgba(240,217,140,.35);transition:transform .5s ease,opacity .4s ease}
.seal i{position:absolute;inset:-6px;border-radius:50%;border:1px solid rgba(240,217,140,.9);animation:ring 2.2s ease-out infinite}
@keyframes ring{from{transform:scale(.9);opacity:1}to{transform:scale(1.8);opacity:0}}
.cover.closed .arch:hover .mg{transform:scale(1.08)}
.sp{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#f0d98c;opacity:0}
.cover.opening .sp{animation:burst .9s ease-out forwards}
@keyframes burst{0%{opacity:1;transform:rotate(var(--a)) translateX(0)}100%{opacity:0;transform:rotate(var(--a)) translateX(120px) scale(.3)}}
.hint{margin:2.2rem 0 0;font-style:italic;letter-spacing:.2em;font-size:.95rem;color:#6b4f1a;animation:pulse 2.4s ease-in-out infinite;transition:opacity .4s}
@keyframes pulse{50%{opacity:.4}}
.cover:not(.closed) .tag,.cover:not(.closed) .hint{opacity:0;animation:none}
.cover:not(.closed) .door.l{transform:rotateY(100deg);opacity:0}
.cover:not(.closed) .door.r{transform:rotateY(-100deg);opacity:0}
.cover:not(.closed) .sc-in{opacity:1;transform:none}
.cover:not(.closed) .rays{opacity:1}
.cover:not(.closed) .mg{transform:scale(1.5);opacity:0}
.cover:not(.closed) .med{opacity:0}.cover:not(.closed) .seal i{animation:none;opacity:0}
.cover.opening .stage{transform-origin:50% 58%;animation:dive 1.1s cubic-bezier(.65,0,.35,1) 2s forwards}
@keyframes dive{to{transform:scale(3.2);opacity:0}}

/* nav */
.topnav{position:fixed;top:0;left:0;right:0;z-index:20;display:flex;gap:1.1rem;justify-content:center;flex-wrap:wrap;padding:.7rem 1rem;
 background:rgba(248,241,228,.92);backdrop-filter:blur(6px);border-bottom:1px solid var(--goldl);font-size:.9rem}
.topnav a{color:var(--ink);text-decoration:none;letter-spacing:.1em}.topnav a:hover{color:var(--gold)}
.topnav button{all:unset;cursor:pointer;color:var(--sage);font-style:italic;letter-spacing:.06em}.topnav button:hover{color:var(--gold)}

/* main */
main{padding-top:3rem;animation:mainIn 1.4s ease backwards}
@keyframes mainIn{from{opacity:0;transform:translateY(30px) scale(.98)}}
.card{min-height:100svh;display:grid;place-items:center;padding:2rem 1rem}
.frame{position:relative;width:min(100%,460px);padding:3.5rem 1.6rem 2.5rem;text-align:center;background:var(--ivory);
 border:1px solid var(--gold);outline:1px solid var(--goldl);outline-offset:-10px;box-shadow:0 2px 0 #fff inset,0 24px 50px rgba(80,55,20,.25);
 animation:rise 1.4s cubic-bezier(.2,.7,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(60px) rotateX(12deg)}}
.c{position:absolute;top:10px;animation:sway 7s ease-in-out infinite;transform-origin:bottom}.c.tl{left:10px}.c.tr{right:10px;animation-delay:-3s}
@keyframes sway{50%{rotate:3deg}}
.names{font-size:clamp(2.3rem,10.5vw,3.5rem);line-height:1.05;margin:1rem 0;color:#6b4f1a}
.names span{display:block;font-size:1.6rem;color:var(--gold);margin:-.1rem 0}
.divider{display:flex;align-items:center;gap:.7rem;margin:1.2rem auto;max-width:260px;color:var(--gold)}
.divider span{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.scroll{display:inline-block;margin-top:1.4rem;color:var(--sage);font-style:italic;text-decoration:none;border-bottom:1px solid var(--goldl)}

.sec{max-width:560px;margin:0 auto;padding:4.5rem 1.5rem;text-align:center}
.sec h2{font-size:2.6rem;margin:0 0 1.4rem;color:#6b4f1a;line-height:1.2}
.body{max-width:34ch;margin:1rem auto}
.reveal{opacity:0;transform:translateY(28px);transition:opacity 1s ease,transform 1s ease}.reveal.in{opacity:1;transform:none}
.event{padding:1.8rem 0;border-top:1px solid var(--goldl)}.event:first-of-type{border-top:0}
.event h3{font-family:var(--script);font-weight:400;font-size:2.3rem;margin:.1rem 0;color:var(--sage)}
.event p{margin:.15rem 0}.motif{color:var(--gold);font-size:1.4rem}
.link,.btn{display:inline-block;margin-top:.9rem;padding:.65rem 1.8rem;color:var(--ink);background:transparent;border:1px solid var(--gold);text-decoration:none;
 letter-spacing:.14em;font-size:.9rem;transition:background .3s,color .3s,transform .2s}
.link{border:0;border-bottom:1px solid var(--gold);padding:.1rem 0;letter-spacing:.08em}
.btn:hover{background:var(--gold);color:#fff}.btn:active{transform:scale(.97)}.btn:disabled{opacity:.6}

.count{display:flex;justify-content:center;gap:0;flex-wrap:wrap}
.cu{position:relative;min-width:74px;padding:0 .6rem}.cu b{display:block;font-size:2.6rem;font-weight:500;color:#6b4f1a;font-variant-numeric:tabular-nums;line-height:1.1}
.cu small{letter-spacing:.14em;font-size:.75rem}.cu em{position:absolute;right:-4px;top:.4rem;color:var(--goldl);font-style:normal;font-size:2rem}
.big{font-size:2rem;line-height:1.3}


.page{background:var(--ivory);margin:2rem auto;border:1px solid var(--goldl);outline:1px solid var(--goldl);outline-offset:-9px;box-shadow:0 18px 40px rgba(80,55,20,.18);width:min(94vw,560px);padding:3.5rem 1.6rem}
.close{padding-bottom:6rem}.mono{font-size:3rem;color:var(--gold)}

.petals{position:fixed;inset:0;z-index:15;pointer-events:none;overflow:hidden}
.petals i{position:absolute;top:-30px;border-radius:70% 0 70% 0;background:linear-gradient(135deg,#f6d9d2,#e9b9b0);opacity:.75;animation:fall linear infinite}
@keyframes fall{0%{transform:translate3d(0,0,0) rotate(0)}50%{transform:translate3d(40px,55vh,0) rotate(200deg)}100%{transform:translate3d(-30px,112vh,0) rotate(420deg);opacity:.2}}
.prog{position:fixed;top:0;left:0;right:0;height:3px;z-index:30;background:linear-gradient(90deg,var(--goldl),var(--gold));transform-origin:left;transform:scaleX(0)}
.names{background:linear-gradient(100deg,#6b4f1a 30%,#e8cf8f 48%,#fff4d0 50%,#e8cf8f 52%,#6b4f1a 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:shine 6s ease-in-out 1.6s infinite}
.names span{-webkit-text-fill-color:var(--gold)}
.names small{display:block;font-family:var(--serif);font-size:.95rem;font-style:italic;letter-spacing:.1em;margin-top:.3rem;-webkit-text-fill-color:var(--ink)}
@keyframes shine{0%,30%{background-position:100% 0}70%,100%{background-position:0 0}}
.dear{font-size:1.9rem;color:var(--sage);margin:0 0 .6rem}
.mg-svg{width:100%;height:100%;display:block}.mono-svg{width:110px;height:110px;display:block;margin:.6rem auto 0}
.close .btn{margin-top:1.4rem}
@media (min-width:768px){.wi{font-size:21px}.sec{padding:6rem 1.5rem}}
@media (prefers-reduced-motion:reduce){
 .wi *,.wi *::before{animation:none!important;transition-duration:.01ms!important;transition-delay:0s!important}
 .reveal{opacity:1;transform:none}}
`;
