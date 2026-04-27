import { useState, useEffect, useRef } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;800&display=swap');
`;

// Real Unsplash photos - loads in browser
const IMGS = {
  hero:      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1600&q=85&auto=format&fit=crop",
  pb1:       "https://images.unsplash.com/photo-1566554738544-d962991c3fee?w=900&q=85&auto=format&fit=crop",
  pb2:       "https://images.unsplash.com/photo-1635861321688-b63d28749a82?w=900&q=85&auto=format&fit=crop",
  pb3:       "https://images.unsplash.com/photo-1614399113305-a127bb2ca893?w=900&q=85&auto=format&fit=crop",
  pbhand:    "https://images.unsplash.com/photo-1600577231598-31ea4cb50da3?w=900&q=85&auto=format&fit=crop",
  charging:  "https://images.unsplash.com/photo-1622534138722-895a7deb9f49?w=900&q=85&auto=format&fit=crop",
  hospital:  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=85&auto=format&fit=crop",
  waiting:   "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&q=85&auto=format&fit=crop",
  qr:        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=85&auto=format&fit=crop",
  payment:   "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85&auto=format&fit=crop",
  tech:      "https://images.unsplash.com/photo-1644571669401-9ab344866592?w=900&q=85&auto=format&fit=crop",
};

// ── Colour palette ──────────────────────────────────────────────────────────
const C = {
  bg:       "#06080F",
  surface:  "#0D1424",
  card:     "#111D33",
  border:   "#1C2E50",
  yellow:   "#FFD600",
  cyan:     "#00D4FF",
  orange:   "#FF5C00",
  white:    "#F0F4FF",
  muted:    "#7B90B2",
  dark:     "#030509",
};

const css = `
  ${FONTS}
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${C.bg}; font-family: 'Outfit', sans-serif; color: ${C.white}; }

  .bebas { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.04em; }

  /* ── Keyframes ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(1);   opacity: .6; }
    100% { transform: scale(1.6); opacity: 0; }
  }
  @keyframes flicker {
    0%,100% { opacity:1; } 50% { opacity:.88; }
  }
  @keyframes slide-in {
    from { transform: translateX(-40px); opacity: 0; }
    to   { transform: translateX(0);     opacity: 1; }
  }

  .fade-up  { animation: fadeUp 0.7s ease both; }
  .delay-1  { animation-delay: 0.12s; }
  .delay-2  { animation-delay: 0.24s; }
  .delay-3  { animation-delay: 0.36s; }
  .delay-4  { animation-delay: 0.48s; }

  /* ── Hero ── */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: flex-end;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-size: cover; background-position: center 30%;
    filter: brightness(0.35) saturate(0.6);
  }
  .hero-gradient {
    position: absolute; inset: 0;
    background: linear-gradient(
      160deg,
      rgba(6,8,15,0.55) 0%,
      rgba(6,8,15,0.2) 40%,
      rgba(255,214,0,0.06) 70%,
      rgba(6,8,15,0.95) 100%
    );
  }
  .hero-content {
    position: relative; z-index: 2;
    width: 100%; padding: 0 64px 72px;
    max-width: 1100px;
  }
  .hero-tag {
    display: inline-block;
    background: ${C.yellow}; color: ${C.dark};
    font-weight: 700; font-size: 11px; letter-spacing: 2px;
    padding: 5px 14px; margin-bottom: 24px;
    text-transform: uppercase;
  }
  .hero-title {
    font-size: clamp(80px, 12vw, 148px);
    line-height: 0.9;
    color: ${C.white};
    text-shadow: 0 0 80px rgba(255,214,0,0.15);
    animation: flicker 6s ease-in-out infinite;
  }
  .hero-title span { color: ${C.yellow}; }
  .hero-tagline {
    font-size: clamp(16px, 2.2vw, 22px);
    color: ${C.muted}; font-weight: 300;
    margin-top: 24px; max-width: 560px; line-height: 1.6;
  }
  .hero-divider {
    width: 80px; height: 3px;
    background: linear-gradient(90deg, ${C.yellow}, ${C.cyan});
    margin: 32px 0;
  }
  .hero-stats {
    display: flex; gap: 48px; flex-wrap: wrap;
  }
  .hero-stat-num {
    font-size: 36px; font-weight: 800; color: ${C.yellow};
    line-height: 1;
  }
  .hero-stat-label {
    font-size: 11px; color: ${C.muted};
    letter-spacing: 1.5px; text-transform: uppercase;
    margin-top: 4px;
  }
  .hero-badge {
    position: absolute; top: 40px; right: 64px; z-index: 3;
    border: 1px solid ${C.border};
    background: rgba(13,20,36,0.85); backdrop-filter: blur(12px);
    padding: 16px 24px; text-align: center;
  }
  .hero-badge-year {
    font-size: 11px; letter-spacing: 2px; color: ${C.muted};
    text-transform: uppercase;
  }
  .hero-badge-co {
    font-size: 13px; font-weight: 600; color: ${C.white};
    margin-top: 4px;
  }

  /* ── Section layout ── */
  .section { padding: 96px 64px; max-width: 1100px; margin: 0 auto; }
  .section-sm { padding: 64px 64px; max-width: 1100px; margin: 0 auto; }

  .section-label {
    font-size: 11px; letter-spacing: 3px; text-transform: uppercase;
    color: ${C.yellow}; font-weight: 600; margin-bottom: 16px;
  }
  .section-title {
    font-size: clamp(36px, 5vw, 58px);
    line-height: 1.05; color: ${C.white};
  }
  .section-title em { color: ${C.yellow}; font-style: normal; }
  .section-body {
    font-size: 16px; color: ${C.muted}; line-height: 1.8;
    max-width: 600px; margin-top: 20px;
  }

  /* ── Divider line ── */
  .rule {
    border: none; height: 1px;
    background: linear-gradient(90deg, ${C.border}, transparent);
    margin: 0;
  }
  .rule-full {
    border: none; height: 1px;
    background: ${C.border};
    width: 100%;
  }

  /* ── Problem strip ── */
  .problem-strip {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
    border-bottom: 1px solid ${C.border};
  }
  .problem-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto;
    min-height: 520px;
  }
  .problem-img {
    position: relative; overflow: hidden;
  }
  .problem-img img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.6) saturate(0.7);
  }
  .problem-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent 40%, ${C.surface});
  }
  .problem-content {
    padding: 72px 56px; display: flex;
    flex-direction: column; justify-content: center;
  }
  .pain-item {
    display: flex; gap: 16px; align-items: flex-start;
    margin-top: 24px;
  }
  .pain-icon {
    width: 36px; height: 36px; flex-shrink: 0;
    background: rgba(255,214,0,0.08);
    border: 1px solid rgba(255,214,0,0.2);
    display: flex; align-items: center; justify-content: center;
    font-size: 15px; margin-top: 2px;
  }
  .pain-text { font-size: 14px; color: ${C.muted}; line-height: 1.7; }
  .pain-text strong { color: ${C.white}; }

  /* ── Product showcase ── */
  .product-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 2px; margin-top: 48px;
  }
  .product-card {
    position: relative; overflow: hidden;
    aspect-ratio: 3/4; cursor: pointer;
  }
  .product-card img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.6s ease, filter 0.6s ease;
    filter: brightness(0.7) saturate(0.8);
  }
  .product-card:hover img {
    transform: scale(1.06);
    filter: brightness(0.5) saturate(0.5);
  }
  .product-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(0deg, rgba(6,8,15,0.95) 0%, transparent 50%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 28px 24px;
  }
  .product-card-tag {
    font-size: 10px; letter-spacing: 2px;
    color: ${C.yellow}; text-transform: uppercase;
    font-weight: 600; margin-bottom: 6px;
  }
  .product-card-title {
    font-size: 20px; font-weight: 700; color: ${C.white};
    line-height: 1.2;
  }
  .product-card-desc {
    font-size: 12px; color: ${C.muted}; margin-top: 8px;
    line-height: 1.5; max-height: 0; overflow: hidden;
    transition: max-height 0.4s ease, opacity 0.4s ease;
    opacity: 0;
  }
  .product-card:hover .product-card-desc {
    max-height: 100px; opacity: 1;
  }
  .product-card-accent {
    width: 32px; height: 2px;
    background: ${C.yellow}; margin-bottom: 12px;
    transition: width 0.3s ease;
  }
  .product-card:hover .product-card-accent { width: 56px; }

  /* ── Feature image strip ── */
  .img-strip {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 2px; margin-top: 48px;
  }
  .img-strip-main {
    position: relative; overflow: hidden; aspect-ratio: 16/9;
    grid-column: span 2;
  }
  .img-strip-main img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.55) saturate(0.7);
  }
  .img-strip-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(6,8,15,0.85) 0%, transparent 60%);
    display: flex; align-items: center; padding: 56px;
  }

  /* ── How it works ── */
  .steps-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 2px; margin-top: 48px;
  }
  .step-card {
    background: ${C.surface}; border: 1px solid ${C.border};
    padding: 36px 28px; position: relative; overflow: hidden;
    transition: border-color 0.3s;
  }
  .step-card:hover { border-color: ${C.yellow}; }
  .step-card::before {
    content: ''; position: absolute;
    top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, ${C.yellow}, ${C.cyan});
    transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s ease;
  }
  .step-card:hover::before { transform: scaleX(1); }
  .step-num {
    font-size: 72px; color: rgba(255,214,0,0.08);
    font-weight: 800; line-height: 1;
    position: absolute; top: 12px; right: 16px;
  }
  .step-icon {
    width: 48px; height: 48px;
    background: rgba(255,214,0,0.1);
    border: 1px solid rgba(255,214,0,0.25);
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; margin-bottom: 20px;
  }
  .step-title {
    font-size: 16px; font-weight: 700; color: ${C.white};
    margin-bottom: 10px;
  }
  .step-desc { font-size: 13px; color: ${C.muted}; line-height: 1.7; }

  /* ── QR pay section ── */
  .qr-section {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
    border-bottom: 1px solid ${C.border};
  }
  .qr-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto; min-height: 480px;
  }
  .qr-content { padding: 72px 64px 72px 64px; display: flex; flex-direction: column; justify-content: center; }
  .qr-img { position: relative; overflow: hidden; }
  .qr-img img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.65); }
  .qr-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(270deg, transparent 40%, ${C.surface});
  }
  .mpesa-pill {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(0,212,255,0.08); border: 1px solid rgba(0,212,255,0.25);
    padding: 10px 20px; margin-top: 32px; font-size: 13px;
    color: ${C.cyan}; font-weight: 600; letter-spacing: 0.5px;
  }
  .mpesa-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: ${C.cyan};
    box-shadow: 0 0 8px ${C.cyan};
    animation: pulse-ring 1.5s ease-out infinite;
  }

  /* ── Model table ── */
  .model-table { width: 100%; border-collapse: collapse; margin-top: 48px; }
  .model-table th {
    background: ${C.yellow}; color: ${C.dark};
    font-weight: 700; font-size: 11px; letter-spacing: 1.5px;
    text-transform: uppercase; padding: 14px 20px; text-align: left;
  }
  .model-table th:first-child { width: 40%; }
  .model-table td {
    padding: 14px 20px; font-size: 14px; color: ${C.muted};
    border-bottom: 1px solid ${C.border};
    vertical-align: middle;
  }
  .model-table tr:nth-child(even) td { background: rgba(255,255,255,0.02); }
  .model-table tr:hover td { background: rgba(255,214,0,0.03); }
  .model-table td:first-child { color: ${C.white}; font-weight: 500; }
  .check { color: ${C.yellow}; font-weight: 700; font-size: 16px; }
  .cross { color: ${C.muted}; }
  .rev { color: ${C.cyan}; font-weight: 600; font-size: 13px; }

  /* ── Stats bar ── */
  .stats-bar {
    background: ${C.yellow};
    display: grid; grid-template-columns: repeat(4, 1fr);
  }
  .stat-block {
    padding: 40px 32px;
    border-right: 1px solid rgba(0,0,0,0.12);
  }
  .stat-block:last-child { border-right: none; }
  .stat-big {
    font-size: clamp(36px, 5vw, 56px);
    font-weight: 800; color: ${C.dark}; line-height: 1;
  }
  .stat-label {
    font-size: 12px; font-weight: 600; color: rgba(0,0,0,0.5);
    letter-spacing: 1.2px; text-transform: uppercase; margin-top: 6px;
  }

  /* ── Benefits ── */
  .benefits-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 1px; margin-top: 48px; background: ${C.border};
  }
  .benefit-card {
    background: ${C.surface}; padding: 36px 32px;
    transition: background 0.3s;
  }
  .benefit-card:hover { background: ${C.card}; }
  .benefit-icon {
    font-size: 28px; margin-bottom: 16px; display: block;
  }
  .benefit-title {
    font-size: 16px; font-weight: 700; color: ${C.white};
    margin-bottom: 8px;
  }
  .benefit-desc { font-size: 13px; color: ${C.muted}; line-height: 1.7; }

  /* ── Pilot timeline ── */
  .timeline { margin-top: 48px; }
  .timeline-item {
    display: grid; grid-template-columns: 100px 1fr;
    gap: 0; border-bottom: 1px solid ${C.border};
  }
  .timeline-week {
    padding: 24px 20px;
    background: rgba(255,214,0,0.06);
    border-right: 1px solid ${C.border};
    font-size: 12px; font-weight: 700; color: ${C.yellow};
    letter-spacing: 1px; text-transform: uppercase;
    display: flex; align-items: center;
  }
  .timeline-action {
    padding: 24px 28px; font-size: 14px;
    color: ${C.muted}; line-height: 1.6;
    display: flex; align-items: center;
  }
  .timeline-action strong { color: ${C.white}; }

  /* ── Contact ── */
  .contact-section {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
  }
  .contact-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto; padding: 96px 64px;
    gap: 80px;
  }
  .contact-item {
    display: flex; gap: 16px; align-items: flex-start;
    margin-bottom: 24px;
  }
  .contact-label {
    font-size: 10px; letter-spacing: 2px; text-transform: uppercase;
    color: ${C.muted}; margin-bottom: 4px;
  }
  .contact-value {
    font-size: 15px; color: ${C.white}; font-weight: 500;
  }
  .cta-box {
    background: ${C.yellow};
    padding: 48px 40px;
    display: flex; flex-direction: column; justify-content: center;
  }
  .cta-title {
    font-size: 28px; font-weight: 800; color: ${C.dark};
    line-height: 1.2; margin-bottom: 16px;
  }
  .cta-body { font-size: 14px; color: rgba(0,0,0,0.6); line-height: 1.7; }
  .cta-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: ${C.dark}; color: ${C.yellow};
    padding: 14px 28px; font-size: 13px; font-weight: 700;
    letter-spacing: 1px; text-transform: uppercase;
    margin-top: 28px; cursor: pointer; border: none;
    text-decoration: none; transition: opacity 0.2s;
  }
  .cta-btn:hover { opacity: 0.85; }

  /* ── Footer ── */
  .footer {
    background: ${C.dark}; padding: 24px 64px;
    display: flex; justify-content: space-between; align-items: center;
    border-top: 1px solid ${C.border};
  }
  .footer-brand { font-size: 13px; font-weight: 700; color: ${C.yellow}; }
  .footer-copy { font-size: 11px; color: ${C.muted}; }

  /* ── Print button ── */
  .print-btn {
    position: fixed; bottom: 32px; right: 32px; z-index: 999;
    background: ${C.yellow}; color: ${C.dark};
    border: none; padding: 14px 24px; font-weight: 700;
    font-size: 13px; letter-spacing: 1px; text-transform: uppercase;
    cursor: pointer; display: flex; align-items: center; gap: 8px;
    box-shadow: 0 8px 32px rgba(255,214,0,0.35);
    font-family: 'Outfit', sans-serif;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .print-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 40px rgba(255,214,0,0.5);
  }

  /* ── Print CSS ── */
  @media print {
    .print-btn { display: none !important; }
    .hero { min-height: auto; page-break-after: always; }
    .section, .section-sm { page-break-inside: avoid; }
    body { background: white; color: black; }
  }

  @media (max-width: 768px) {
    .hero-content { padding: 0 24px 48px; }
    .section, .section-sm { padding: 56px 24px; }
    .problem-inner, .qr-inner, .contact-inner { grid-template-columns: 1fr; }
    .steps-grid { grid-template-columns: 1fr 1fr; }
    .product-grid { grid-template-columns: 1fr 1fr; }
    .benefits-grid { grid-template-columns: 1fr; }
    .stats-bar { grid-template-columns: 1fr 1fr; }
    .hero-badge { display: none; }
    .footer { flex-direction: column; gap: 8px; text-align: center; }
  }
