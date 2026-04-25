/* global React */
const { useState, useEffect, useRef } = React;

// ─── Icons ───────────────────────────────────────────
const Icon = {
  Search: (p) => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  Arrow: (p) => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  ArrowL: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M19 12H5M11 6l-6 6 6 6"/></svg>,
  ArrowR: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 6l6 6-6 6"/></svg>,
  Pin: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>,
  Cal: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>,
  Clock: (p) => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>,
  Close: (p) => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>,
  Check: (p) => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m4 12 5 5L20 6"/></svg>,
  Cup: (p) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 9h12v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z"/>
      <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/>
      <path d="M8 4c0 1 1 1 1 2s-1 1-1 2"/>
      <path d="M12 4c0 1 1 1 1 2s-1 1-1 2"/>
    </svg>
  ),
};

// ─── Data ────────────────────────────────────────────
const CITY_DATA = [
  { city: "Brooklyn, NY", meets: 18, hot: true },
  { city: "Portland, OR", meets: 14 },
  { city: "Austin, TX", meets: 22, hot: true },
  { city: "Oakland, CA", meets: 11 },
  { city: "Chicago, IL", meets: 16 },
  { city: "Asheville, NC", meets: 7 },
  { city: "Mexico City", meets: 9 },
  { city: "Lisbon, PT", meets: 6 },
  { city: "Berlin, DE", meets: 12 },
  { city: "Tokyo, JP", meets: 8 },
  { city: "Montréal, QC", meets: 5 },
  { city: "London, UK", meets: 15 },
  { city: "Copenhagen, DK", meets: 4 },
  { city: "Buenos Aires", meets: 0, coming: true },
  { city: "Seoul, KR", meets: 0, coming: true },
  { city: "Melbourne, AU", meets: 0, coming: true },
];

const MEETUPS = [
  {
    title: "Slow Mornings & Loose Threads",
    host: "Eliza",
    initials: "EM",
    city: "Brooklyn",
    neighborhood: "Williamsburg",
    when: "Sat, May 4 · 9:30 AM",
    venue: "Devoción Café",
    seats: 3,
    total: 6,
    tag: "This weekend",
  },
  {
    title: "Freelancers, Off the Clock",
    host: "Marcus",
    initials: "MR",
    city: "Austin",
    neighborhood: "East Side",
    when: "Sun, May 5 · 11:00 AM",
    venue: "Cuvée Coffee",
    seats: 1,
    total: 5,
    tag: "Almost full",
  },
  {
    title: "Books We Couldn't Finish",
    host: "Priya",
    initials: "PS",
    city: "Portland",
    neighborhood: "Alberta Arts",
    when: "Wed, May 8 · 7:30 AM",
    venue: "Heart Roasters",
    seats: 4,
    total: 6,
    tag: "New host",
  },
  {
    title: "Quiet Tables, Loud Ideas",
    host: "Theo",
    initials: "TK",
    city: "Oakland",
    neighborhood: "Temescal",
    when: "Thu, May 9 · 3:00 PM",
    venue: "Subrosa",
    seats: 2,
    total: 5,
    tag: "Returning",
  },
  {
    title: "Pour-over, Long Walk After",
    host: "Naomi",
    initials: "NA",
    city: "Chicago",
    neighborhood: "Logan Square",
    when: "Sat, May 11 · 8:00 AM",
    venue: "Sip & Savor",
    seats: 5,
    total: 6,
    tag: "Outdoors",
  },
  {
    title: "First-time Founders, Real Talk",
    host: "Lior",
    initials: "LB",
    city: "Brooklyn",
    neighborhood: "Bed-Stuy",
    when: "Sun, May 12 · 10:30 AM",
    venue: "Sey Coffee",
    seats: 2,
    total: 4,
    tag: "Intimate",
  },
];

const SEARCH_CITIES = [
  { name: "Brooklyn, NY", count: "18 meetups this week" },
  { name: "Austin, TX", count: "22 meetups this week" },
  { name: "Portland, OR", count: "14 meetups this week" },
  { name: "Chicago, IL", count: "16 meetups this week" },
  { name: "Oakland, CA", count: "11 meetups this week" },
];