`;

// ── Sub-components ────────────────────────────────────────────────────────────

const Logo = () => (
  <div style={{ display: "flex", alignItems: "baseline", gap: 2 }}>
    <span className="bebas" style={{ fontSize: 28, color: C.yellow, letterSpacing: 4 }}>ELIXA</span>
    <span style={{ fontSize: 11, color: C.muted, letterSpacing: 3, marginLeft: 6, fontWeight: 500 }}>SMART CHARGING</span>
  </div>
);

const SectionLabel = ({ children }) => (
  <p className="section-label fade-up">{children}</p>
);

const Rule = () => <hr className="rule-full" style={{ margin: "0 64px" }} />;

// ── Main Component ─────────────────────────────────────────────────────────────
export default function ElixaProfile() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{css}</style>

      {/* ── Print Button ── */}
      <button className="print-btn" onClick={() => window.print()}>
        ⬇ Save as PDF
      </button>

      {/* ════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${IMGS.hero})` }} />
        <div className="hero-gradient" />

        {/* Badge top right */}
        <div className="hero-badge fade-up">
          <div className="hero-badge-year">Company Profile · 2026</div>
          <div className="hero-badge-co" style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 18, letterSpacing: 3, color: C.yellow }}>ELIXA</div>
          <div style={{ fontSize: 10, color: C.muted, marginTop: 4, letterSpacing: 1 }}>NAIROBI, KENYA</div>
        </div>

        <div className="hero-content">
          <div className="hero-tag fade-up">Smart Charging Solutions</div>
          <h1 className="bebas hero-title fade-up delay-1">
            ELI<span>X</span>A
          </h1>
          <div className="hero-tagline fade-up delay-2">
            Hospital-grade powerbank rental infrastructure.<br />
            Zero cost. Passive revenue. 24/7 charging — everywhere your patients wait.
          </div>
          <div className="hero-divider fade-up delay-3" />
          <div className="hero-stats fade-up delay-4">
            {[
              { n: "0 KES", l: "Setup Cost to Hospital" },
              { n: "24/7", l: "Station Uptime" },
              { n: "60s", l: "Full Rental Process" },
              { n: "100%", l: "M-Pesa Compatible" },
            ].map(({ n, l }) => (
              <div key={l}>
                <div className="hero-stat-num">{n}</div>
                <div className="hero-stat-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════
          ABOUT
      ════════════════════════════════════════════════ */}
      <div className="section">
        <SectionLabel>About Elixa</SectionLabel>
        <h2 className="section-title bebas fade-up">Powering the Hospital <em>Experience</em></h2>
        <p className="section-body fade-up delay-1">
          Elixa Smart Charging Solutions is a Nairobi-based technology company specialising
          in powerbank rental infrastructure for healthcare environments. We install, operate
          and maintain powerbank kiosks inside hospitals — at zero capital cost to our partners —
          giving patients, visitors and staff reliable, on-demand device charging around the clock.
        </p>
        <p className="section-body fade-up delay-2" style={{ marginTop: 16 }}>
          Our founders come from clinical and hospital operations backgrounds. We understand the
          rhythms, sensitivities and operational constraints of a healthcare facility from the inside —
          and we've built Elixa to work seamlessly within them.
        </p>
      </div>

      <Rule />

      {/* ════════════════════════════════════════════════
          THE PROBLEM
      ════════════════════════════════════════════════ */}
      <div className="problem-strip">
        <div className="problem-inner">
          <div className="problem-img">
            <img src={IMGS.waiting} alt="Hospital waiting area" loading="lazy"
              onError={e => { e.target.src = IMGS.hospital; }} />
            <div className="problem-img-overlay" />
          </div>
          <div className="problem-content">
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="section-title bebas" style={{ maxWidth: 420 }}>
              Dead Phones in <em>Critical Moments</em>
            </h2>
            {[
              ["📵", "No charging points", "Most hospital waiting areas and lobbies have zero accessible charging infrastructure."],
              ["💳", "Blocked M-Pesa payments", "Patients with dead phones can't pay bills via M-Pesa — creating friction at billing desks."],
              ["👨‍👩‍👧", "Family disconnection", "Families lose contact with loved ones during procedures because their phones are dead."],
              ["🚖", "Stranded after visits", "Visitors can't call transport home when their devices run out mid-visit."],
            ].map(([icon, title, desc]) => (
              <div className="pain-item" key={title}>
                <div className="pain-icon">{icon}</div>
                <div className="pain-text"><strong>{title}. </strong>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PRODUCT SHOWCASE — real photos
      ════════════════════════════════════════════════ */}
      <div className="section" style={{ paddingBottom: 0 }}>
        <SectionLabel>Our Products</SectionLabel>
        <h2 className="section-title bebas">The Elixa <em>Station Range</em></h2>
        <p className="section-body">
          Two station configurations tailored to any hospital environment — compact units
          for corridors and wards, and premium large-screen kiosks for high-traffic lobbies.
        </p>
      </div>

      <div className="product-grid" style={{ maxWidth: 1100, margin: "0 auto", marginTop: 48 }}>
        {[
          { img: IMGS.pb1, tag: "Core Unit", title: "Powerbank Station", desc: "12-slot compact unit. M-Pesa & cash. Fits any waiting area." },
          { img: IMGS.pb2, tag: "Premium", title: "Ad-Screen Kiosk", desc: "24-slot with HD advertising display. QR & card payment. Revenue from ad space." },
          { img: IMGS.pb3, tag: "The Device", title: "6000mAh Powerbank", desc: "Fast-charge. Built-in Type-C, Micro-USB & Lightning cables. Hospital-branded." },
        ].map(({ img, tag, title, desc }) => (
          <div className="product-card" key={title}>
            <img src={img} alt={title} loading="lazy"
              onError={e => { e.target.src = IMGS.tech; }} />
            <div className="product-card-overlay">
              <div className="product-card-tag">{tag}</div>
              <div className="product-card-accent" />
              <div className="product-card-title">{title}</div>
              <div className="product-card-desc">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Wide image strip */}
      <div style={{ maxWidth: 1100, margin: "2px auto 0" }}>
        <div className="img-strip-main">
          <img src={IMGS.charging} alt="Charging in hospital" loading="lazy"
            onError={e => { e.target.src = IMGS.pbhand; }} />
          <div className="img-strip-overlay">
            <div>
              <div className="section-label" style={{ margin: 0 }}>In the Field</div>
              <div className="bebas" style={{ fontSize: 52, color: C.white, marginTop: 8, lineHeight: 1 }}>
                Stay Connected.<br /><span style={{ color: C.yellow }}>Stay Charged.</span>
              </div>
              <p style={{ color: C.muted, fontSize: 15, marginTop: 16, maxWidth: 480, lineHeight: 1.7 }}>
                Elixa powerbanks travel with patients throughout the facility. No desk, no cord, no wait.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          STATS BAR
      ════════════════════════════════════════════════ */}
      <div className="stats-bar">
        {[
          { n: "0 KES", l: "Capital required from hospital" },
          { n: "30 Days", l: "Pilot programme duration" },
          { n: "6,000", l: "mAh per powerbank unit" },
          { n: "100%", l: "Revenue tracked & reported" },
        ].map(({ n, l }) => (
          <div className="stat-block" key={l}>
            <div className="bebas stat-big">{n}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      {/* ════════════════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════════════════ */}
      <div className="section">
        <SectionLabel>How It Works</SectionLabel>
        <h2 className="section-title bebas">Four Steps. <em>Under 60 Seconds.</em></h2>
        <p className="section-body">No app download. No registration. Just scan, pay, and charge.</p>
        <div className="steps-grid">
          {[
            { n: "01", icon: "📍", title: "Approach Station", desc: "Walk to any Elixa kiosk — placed at outpatient waiting areas, maternity wings, lobbies, and casualty units." },
            { n: "02", icon: "📲", title: "Scan QR Code", desc: "Point your phone camera at the station QR code. A payment prompt opens instantly — no app required." },
            { n: "03", icon: "💸", title: "Pay via M-Pesa", desc: "Complete payment (KES 50–100) via M-Pesa Paybill or STK push. A powerbank is released in under 5 seconds." },
            { n: "04", icon: "🔋", title: "Return & Refund", desc: "Return to any Elixa kiosk before leaving. Deposit is automatically refunded to your M-Pesa wallet." },
          ].map(({ n, icon, title, desc }) => (
            <div className="step-card" key={title}>
              <div className="step-num">{n}</div>
              <div className="step-icon">{icon}</div>
              <div className="step-title">{title}</div>
              <div className="step-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          QR / MPESA VISUAL SECTION
      ════════════════════════════════════════════════ */}
      <div className="qr-section">
        <div className="qr-inner">
          <div className="qr-content">
            <SectionLabel>M-Pesa Native</SectionLabel>
            <h2 className="section-title bebas" style={{ maxWidth: 420 }}>
              Built for the <em>Kenyan Market</em>
            </h2>
            <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.8, marginTop: 16, maxWidth: 460 }}>
              Every Kenyan knows M-Pesa. Elixa is designed M-Pesa-first — patients and visitors
              don't need a card, a bank account, or a new app. They pay the same way they pay
              for everything else in their lives.
            </p>
            <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.8, marginTop: 12, maxWidth: 460 }}>
              Our stations also support cash and card where applicable, with full reconciliation
              reports sent to hospital management monthly.
            </p>
            <div className="mpesa-pill">
              <div className="mpesa-dot" />
              M-Pesa · Paybill · STK Push · Cash · Card
            </div>
          </div>
          <div className="qr-img">
            <img src={IMGS.qr} alt="QR code payment scan" loading="lazy"
              onError={e => { e.target.src = IMGS.payment; }} />
            <div className="qr-img-overlay" />
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          BUSINESS MODEL
      ════════════════════════════════════════════════ */}
      <div className="section">
        <SectionLabel>Business Model</SectionLabel>
        <h2 className="section-title bebas">Zero Risk. <em>Shared Upside.</em></h2>
        <p className="section-body">
          Elixa bears 100% of the hardware, software, installation and maintenance costs.
          Your hospital earns a passive commission on every rental — with no staff involvement.
        </p>
        <table className="model-table">
          <thead>
            <tr>
              <th>Responsibility</th>
              <th>Elixa</th>
              <th>Hospital Partner</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Hardware & Kiosks",       "✓ We provide & own",       "No cost"],
              ["Installation",            "✓ Handled by Elixa",       "No involvement"],
              ["Maintenance & Repairs",   "✓ Full SLA coverage",      "No involvement"],
              ["M-Pesa Integration",      "✓ Fully managed",          "No effort required"],
              ["Staff / Operations",      "✓ Elixa only",             "Zero staff needed"],
              ["Revenue Share",           "Primary operator share",   "💰 Passive commission per rental"],
              ["Financial Risk",          "Elixa bears all risk",     "Zero financial exposure"],
              ["Monthly Reports",         "✓ Sent to management",     "Full transparency"],
            ].map(([a, b, c]) => (
              <tr key={a}>
                <td>{a}</td>
                <td className={b.startsWith("✓") ? "check" : "rev"}>{b}</td>
                <td className={c.startsWith("💰") ? "rev" : "cross"}>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ════════════════════════════════════════════════
          BENEFITS
      ════════════════════════════════════════════════ */}
      <Rule />
      <div className="section">
        <SectionLabel>Value to Your Hospital</SectionLabel>
        <h2 className="section-title bebas">Why Hospitals <em>Choose Elixa</em></h2>
        <div className="benefits-grid">
          {[
            ["💰", "Passive Revenue Stream", "Earn commission on every rental — 24 hours a day, 7 days a week — with zero operational input from your team."],
            ["🏥", "Enhanced Patient Experience", "Patients and families rate healthcare facilities higher when connectivity needs are met. Elixa directly improves satisfaction scores."],
            ["📱", "Faster M-Pesa Payments", "Charged phones mean faster bill settlements. Patients pay by M-Pesa without needing to track down a charging point first."],
            ["🔒", "Zero Operational Burden", "No staff, no IT integration, no procurement headaches. Elixa handles everything end-to-end."],
            ["📺", "Advertising Revenue", "Premium stations feature HD screens. We sell ad space to pharmacies, insurers and labs — and share that revenue with you too."],
            ["📊", "Full Transparency", "Monthly reports: rental volumes, peak hours, revenue breakdown. You always know exactly what Elixa is generating for your facility."],
          ].map(([icon, title, desc]) => (
            <div className="benefit-card" key={title}>
              <span className="benefit-icon">{icon}</span>
              <div className="benefit-title">{title}</div>
              <div className="benefit-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PILOT PROGRAMME
      ════════════════════════════════════════════════ */}
      <div className="problem-strip">
        <div className="section-sm" style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionLabel>Pilot Programme</SectionLabel>
          <h2 className="section-title bebas">Start Small. <em>Scale Fast.</em></h2>
          <p className="section-body" style={{ marginBottom: 0 }}>
            We propose a no-commitment 30-day pilot. No paperwork beyond a simple letter of agreement.
            No financial outlay. Just let us prove the concept inside your facility.
          </p>
          <div className="timeline">
            {[
              ["WEEK 1", <><strong>Site Survey.</strong> Elixa team visits to identify optimal kiosk placement — outpatient, maternity, lobby. Your team gives 1–2 hours maximum.</>],
              ["WEEK 1", <><strong>Installation.</strong> We install 1–2 kiosks at agreed locations. Plug-in, tamper-proof, no drilling or renovation needed.</>],
              ["WEEKS 2–4", <><strong>Live Operations.</strong> Elixa manages all collections, M-Pesa reconciliation, and maintenance. You receive daily logs if desired.</>],
              ["DAY 30", <><strong>Joint Review.</strong> We present full usage data, revenue generated, and a proposal for expansion — with no pressure to commit.</>],
            ].map(([week, action], i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-week">{week}</div>
                <div className="timeline-action">{action}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          CONTACT
      ════════════════════════════════════════════════ */}
      <div className="contact-section">
        <div className="contact-inner">
          <div>
            <SectionLabel>Contact Us</SectionLabel>
            <h2 className="section-title bebas" style={{ fontSize: "clamp(32px,4vw,48px)", marginBottom: 40 }}>
              Let's Talk <em>Partnership</em>
            </h2>
            {[
              ["Company",  "Elixa Smart Charging Solutions"],
              ["Location", "Nairobi, Kenya"],
              ["Email",    "info@elixa.co.ke"],
              ["Phone",    "+254 700 000 000"],
              ["Website",  "www.elixa.co.ke"],
            ].map(([label, value]) => (
              <div className="contact-item" key={label}>
                <div>
                  <div className="contact-label">{label}</div>
                  <div className="contact-value">{value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cta-box">
            <div className="cta-title">Ready to Bring Elixa to Your Facility?</div>
            <div className="cta-body">
              Contact us to schedule a free site assessment and pilot proposal.
              No commitment. No cost. Just a conversation about what's possible.
            </div>
            <a className="cta-btn" href="mailto:info@elixa.co.ke">
              ✉ Get in Touch →
            </a>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════ */}
      <footer className="footer">
        <div className="footer-brand">ELIXA SMART CHARGING SOLUTIONS</div>
        <div className="footer-copy">© 2026 Elixa. All rights reserved. Nairobi, Kenya.</div>
        <div className="footer-copy">Confidential — For Recipient Use Only</div>
      </footer>
    </>
  );
}