// ─── Nav ─────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#" className="nav-logo">
        <span className="nav-logo-mark"><Icon.Cup /></span>
        Nimbus
      </a>
      <div className="nav-links">
        <a href="#discover">Discover</a>
        <a href="#host">Host</a>
        <a href="#cities">Cities</a>
        <a href="#about">About</a>
      </div>
      <div className="nav-right">
        <a href="#" className="nav-signin">Sign in</a>
        <a href="#discover" className="nav-cta">Find a meetup</a>
      </div>
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────
function Hero({ openModal, overlayDarkness, serifHeadline, headline, mediaStyle, heroAlign }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const videoRefB = useRef(null);
  const [activeVid, setActiveVid] = useState("a"); // which video is currently visible

  const filtered = SEARCH_CITIES.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const onClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  // Cross-fade loop: two staggered video elements, swap near the end to hide seam
  useEffect(() => {
    const a = videoRef.current;
    const b = videoRefB.current;
    if (!a || !b) return;

    const FADE = 0.9; // seconds before end to start fade
    let raf;

    a.play().catch(() => {});
    // keep B ready but paused at start — we'll start it when A is about to end
    b.pause();
    b.currentTime = 0;

    const tick = () => {
      const current = activeVid === "a" ? a : b;
      const other = activeVid === "a" ? b : a;
      if (current && current.duration && !isNaN(current.duration)) {
        const remaining = current.duration - current.currentTime;
        if (remaining <= FADE && other.paused) {
          other.currentTime = 0;
          other.play().catch(() => {});
          setActiveVid((v) => (v === "a" ? "b" : "a"));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeVid]);

  const submit = () => {
    const target = filtered[activeIdx]?.name || query || "Brooklyn, NY";
    setQuery(target);
    setOpen(false);
    document.getElementById("discover")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero" data-align={heroAlign} data-media={mediaStyle}>
      {mediaStyle === "video" && (
        <>
          <video
            ref={videoRef}
            className="hero-video"
            autoPlay muted playsInline preload="auto"
            style={{ opacity: activeVid === "a" ? 1 : 0, transition: "opacity 0.9s ease" }}
          >
            <source src="assets/cafe-loop.mp4" type="video/mp4" />
          </video>
          <video
            ref={videoRefB}
            className="hero-video"
            muted playsInline preload="auto"
            style={{ opacity: activeVid === "b" ? 1 : 0, transition: "opacity 0.9s ease" }}
          >
            <source src="assets/cafe-loop.mp4" type="video/mp4" />
          </video>
        </>
      )}
      {mediaStyle === "image" && <div className="hero-still" aria-hidden="true" />}
      {mediaStyle === "gradient" && <div className="hero-gradient" aria-hidden="true" />}
      {mediaStyle === "minimal" && <div className="hero-minimal" aria-hidden="true" />}
      <div className="hero-fallback" aria-hidden="true" style={{ zIndex: -1 }} />
      <div className="hero-scrim" style={{ opacity: mediaStyle === "minimal" ? 0 : overlayDarkness }} />

      <div className="hero-inner">
        <div className="hero-block">
          <div className="hero-eyebrow">Coffee. Conversation. Community.</div>
          <h1 className="hero-h1" style={{
            fontFamily: (headline?.useSerif ?? serifHeadline) ? "var(--serif)" : "var(--sans)",
            fontWeight: headline?.weight ?? (serifHeadline ? 400 : 300),
            fontStyle: headline?.italic ? "italic" : "normal",
            letterSpacing: headline?.tracking ?? "-0.022em",
            textTransform: "var(--headline-case)",
          }}>
            Find your people,<br />
            <em>one sip</em> at a time.
          </h1>
          <p className="hero-sub">
            Nimbus brings together curious, creative people for small-group coffee meetups in cities everywhere. No awkward networking. Just good coffee and honest conversation.
          </p>
          <div className="hero-search" ref={wrapRef}>
            <span className="hero-search-icon"><Icon.Pin /></span>
            <input
              placeholder="What city are you in?"
              value={query}
              onFocus={() => setOpen(true)}
              onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIdx(0); }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") { e.preventDefault(); setActiveIdx(i => Math.min(i + 1, filtered.length - 1)); }
                else if (e.key === "ArrowUp") { e.preventDefault(); setActiveIdx(i => Math.max(i - 1, 0)); }
                else if (e.key === "Enter") submit();
                else if (e.key === "Escape") setOpen(false);
              }}
            />
            <button className="hero-search-btn" onClick={submit}>
              Find a meetup <Icon.Arrow />
            </button>
            <div className={`hero-suggestions ${open && filtered.length ? "open" : ""}`}>
              {filtered.map((c, i) => (
                <div
                  key={c.name}
                  className={`hero-sug ${i === activeIdx ? "active" : ""}`}
                  onMouseEnter={() => setActiveIdx(i)}
                  onMouseDown={(e) => { e.preventDefault(); setQuery(c.name); setOpen(false); submit(); }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
                    <Icon.Pin /> {c.name}
                  </span>
                  <span className="hero-sug-meta">{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-meta">
        <span className="hero-meta-dot" /> Live · 142 meetups this week
      </div>
      <div className="hero-scroll">
        <span className="hero-scroll-line" /> Scroll
      </div>
    </section>
  );
}

// ─── Featured meetups ────────────────────────────────
function Featured({ openModal }) {
  const railRef = useRef(null);
  const [canL, setCanL] = useState(false);
  const [canR, setCanR] = useState(true);

  const updateBtns = () => {
    const el = railRef.current;
    if (!el) return;
    setCanL(el.scrollLeft > 4);
    setCanR(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateBtns, { passive: true });
    updateBtns();
    window.addEventListener("resize", updateBtns);
    return () => {
      el.removeEventListener("scroll", updateBtns);
      window.removeEventListener("resize", updateBtns);
    };
  }, []);

  const scrollBy = (dir) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 404, behavior: "smooth" });
  };

  return (
    <section className="featured section" id="discover">
      <div className="section-head">
        <div>
          <div className="section-eyebrow">Happening soon</div>
          <h2 className="section-title">
            Meetups <em>worth</em> showing up for.
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-end" }}>
          <p className="section-sub">
            Hand-picked, small-group conversations — capped at six seats so everyone gets time to talk.
          </p>
          <div className="rail-controls">
            <button className="rail-btn" onClick={() => scrollBy(-1)} disabled={!canL} aria-label="Previous"><Icon.ArrowL /></button>
            <button className="rail-btn" onClick={() => scrollBy(1)} disabled={!canR} aria-label="Next"><Icon.ArrowR /></button>
          </div>
        </div>
      </div>

      <div className="cards-rail" ref={railRef}>
        {MEETUPS.map((m, i) => (
          <article key={i} className="card" onClick={() => openModal(m)}>
            <div className="card-img">
              <div className="card-img-placeholder">
                <span>café · {m.neighborhood.toLowerCase()}</span>
              </div>
              <div className="card-badge">
                <span className="card-badge-dot" /> {m.tag}
              </div>
            </div>
            <div className="card-body">
              <div className="card-meta">
                <span>{m.city}</span>
                <span>{m.when.split(" · ")[0]}</span>
              </div>
              <h3 className="card-title">{m.title}</h3>
              <div className="card-host">
                <span className="card-host-avatar">{m.initials}</span>
                Hosted by {m.host} · {m.venue}
              </div>
              <div className="card-foot">
                <span className="card-seats">
                  <strong>{m.seats}</strong> of {m.total} seats left
                </span>
                <span className="card-rsvp">Reserve <Icon.Arrow /></span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// ─── How it works ────────────────────────────────────
function How() {
  const steps = [
    { num: "01", title: "Browse what's nearby", body: "Filter by neighborhood, vibe, or topic. Every meetup is hosted by a real person and capped at six seats." },
    { num: "02", title: "Reserve your seat", body: "Lock in your spot in seconds. We'll send the café address and a short note from your host the day before." },
    { num: "03", title: "Show up & connect", body: "Order something warm, settle in. No name tags, no agenda — just an hour or two of honest conversation." },
  ];
  return (
    <section className="how" id="about">
      <div className="how-inner">
        <div className="section-head">
          <div>
            <div className="section-eyebrow">How it works</div>
            <h2 className="section-title">
              Three steps. <em>Then the easy part —</em> showing up.
            </h2>
          </div>
          <p className="section-sub">
            We do the matchmaking and the logistics. You bring yourself and an appetite for a real conversation.
          </p>
        </div>
        <div className="steps">
          {steps.map(s => (
            <div className="step" key={s.num}>
              <span className="step-num">{s.num}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-body">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Host spotlight ──────────────────────────────────
function HostSpotlight() {
  return (
    <section className="host" id="host">
      <div className="host-inner">
        <div className="host-photo">
          <div className="card-img-placeholder">
            <span>editorial portrait · host @ café</span>
          </div>
          <div className="host-photo-tag">
            <span>Eliza M.</span>
            <span>Brooklyn, NY</span>
          </div>
        </div>
        <div className="host-content">
          <div className="host-eyebrow">Host Spotlight · Issue 04</div>
          <p className="host-quote">
            I started hosting because I missed the kind of mornings where you sit down with strangers and leave knowing them. Nimbus made it easy to do that on purpose.
          </p>
          <div className="host-byline">
            <span className="host-avatar">E</span>
            <div className="host-byline-text">
              <strong>Eliza Marchetti</strong>
              <span>Writer, Williamsburg · Hosting since 2024</span>
            </div>
          </div>
          <div className="host-stats">
            <div className="host-stat">
              <span className="host-stat-num">14</span>
              <span className="host-stat-label">Meetups hosted</span>
            </div>
            <div className="host-stat">
              <span className="host-stat-num">82</span>
              <span className="host-stat-label">People hosted</span>
            </div>
            <div className="host-stat">
              <span className="host-stat-num">4.9</span>
              <span className="host-stat-label">Avg. rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Cities ──────────────────────────────────────────
function Cities() {
  return (
    <section className="cities" id="cities">
      <div className="cities-inner">
        <div className="cities-head">
          <div>
            <div className="section-eyebrow">Where we pour</div>
            <h2 className="section-title">
              <em>16 cities.</em><br/>
              One quiet rule: no networking.
            </h2>
          </div>
          <p className="section-sub">
            Click a city to see this week's meetups. Don't see yours? Tell us — we'll add it when there's a host ready to pour the first cup.
          </p>
        </div>
        <div className="cities-pills">
          {CITY_DATA.map(c => (
            <button
              key={c.city}
              className={`city-pill ${c.hot ? "featured" : ""} ${c.coming ? "coming" : ""}`}
              disabled={c.coming}
            >
              {c.city}
              <span className="city-count">{c.coming ? "soon" : `${c.meets}`}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ──────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <h2 className="footer-tagline">
          Find your people. <em>Bring coffee.</em>
        </h2>
        <div className="footer-cols">
          <div className="footer-col">
            <div className="footer-brand-mark">
              <Icon.Cup /> Nimbus
            </div>
            <p className="footer-brand-text">
              Small-group coffee meetups in cities everywhere. Real conversations, no awkward networking.
            </p>
          </div>
          <div className="footer-col">
            <h4>Discover</h4>
            <ul>
              <li><a href="#">Browse meetups</a></li>
              <li><a href="#">All cities</a></li>
              <li><a href="#">This week</a></li>
              <li><a href="#">Topics</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Host</h4>
            <ul>
              <li><a href="#">Become a host</a></li>
              <li><a href="#">Host handbook</a></li>
              <li><a href="#">Café partners</a></li>
              <li><a href="#">Stories</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Nimbus</a></li>
              <li><a href="#">Journal</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Press kit</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Nimbus Coffee Co. · Brewed slowly in Brooklyn.</span>
          <span>Privacy · Terms · Cookies</span>
        </div>
      </div>
    </footer>
  );
}

// ─── RSVP Modal ──────────────────────────────────────
function RSVPModal({ meetup, onClose }) {
  const [stage, setStage] = useState("form"); // form | success
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [intro, setIntro] = useState("");

  useEffect(() => {
    if (!meetup) { setStage("form"); setName(""); setEmail(""); setIntro(""); }
  }, [meetup]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const valid = name.trim() && /\S+@\S+\.\S+/.test(email);

  return (
    <div className={`modal-backdrop ${meetup ? "open" : ""}`} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><Icon.Close /></button>
        {meetup && stage === "form" && (
          <>
            <div className="modal-eyebrow">Reserve a seat</div>
            <h3 className="modal-title">{meetup.title}</h3>
            <div className="modal-meta">
              <span><Icon.Pin /> {meetup.venue}, {meetup.city}</span>
              <span><Icon.Cal /> {meetup.when.split(" · ")[0]}</span>
              <span><Icon.Clock /> {meetup.when.split(" · ")[1]}</span>
            </div>
            <div className="modal-field">
              <label>Your name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Casey Park" />
            </div>
            <div className="modal-field">
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="casey@email.com" type="email" />
            </div>
            <div className="modal-field">
              <label>One sentence about you (optional)</label>
              <textarea value={intro} onChange={(e) => setIntro(e.target.value)} placeholder="So your host has a friendly face to look for." />
            </div>
            <button className="modal-cta" disabled={!valid} onClick={() => setStage("success")}>
              Hold my seat <Icon.Arrow />
            </button>
          </>
        )}
        {meetup && stage === "success" && (
          <div className="modal-success">
            <div className="modal-success-mark"><Icon.Check /></div>
            <div className="modal-eyebrow" style={{ justifyContent: "center" }}>You're in</div>
            <h3 className="modal-title" style={{ marginBottom: 16 }}>See you {meetup.when.split(" · ")[0]}.</h3>
            <p style={{ color: "var(--ink-soft)", marginBottom: 28, fontSize: 15, lineHeight: 1.6 }}>
              We sent the address for <strong style={{ color: "var(--ink)" }}>{meetup.venue}</strong> and a short note from {meetup.host} to your inbox. Order something warm — they'll be the one with the dog-eared book.
            </p>
            <button className="modal-cta" onClick={onClose}>Back to meetups</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Palettes ────────────────────────────────────────
// Each palette: primary (ink) / secondary (ink-2) / neutral (parchment/cream) / accent (amber)
const PALETTES = {
  parchment: {
    label: "Parchment",
    swatches: ["#1A1411", "#3B2F26", "#F4ECDD", "#FBF6EC", "#C89F6B"],
    vars: {
      "--parchment": "#F4ECDD",
      "--parchment-2": "#EBE0CB",
      "--ink": "#1A1411",
      "--ink-2": "#3B2F26",
      "--ink-soft": "#6B5A4C",
      "--cream": "#FBF6EC",
      "--line": "rgba(26, 20, 17, 0.12)",
      "--line-soft": "rgba(26, 20, 17, 0.06)",
      "--amber": "oklch(0.72 0.14 60)",
      "--amber-deep": "oklch(0.55 0.16 50)",
    },
  },
  ember: {
    label: "Ember",
    swatches: ["#1C0F08", "#3A2215", "#E8DCC8", "#F5E9D4", "#B8481E"],
    vars: {
      "--parchment": "#E8DCC8",
      "--parchment-2": "#D9C8AE",
      "--ink": "#1C0F08",
      "--ink-2": "#3A2215",
      "--ink-soft": "#7A5C48",
      "--cream": "#F5E9D4",
      "--line": "rgba(28, 15, 8, 0.16)",
      "--line-soft": "rgba(28, 15, 8, 0.07)",
      "--amber": "oklch(0.68 0.18 40)",
      "--amber-deep": "oklch(0.48 0.18 35)",
    },
  },
  sage: {
    label: "Sage",
    swatches: ["#141815", "#2C322E", "#E8E6DC", "#F2F0E6", "#6B8F6E"],
    vars: {
      "--parchment": "#E8E6DC",
      "--parchment-2": "#D7D4C5",
      "--ink": "#141815",
      "--ink-2": "#2C322E",
      "--ink-soft": "#5F6862",
      "--cream": "#F2F0E6",
      "--line": "rgba(20, 24, 21, 0.12)",
      "--line-soft": "rgba(20, 24, 21, 0.06)",
      "--amber": "oklch(0.68 0.10 140)",
      "--amber-deep": "oklch(0.48 0.10 140)",
    },
  },
  linen: {
    label: "Linen",
    swatches: ["#2A1E18", "#4A342A", "#F6F1E8", "#FFFBF3", "#C0502A"],
    vars: {
      "--parchment": "#F6F1E8",
      "--parchment-2": "#EDE4D3",
      "--ink": "#2A1E18",
      "--ink-2": "#4A342A",
      "--ink-soft": "#7C6558",
      "--cream": "#FFFBF3",
      "--line": "rgba(42, 30, 24, 0.12)",
      "--line-soft": "rgba(42, 30, 24, 0.06)",
      "--amber": "oklch(0.65 0.16 30)",
      "--amber-deep": "oklch(0.48 0.18 28)",
    },
  },
  midnight: {
    label: "Midnight",
    swatches: ["#10131A", "#262B35", "#E5E3DD", "#F3F1EA", "#C8A86C"],
    vars: {
      "--parchment": "#E5E3DD",
      "--parchment-2": "#D2CFC6",
      "--ink": "#10131A",
      "--ink-2": "#262B35",
      "--ink-soft": "#5B6270",
      "--cream": "#F3F1EA",
      "--line": "rgba(16, 19, 26, 0.14)",
      "--line-soft": "rgba(16, 19, 26, 0.06)",
      "--amber": "oklch(0.78 0.14 85)",
      "--amber-deep": "oklch(0.58 0.15 75)",
    },
  },
  harbor: {
    label: "Harbor",
    swatches: ["#0F1B22", "#23333E", "#E3E8EA", "#F3F6F7", "#3C7A9C"],
    vars: {
      "--parchment": "#E3E8EA",
      "--parchment-2": "#CCD5D9",
      "--ink": "#0F1B22",
      "--ink-2": "#23333E",
      "--ink-soft": "#576872",
      "--cream": "#F3F6F7",
      "--line": "rgba(15, 27, 34, 0.13)",
      "--line-soft": "rgba(15, 27, 34, 0.06)",
      "--amber": "oklch(0.68 0.10 230)",
      "--amber-deep": "oklch(0.48 0.12 230)",
    },
  },
  emerald: {
    label: "Emerald",
    swatches: ["#0E1A14", "#1E2F24", "#E4E8E3", "#F3F5F0", "#2E8A5F"],
    vars: {
      "--parchment": "#E4E8E3",
      "--parchment-2": "#CED5CD",
      "--ink": "#0E1A14",
      "--ink-2": "#1E2F24",
      "--ink-soft": "#566A5E",
      "--cream": "#F3F5F0",
      "--line": "rgba(14, 26, 20, 0.13)",
      "--line-soft": "rgba(14, 26, 20, 0.06)",
      "--amber": "oklch(0.62 0.13 155)",
      "--amber-deep": "oklch(0.45 0.14 155)",
    },
  },
};

// ─── Type systems ────────────────────────────────────
const TYPE_SYSTEMS = {
  editorial: { label: "Editorial", serif: "'Instrument Serif', Georgia, serif", sans: "'Inter', system-ui, sans-serif" },
  modern: { label: "Modern", serif: "'Playfair Display', Georgia, serif", sans: "'DM Sans', system-ui, sans-serif" },
  classic: { label: "Classic", serif: "'Cormorant Garamond', Georgia, serif", sans: "'Inter', system-ui, sans-serif" },
  minimal: { label: "Minimal", serif: "'DM Sans', system-ui, sans-serif", sans: "'DM Sans', system-ui, sans-serif" },
};

const HEADLINE_STYLES = {
  elegant: { label: "Elegant", useSerif: true, weight: 400, italic: true, tracking: "-0.022em" },
  bold: { label: "Bold", useSerif: false, weight: 700, italic: false, tracking: "-0.035em" },
  minimal: { label: "Minimal", useSerif: false, weight: 300, italic: false, tracking: "-0.02em" },
  editorial: { label: "Editorial", useSerif: true, weight: 400, italic: false, tracking: "-0.025em" },
};

const SIZE_SCALES = { large: 1.15, medium: 1, compact: 0.85 };
const DENSITIES = { spacious: 1.25, balanced: 1, compact: 0.75 };

const BUTTON_STYLES = {
  pill: { radius: "999px", border: "0" },
  rounded: { radius: "10px", border: "0" },
  sharp: { radius: "0", border: "0" },
  outline: { radius: "999px", border: "1.5px solid currentColor", bgOverride: "transparent" },
  ghost: { radius: "999px", border: "0", bgOverride: "rgba(255,255,255,0.12)" },
};

// ─── Tweaks ──────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "overlayDarkness": 1,
  "palette": "parchment",
  "accentHue": 60,
  "typeSystem": "editorial",
  "headlineStyle": "elegant",
  "sizeScale": "medium",
  "uppercase": false,
  "density": "balanced",
  "buttonStyle": "pill",
  "heroAlign": "left",
  "mediaStyle": "video",
  "animation": "subtle"
}/*EDITMODE-END*/;

function NimbusTweaks({ tweaks, set }) {
  // Apply palette + accent hue shift
  useEffect(() => {
    const p = PALETTES[tweaks.palette] || PALETTES.parchment;
    Object.entries(p.vars).forEach(([k, v]) => {
      document.documentElement.style.setProperty(k, v);
    });
    // Accent hue override (shifts amber toward chosen hue)
    if (tweaks.accentHue !== null && tweaks.accentHue !== undefined) {
      document.documentElement.style.setProperty("--amber", `oklch(0.70 0.14 ${tweaks.accentHue})`);
      document.documentElement.style.setProperty("--amber-deep", `oklch(0.50 0.16 ${tweaks.accentHue - 10})`);
    }
  }, [tweaks.palette, tweaks.accentHue]);

  // Typography + sizing + density
  useEffect(() => {
    const ts = TYPE_SYSTEMS[tweaks.typeSystem] || TYPE_SYSTEMS.editorial;
    document.documentElement.style.setProperty("--serif", ts.serif);
    document.documentElement.style.setProperty("--sans", ts.sans);
    document.documentElement.style.setProperty("--size-scale", SIZE_SCALES[tweaks.sizeScale] || 1);
    document.documentElement.style.setProperty("--density", DENSITIES[tweaks.density] || 1);
    document.documentElement.style.setProperty("--headline-case", tweaks.uppercase ? "uppercase" : "none");
    document.documentElement.style.setProperty("--headline-tracking", tweaks.uppercase ? "0.02em" : "-0.022em");
    // Button style
    const bs = BUTTON_STYLES[tweaks.buttonStyle] || BUTTON_STYLES.pill;
    document.documentElement.style.setProperty("--btn-radius", bs.radius);
    document.documentElement.style.setProperty("--btn-border", bs.border);
    document.documentElement.style.setProperty("--btn-bg-override", bs.bgOverride || "");
  }, [tweaks.typeSystem, tweaks.sizeScale, tweaks.density, tweaks.uppercase, tweaks.buttonStyle]);

  return (
    <window.TweaksPanel title="Tweaks">
      <window.TweakSection title="Palette">
        <window.TweakSelect
          label="Color scheme"
          value={tweaks.palette}
          options={Object.entries(PALETTES).map(([k, p]) => ({ value: k, label: p.label }))}
          onChange={(v) => set("palette", v)}
        />
        <div style={{ display: "flex", gap: 6, padding: "4px 0 8px", flexWrap: "wrap" }}>
          {(PALETTES[tweaks.palette]?.swatches || []).map((c, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: c, border: "1px solid rgba(0,0,0,0.1)" }} />
          ))}
        </div>
        <window.TweakSlider label="Accent hue" value={tweaks.accentHue} min={0} max={360} step={1} onChange={(v) => set("accentHue", v)} />
      </window.TweakSection>

      <window.TweakSection title="Typography">
        <window.TweakSelect
          label="Type pairing"
          value={tweaks.typeSystem}
          options={Object.entries(TYPE_SYSTEMS).map(([k, t]) => ({ value: k, label: t.label }))}
          onChange={(v) => set("typeSystem", v)}
        />
        <window.TweakSelect
          label="Headline style"
          value={tweaks.headlineStyle}
          options={Object.entries(HEADLINE_STYLES).map(([k, h]) => ({ value: k, label: h.label }))}
          onChange={(v) => set("headlineStyle", v)}
        />
        <window.TweakRadio
          label="Size"
          value={tweaks.sizeScale}
          options={[{ value: "compact", label: "S" }, { value: "medium", label: "M" }, { value: "large", label: "L" }]}
          onChange={(v) => set("sizeScale", v)}
        />
        <window.TweakToggle label="Uppercase headlines" value={tweaks.uppercase} onChange={(v) => set("uppercase", v)} />
      </window.TweakSection>

      <window.TweakSection title="Layout">
        <window.TweakRadio
          label="Density"
          value={tweaks.density}
          options={[{ value: "compact", label: "Tight" }, { value: "balanced", label: "Balanced" }, { value: "spacious", label: "Spacious" }]}
          onChange={(v) => set("density", v)}
        />
        <window.TweakSelect
          label="Button style"
          value={tweaks.buttonStyle}
          options={[
            { value: "pill", label: "Pill" },
            { value: "rounded", label: "Rounded" },
            { value: "sharp", label: "Sharp" },
            { value: "outline", label: "Outline" },
            { value: "ghost", label: "Ghost" },
          ]}
          onChange={(v) => set("buttonStyle", v)}
        />
      </window.TweakSection>

      <window.TweakSection title="Hero">
        <window.TweakRadio
          label="Alignment"
          value={tweaks.heroAlign}
          options={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }, { value: "split", label: "Split" }]}
          onChange={(v) => set("heroAlign", v)}
        />
        <window.TweakSelect
          label="Media"
          value={tweaks.mediaStyle}
          options={[
            { value: "video", label: "Video" },
            { value: "image", label: "Still image" },
            { value: "gradient", label: "Gradient" },
            { value: "minimal", label: "Minimal" },
          ]}
          onChange={(v) => set("mediaStyle", v)}
        />
        <window.TweakSlider label="Overlay darkness" value={tweaks.overlayDarkness} min={0.3} max={1.4} step={0.05} onChange={(v) => set("overlayDarkness", v)} />
      </window.TweakSection>

      <window.TweakSection title="Motion">
        <window.TweakRadio
          label="Animation"
          value={tweaks.animation}
          options={[{ value: "none", label: "None" }, { value: "subtle", label: "Subtle" }, { value: "smooth", label: "Smooth" }]}
          onChange={(v) => set("animation", v)}
        />
      </window.TweakSection>
    </window.TweaksPanel>
  );
}

// ─── App ─────────────────────────────────────────────
function App() {
  const [modal, setModal] = useState(null);
  const [tweakValues, setTweak] = window.useTweaks
    ? window.useTweaks(TWEAK_DEFAULTS)
    : [TWEAK_DEFAULTS, () => {}];
  const t = tweakValues;

  // Expose hero alignment & animation as body data attrs for CSS targeting
  useEffect(() => {
    document.body.dataset.heroAlign = t.heroAlign;
    document.body.dataset.mediaStyle = t.mediaStyle;
    document.body.dataset.animation = t.animation;
    document.body.dataset.headline = t.headlineStyle;
  }, [t.heroAlign, t.mediaStyle, t.animation, t.headlineStyle]);

  const headline = HEADLINE_STYLES[t.headlineStyle] || HEADLINE_STYLES.elegant;

  return (
    <>
      <Nav />
      <Hero
        openModal={setModal}
        overlayDarkness={t.overlayDarkness}
        serifHeadline={headline.useSerif}
        headline={headline}
        mediaStyle={t.mediaStyle}
        heroAlign={t.heroAlign}
      />
      <Featured openModal={setModal} />
      <How />
      <HostSpotlight />
      <Cities />
      <Footer />
      <RSVPModal meetup={modal} onClose={() => setModal(null)} />
      {window.TweaksPanel && <NimbusTweaks tweaks={t} set={setTweak} />}
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
