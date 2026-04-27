import { useState, useEffect, useRef } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
`;

const IMGS = {
  hero:     "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1800&q=90&auto=format&fit=crop",
  waiting:  "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=1200&q=85&auto=format&fit=crop",
  hospital: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&q=85&auto=format&fit=crop",
  pb1:      "https://images.unsplash.com/photo-1566554738544-d962991c3fee?w=900&q=85&auto=format&fit=crop",
  pb2:      "https://images.unsplash.com/photo-1635861321688-b63d28749a82?w=900&q=85&auto=format&fit=crop",
  pb3:      "https://images.unsplash.com/photo-1614399113305-a127bb2ca893?w=900&q=85&auto=format&fit=crop",
  charging: "https://images.unsplash.com/photo-1622534138722-895a7deb9f49?w=1400&q=85&auto=format&fit=crop",
  pbhand:   "https://images.unsplash.com/photo-1600577231598-31ea4cb50da3?w=900&q=85&auto=format&fit=crop",
  qr:       "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=900&q=85&auto=format&fit=crop",
  payment:  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=85&auto=format&fit=crop",
  tech:     "https://images.unsplash.com/photo-1644571669401-9ab344866592?w=900&q=85&auto=format&fit=crop",
};

// ── Burnt Orange Production Palette ──────────────────────────────────────────
const C = {
  // Backgrounds
  bg:         "#0A0705",        // near-black with warm undertone
  surface:    "#120E0A",        // warm dark surface
  card:       "#1A1310",        // card background
  cardHover:  "#211A15",        // card hover
  border:     "#2E2118",        // warm dark border
  borderHi:   "#4A3020",        // highlighted border

  // Brand
  orange:     "#E8500A",        // PRIMARY — burnt orange
  orangeHi:   "#FF6B2B",        // lighter orange for highlights
  orangeDim:  "#C03D05",        // deeper orange for shadows
  orangeGlow: "rgba(232,80,10,0.18)",

  // Accent
  amber:      "#F5A623",        // warm amber accent
  gold:       "#D4890A",        // muted gold
  cream:      "#FFF3E0",        // warm white/cream

  // Text
  white:      "#FAF5F0",        // warm white text
  muted:      "#8A7060",        // muted warm text
  faint:      "#4A3828",        // very faint text

  // Utility
  dark:       "#060402",        // deepest dark
  success:    "#2ECC71",        // green for check marks
  cyan:       "#00C8B4",        // teal (replaces cold cyan)
};

const css = `
  ${FONTS}

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body {
    background: ${C.bg};
    font-family: 'Outfit', sans-serif;
    color: ${C.white};
    -webkit-font-smoothing: antialiased;
  }

  .bebas { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.04em; }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${C.bg}; }
  ::-webkit-scrollbar-thumb { background: ${C.orange}; border-radius: 2px; }

  /* ── Keyframes ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes pulseGlow {
    0%,100% { box-shadow: 0 0 0 0 rgba(232,80,10,0.5); }
    50%     { box-shadow: 0 0 0 12px rgba(232,80,10,0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes flicker {
    0%,100% { opacity:1; } 48% { opacity:.92; } 52% { opacity:.96; }
  }
  @keyframes lineGrow {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-up  { animation: fadeUp 0.75s cubic-bezier(0.16,1,0.3,1) both; }
  .fade-in  { animation: fadeIn 0.6s ease both; }
  .delay-1  { animation-delay: 0.1s; }
  .delay-2  { animation-delay: 0.22s; }
  .delay-3  { animation-delay: 0.34s; }
  .delay-4  { animation-delay: 0.46s; }
  .delay-5  { animation-delay: 0.58s; }

  /* ══════════════════════════════════════
     NAV BAR
  ══════════════════════════════════════ */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    padding: 0 64px;
    height: 64px;
    display: flex; align-items: center; justify-content: space-between;
    transition: background 0.4s, border-bottom 0.4s;
  }
  .navbar.scrolled {
    background: rgba(10,7,5,0.92);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid ${C.border};
  }
  .nav-logo {
    display: flex; align-items: center; gap: 10px;
  }
  .nav-logo-bolt {
    width: 28px; height: 28px;
    background: ${C.orange};
    clip-path: polygon(50% 0%, 100% 38%, 75% 38%, 100% 100%, 0% 55%, 30% 55%, 0% 0%);
    flex-shrink: 0;
  }
  .nav-logo-text {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px; letter-spacing: 4px; color: ${C.white};
  }
  .nav-right {
    display: flex; align-items: center; gap: 32px;
  }
  .nav-link {
    font-size: 11px; letter-spacing: 2px; text-transform: uppercase;
    color: ${C.muted}; text-decoration: none; font-weight: 600;
    transition: color 0.2s;
  }
  .nav-link:hover { color: ${C.orange}; }
  .nav-cta {
    font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase;
    background: ${C.orange}; color: ${C.white};
    padding: 9px 20px; font-weight: 700; text-decoration: none;
    transition: background 0.2s, transform 0.2s;
    font-family: 'Outfit', sans-serif;
  }
  .nav-cta:hover { background: ${C.orangeHi}; transform: translateY(-1px); }

  /* ══════════════════════════════════════
     HERO
  ══════════════════════════════════════ */
  .hero {
    position: relative; min-height: 100vh;
    display: flex; align-items: flex-end;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background-size: cover; background-position: center 30%;
    filter: brightness(0.28) saturate(0.5);
  }
  .hero-gradient {
    position: absolute; inset: 0;
    background:
      linear-gradient(180deg, rgba(10,7,5,0.4) 0%, transparent 30%, rgba(10,7,5,0.85) 80%, ${C.bg} 100%),
      linear-gradient(90deg, rgba(232,80,10,0.08) 0%, transparent 60%);
  }
  /* Grain texture overlay */
  .hero-grain {
    position: absolute; inset: 0; z-index: 1; opacity: 0.04;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px;
    pointer-events: none;
  }
  /* Orange vertical accent line */
  .hero-line {
    position: absolute; left: 64px; top: 0; bottom: 0; z-index: 2;
    width: 2px;
    background: linear-gradient(180deg, transparent 0%, ${C.orange} 40%, ${C.amber} 70%, transparent 100%);
    opacity: 0.6;
  }
  .hero-content {
    position: relative; z-index: 3;
    width: 100%; padding: 0 88px 80px;
    max-width: 1100px;
  }
  .hero-eyebrow {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 28px;
  }
  .hero-eyebrow-line {
    width: 40px; height: 1px; background: ${C.orange};
    animation: lineGrow 0.8s ease both;
  }
  .hero-eyebrow-text {
    font-size: 11px; letter-spacing: 3px; text-transform: uppercase;
    color: ${C.orange}; font-weight: 700;
  }
  .hero-title {
    font-size: clamp(88px, 13vw, 160px);
    line-height: 0.88;
    color: ${C.white};
    animation: flicker 8s ease-in-out infinite;
    text-shadow: 0 0 120px rgba(232,80,10,0.12);
  }
  .hero-title .accent { color: ${C.orange}; }
  .hero-sub {
    font-size: clamp(14px, 1.8vw, 18px);
    color: ${C.muted}; font-weight: 300;
    margin-top: 24px; max-width: 540px; line-height: 1.75;
  }
  .hero-divider {
    display: flex; align-items: center; gap: 16px;
    margin: 36px 0;
  }
  .hero-divider-bar {
    height: 2px; flex: 1; max-width: 80px;
    background: linear-gradient(90deg, ${C.orange}, ${C.amber});
  }
  .hero-divider-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${C.orange};
    animation: pulseGlow 2s ease-in-out infinite;
  }
  .hero-stats {
    display: flex; gap: 0; flex-wrap: wrap;
  }
  .hero-stat {
    padding: 20px 36px 20px 0;
    border-right: 1px solid ${C.border};
    margin-right: 36px;
  }
  .hero-stat:last-child { border-right: none; }
  .hero-stat-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 40px; color: ${C.orange};
    line-height: 1; letter-spacing: 1px;
    animation: countUp 0.8s ease both;
  }
  .hero-stat-label {
    font-size: 10px; color: ${C.muted};
    letter-spacing: 1.5px; text-transform: uppercase;
    margin-top: 5px; font-weight: 500;
  }
  /* Badge */
  .hero-badge {
    position: absolute; top: 88px; right: 64px; z-index: 4;
    border: 1px solid ${C.borderHi};
    background: rgba(18,14,10,0.88);
    backdrop-filter: blur(16px);
    padding: 20px 28px; text-align: right;
    min-width: 160px;
  }
  .hero-badge::before {
    content: ''; position: absolute; top: 0; right: 0;
    width: 3px; height: 40px; background: ${C.orange};
  }
  .hero-badge-year {
    font-size: 10px; letter-spacing: 2.5px; color: ${C.muted};
    text-transform: uppercase;
  }
  .hero-badge-co {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 20px; letter-spacing: 4px; color: ${C.orange};
    margin-top: 6px; display: block;
  }
  .hero-badge-loc {
    font-size: 10px; color: ${C.faint};
    letter-spacing: 1.5px; margin-top: 3px;
  }

  /* ══════════════════════════════════════
     SECTION LAYOUT
  ══════════════════════════════════════ */
  .section     { padding: 100px 64px; max-width: 1100px; margin: 0 auto; }
  .section-sm  { padding: 72px 64px;  max-width: 1100px; margin: 0 auto; }

  .section-label {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 10px; letter-spacing: 3px; text-transform: uppercase;
    color: ${C.orange}; font-weight: 700; margin-bottom: 18px;
  }
  .section-label::before {
    content: ''; width: 16px; height: 1px; background: ${C.orange};
  }
  .section-title {
    font-size: clamp(38px, 5.5vw, 62px);
    line-height: 1.02; color: ${C.white};
  }
  .section-title em { color: ${C.orange}; font-style: normal; }
  .section-body {
    font-size: 16px; color: ${C.muted}; line-height: 1.85;
    max-width: 580px; margin-top: 20px;
  }

  .rule-full {
    border: none; height: 1px;
    background: linear-gradient(90deg, transparent, ${C.border} 20%, ${C.border} 80%, transparent);
    margin: 0;
  }

  /* ══════════════════════════════════════
     ABOUT — side layout
  ══════════════════════════════════════ */
  .about-grid {
    display: grid; grid-template-columns: 1.1fr 0.9fr;
    gap: 80px; align-items: center; margin-top: 0;
  }
  .about-right {
    display: flex; flex-direction: column; gap: 24px;
  }
  .about-stat-row {
    display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
    margin-top: 8px;
  }
  .about-stat-block {
    background: ${C.surface}; border: 1px solid ${C.border};
    padding: 24px 20px;
    transition: border-color 0.3s;
  }
  .about-stat-block:hover { border-color: ${C.orange}; }
  .about-stat-n {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 40px; color: ${C.orange}; line-height: 1;
  }
  .about-stat-l {
    font-size: 11px; color: ${C.muted};
    letter-spacing: 1px; text-transform: uppercase; margin-top: 4px;
  }
  .about-pill {
    display: inline-flex; align-items: center; gap: 8px;
    background: ${C.orangeGlow}; border: 1px solid ${C.borderHi};
    padding: 8px 16px; font-size: 12px; color: ${C.orange};
    font-weight: 600; letter-spacing: 0.5px;
    align-self: flex-start;
  }
  .about-pill-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${C.orange};
    animation: pulseGlow 2s ease-in-out infinite;
  }

  /* ══════════════════════════════════════
     PROBLEM STRIP
  ══════════════════════════════════════ */
  .problem-strip {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
    border-bottom: 1px solid ${C.border};
  }
  .problem-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto; min-height: 540px;
  }
  .problem-img {
    position: relative; overflow: hidden;
  }
  .problem-img img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.5) saturate(0.5) sepia(0.3);
  }
  .problem-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, transparent 30%, ${C.surface});
  }
  /* Orange corner accent */
  .problem-img::after {
    content: ''; position: absolute;
    bottom: 0; left: 0; width: 60px; height: 4px;
    background: ${C.orange};
  }
  .problem-content {
    padding: 72px 56px;
    display: flex; flex-direction: column; justify-content: center;
  }
  .pain-list { margin-top: 28px; display: flex; flex-direction: column; gap: 20px; }
  .pain-item {
    display: flex; gap: 16px; align-items: flex-start;
    padding: 16px;
    border: 1px solid transparent;
    transition: border-color 0.3s, background 0.3s;
  }
  .pain-item:hover {
    border-color: ${C.border};
    background: rgba(255,255,255,0.02);
  }
  .pain-icon {
    width: 38px; height: 38px; flex-shrink: 0;
    background: ${C.orangeGlow};
    border: 1px solid ${C.borderHi};
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
  }
  .pain-text { font-size: 14px; color: ${C.muted}; line-height: 1.75; }
  .pain-text strong { color: ${C.white}; font-weight: 600; display: block; margin-bottom: 2px; }

  /* ══════════════════════════════════════
     PRODUCT GRID
  ══════════════════════════════════════ */
  .product-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 3px; margin-top: 52px;
  }
  .product-card {
    position: relative; overflow: hidden;
    aspect-ratio: 3/4; cursor: pointer;
    background: ${C.card};
  }
  .product-card img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.7s cubic-bezier(0.16,1,0.3,1), filter 0.5s;
    filter: brightness(0.65) saturate(0.7);
  }
  .product-card:hover img {
    transform: scale(1.08);
    filter: brightness(0.45) saturate(0.4);
  }
  .product-card-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(0deg, rgba(10,7,5,0.97) 0%, rgba(10,7,5,0.4) 55%, transparent 100%);
    display: flex; flex-direction: column; justify-content: flex-end;
    padding: 32px 26px;
  }
  /* Orange top indicator */
  .product-card-indicator {
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: ${C.orange}; transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .product-card:hover .product-card-indicator { transform: scaleX(1); }
  .product-card-tag {
    font-size: 10px; letter-spacing: 2.5px; color: ${C.orange};
    text-transform: uppercase; font-weight: 700; margin-bottom: 8px;
  }
  .product-card-title {
    font-size: 22px; font-weight: 800; color: ${C.white}; line-height: 1.15;
  }
  .product-card-desc {
    font-size: 12px; color: ${C.muted}; margin-top: 10px; line-height: 1.6;
    max-height: 0; overflow: hidden; opacity: 0;
    transition: max-height 0.45s ease, opacity 0.35s ease;
  }
  .product-card:hover .product-card-desc { max-height: 120px; opacity: 1; }

  /* Feature banner */
  .feature-banner {
    position: relative; overflow: hidden;
    max-width: 1100px; margin: 3px auto 0;
    aspect-ratio: 21/7;
  }
  .feature-banner img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.45) saturate(0.5) sepia(0.3);
  }
  .feature-banner-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(10,7,5,0.9) 0%, rgba(10,7,5,0.5) 50%, transparent 100%);
    display: flex; align-items: center; padding: 0 64px;
  }
  .feature-banner-tag {
    font-size: 10px; letter-spacing: 3px; text-transform: uppercase;
    color: ${C.orange}; font-weight: 700; margin-bottom: 12px;
  }
  .feature-banner-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(44px, 6vw, 72px); line-height: 1;
    color: ${C.white};
  }
  .feature-banner-title span { color: ${C.orange}; }
  .feature-banner-sub {
    font-size: 14px; color: ${C.muted}; margin-top: 14px;
    max-width: 440px; line-height: 1.7;
  }

  /* ══════════════════════════════════════
     STATS BAR
  ══════════════════════════════════════ */
  .stats-bar {
    background: ${C.orange};
    display: grid; grid-template-columns: repeat(4, 1fr);
    position: relative; overflow: hidden;
  }
  .stats-bar::before {
    content: 'ELIXA';
    position: absolute; right: -20px; top: 50%; transform: translateY(-50%);
    font-family: 'Bebas Neue', sans-serif;
    font-size: 160px; color: rgba(0,0,0,0.07);
    letter-spacing: 8px; line-height: 1; pointer-events: none;
  }
  .stat-block {
    padding: 44px 36px;
    border-right: 1px solid rgba(0,0,0,0.1);
    position: relative;
  }
  .stat-block:last-child { border-right: none; }
  .stat-big {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(40px, 5.5vw, 60px);
    color: ${C.dark}; line-height: 1;
  }
  .stat-label {
    font-size: 11px; font-weight: 700; color: rgba(0,0,0,0.5);
    letter-spacing: 1.2px; text-transform: uppercase; margin-top: 6px;
  }

  /* ══════════════════════════════════════
     HOW IT WORKS
  ══════════════════════════════════════ */
  .steps-grid {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 3px; margin-top: 52px;
  }
  .step-card {
    background: ${C.surface}; border: 1px solid ${C.border};
    padding: 40px 28px; position: relative; overflow: hidden;
    transition: border-color 0.3s, background 0.3s;
    cursor: default;
  }
  .step-card:hover { border-color: ${C.borderHi}; background: ${C.card}; }
  .step-card::after {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: ${C.orange}; transform: scaleX(0); transform-origin: left;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .step-card:hover::after { transform: scaleX(1); }
  .step-num {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 80px; color: rgba(232,80,10,0.07);
    line-height: 1; position: absolute; top: 8px; right: 12px;
    letter-spacing: -2px;
  }
  .step-icon {
    width: 50px; height: 50px;
    background: ${C.orangeGlow};
    border: 1px solid ${C.borderHi};
    display: flex; align-items: center; justify-content: center;
    font-size: 22px; margin-bottom: 22px;
  }
  .step-title { font-size: 16px; font-weight: 700; color: ${C.white}; margin-bottom: 12px; }
  .step-desc  { font-size: 13px; color: ${C.muted}; line-height: 1.75; }
  .step-connector {
    position: absolute; top: 50px; right: -2px;
    width: 3px; height: 3px; border-radius: 50%;
    background: ${C.orange}; z-index: 1;
  }

  /* ══════════════════════════════════════
     M-PESA / QR SECTION
  ══════════════════════════════════════ */
  .mpesa-section {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
    border-bottom: 1px solid ${C.border};
  }
  .mpesa-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto; min-height: 500px;
  }
  .mpesa-content {
    padding: 80px 68px; display: flex;
    flex-direction: column; justify-content: center;
  }
  .mpesa-img { position: relative; overflow: hidden; }
  .mpesa-img img {
    width: 100%; height: 100%; object-fit: cover;
    filter: brightness(0.55) saturate(0.5) sepia(0.25);
  }
  .mpesa-img-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(270deg, transparent 35%, ${C.surface});
  }
  .mpesa-chips {
    display: flex; flex-wrap: wrap; gap: 8px; margin-top: 32px;
  }
  .mpesa-chip {
    display: inline-flex; align-items: center; gap: 7px;
    background: rgba(232,80,10,0.08); border: 1px solid ${C.borderHi};
    padding: 8px 16px; font-size: 12px; color: ${C.orange};
    font-weight: 600; letter-spacing: 0.5px;
  }
  .mpesa-chip-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: ${C.orange};
    animation: pulseGlow 2s ease-in-out infinite;
  }

  /* ══════════════════════════════════════
     BUSINESS MODEL TABLE
  ══════════════════════════════════════ */
  .model-table { width: 100%; border-collapse: collapse; margin-top: 52px; }
  .model-table th {
    background: ${C.orange}; color: ${C.white};
    font-weight: 700; font-size: 11px; letter-spacing: 1.5px;
    text-transform: uppercase; padding: 16px 22px; text-align: left;
  }
  .model-table th:first-child { width: 38%; }
  .model-table th:nth-child(2) { background: ${C.orangeDim}; }
  .model-table td {
    padding: 15px 22px; font-size: 14px; color: ${C.muted};
    border-bottom: 1px solid ${C.border}; vertical-align: middle;
    transition: background 0.2s;
  }
  .model-table tr:hover td { background: rgba(232,80,10,0.04); }
  .model-table td:first-child { color: ${C.white}; font-weight: 500; }
  .model-table tr:nth-child(even) td { background: rgba(255,255,255,0.015); }
  .model-table tr:nth-child(even):hover td { background: rgba(232,80,10,0.04); }
  .td-check  { color: ${C.orange}; font-weight: 700; font-size: 15px; }
  .td-rev    { color: ${C.amber};  font-weight: 600; font-size: 13px; }
  .td-cross  { color: ${C.muted}; }

  /* ══════════════════════════════════════
     BENEFITS GRID
  ══════════════════════════════════════ */
  .benefits-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 2px; margin-top: 52px; background: ${C.border};
  }
  .benefit-card {
    background: ${C.surface}; padding: 40px 34px;
    transition: background 0.3s;
    position: relative; overflow: hidden;
  }
  .benefit-card::before {
    content: ''; position: absolute;
    left: 0; top: 0; bottom: 0; width: 3px;
    background: ${C.orange}; transform: scaleY(0); transform-origin: bottom;
    transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
  }
  .benefit-card:hover { background: ${C.card}; }
  .benefit-card:hover::before { transform: scaleY(1); }
  .benefit-icon {
    font-size: 30px; margin-bottom: 18px; display: block;
  }
  .benefit-title {
    font-size: 16px; font-weight: 700; color: ${C.white}; margin-bottom: 10px;
  }
  .benefit-desc { font-size: 13px; color: ${C.muted}; line-height: 1.75; }

  /* ══════════════════════════════════════
     PILOT TIMELINE
  ══════════════════════════════════════ */
  .timeline { margin-top: 52px; border: 1px solid ${C.border}; }
  .timeline-item {
    display: grid; grid-template-columns: 120px 1fr;
    border-bottom: 1px solid ${C.border};
    transition: background 0.3s;
  }
  .timeline-item:last-child { border-bottom: none; }
  .timeline-item:hover { background: rgba(232,80,10,0.03); }
  .timeline-week {
    padding: 26px 20px;
    background: rgba(232,80,10,0.05);
    border-right: 1px solid ${C.border};
    font-size: 10px; font-weight: 800; color: ${C.orange};
    letter-spacing: 1.5px; text-transform: uppercase;
    display: flex; align-items: center; justify-content: center;
    text-align: center; line-height: 1.4;
  }
  .timeline-action {
    padding: 26px 32px; font-size: 14px;
    color: ${C.muted}; line-height: 1.7;
    display: flex; align-items: center;
  }
  .timeline-action strong { color: ${C.white}; font-weight: 700; }

  /* ══════════════════════════════════════
     SUSTAINABILITY STRIP
  ══════════════════════════════════════ */
  .sustain-strip {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
    border-bottom: 1px solid ${C.border};
  }
  .sustain-inner {
    display: grid; grid-template-columns: repeat(4, 1fr);
    max-width: 1100px; margin: 0 auto;
  }
  .sustain-block {
    padding: 48px 32px;
    border-right: 1px solid ${C.border};
    text-align: center;
    transition: background 0.3s;
  }
  .sustain-block:last-child { border-right: none; }
  .sustain-block:hover { background: ${C.card}; }
  .sustain-icon { font-size: 32px; margin-bottom: 16px; }
  .sustain-title {
    font-size: 13px; font-weight: 700; color: ${C.white};
    margin-bottom: 8px;
  }
  .sustain-desc { font-size: 12px; color: ${C.muted}; line-height: 1.65; }
  .sdg-badges {
    display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;
    margin-top: 12px;
  }
  .sdg-badge {
    font-size: 9px; letter-spacing: 1px; font-weight: 800;
    color: ${C.dark}; background: ${C.orange};
    padding: 3px 8px; text-transform: uppercase;
  }

  /* ══════════════════════════════════════
     CONTACT
  ══════════════════════════════════════ */
  .contact-section {
    background: ${C.surface};
    border-top: 1px solid ${C.border};
  }
  .contact-inner {
    display: grid; grid-template-columns: 1fr 1fr;
    max-width: 1100px; margin: 0 auto; padding: 100px 64px;
    gap: 80px; align-items: start;
  }
  .contact-item {
    display: flex; align-items: flex-start; gap: 18px;
    margin-bottom: 28px; padding-bottom: 28px;
    border-bottom: 1px solid ${C.border};
  }
  .contact-item:last-child { border-bottom: none; }
  .contact-icon {
    width: 36px; height: 36px; flex-shrink: 0;
    background: ${C.orangeGlow}; border: 1px solid ${C.borderHi};
    display: flex; align-items: center; justify-content: center;
    font-size: 14px;
  }
  .contact-label {
    font-size: 10px; letter-spacing: 2px; text-transform: uppercase;
    color: ${C.muted}; margin-bottom: 5px;
  }
  .contact-value { font-size: 15px; color: ${C.white}; font-weight: 500; }
  .cta-box {
    background: ${C.orange};
    padding: 52px 44px;
    position: relative; overflow: hidden;
  }
  .cta-box::before {
    content: '⚡'; position: absolute;
    right: -10px; bottom: -20px;
    font-size: 160px; opacity: 0.07;
    pointer-events: none;
  }
  .cta-title {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 40px; color: ${C.white};
    line-height: 1.1; margin-bottom: 16px; letter-spacing: 1px;
  }
  .cta-body { font-size: 14px; color: rgba(255,255,255,0.7); line-height: 1.75; }
  .cta-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: ${C.dark}; color: ${C.orange};
    padding: 15px 30px; font-size: 12px; font-weight: 800;
    letter-spacing: 2px; text-transform: uppercase;
    margin-top: 32px; cursor: pointer; border: none;
    text-decoration: none; transition: opacity 0.2s, transform 0.2s;
    font-family: 'Outfit', sans-serif;
  }
  .cta-btn:hover { opacity: 0.88; transform: translateY(-2px); }

  /* ══════════════════════════════════════
     FOOTER
  ══════════════════════════════════════ */
  .footer {
    background: ${C.dark}; padding: 28px 64px;
    display: flex; justify-content: space-between; align-items: center;
    border-top: 1px solid ${C.border};
    flex-wrap: wrap; gap: 12px;
  }
  .footer-brand {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 16px; letter-spacing: 4px; color: ${C.orange};
  }
  .footer-copy { font-size: 11px; color: ${C.muted}; letter-spacing: 0.5px; }

  /* ══════════════════════════════════════
     PRINT BUTTON
  ══════════════════════════════════════ */
  .print-btn {
    position: fixed; bottom: 36px; right: 36px; z-index: 999;
    background: ${C.orange}; color: ${C.white};
    border: none; padding: 14px 26px; font-weight: 800;
    font-size: 11px; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; display: flex; align-items: center; gap: 8px;
    box-shadow: 0 8px 32px rgba(232,80,10,0.45);
    font-family: 'Outfit', sans-serif;
    transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
  }
  .print-btn:hover {
    background: ${C.orangeHi};
    transform: translateY(-3px);
    box-shadow: 0 16px 48px rgba(232,80,10,0.55);
  }

  /* ══════════════════════════════════════
     PRINT / PDF
  ══════════════════════════════════════ */
  @media print {
    .print-btn, .navbar { display: none !important; }
    .hero { min-height: auto; page-break-after: always; }
    .section, .section-sm { page-break-inside: avoid; }
    body { background: white !important; color: black !important; }
  }

  /* ══════════════════════════════════════
     RESPONSIVE
  ══════════════════════════════════════ */
  @media (max-width: 900px) {
    .navbar { padding: 0 28px; }
    .nav-right .nav-link { display: none; }
    .hero-content { padding: 0 32px 56px; }
    .hero-line { left: 28px; }
    .section, .section-sm { padding: 60px 28px; }
    .about-grid { grid-template-columns: 1fr; gap: 40px; }
    .problem-inner, .mpesa-inner, .contact-inner { grid-template-columns: 1fr; }
    .problem-img { aspect-ratio: 16/7; }
    .mpesa-img  { aspect-ratio: 16/7; }
    .steps-grid { grid-template-columns: 1fr 1fr; }
    .product-grid { grid-template-columns: 1fr 1fr; }
    .benefits-grid { grid-template-columns: 1fr; }
    .stats-bar { grid-template-columns: 1fr 1fr; }
    .sustain-inner { grid-template-columns: 1fr 1fr; }
    .hero-badge { display: none; }
    .footer { flex-direction: column; text-align: center; padding: 24px 28px; }
    .contact-inner { padding: 60px 28px; gap: 48px; }
  }
  @media (max-width: 560px) {
    .steps-grid { grid-template-columns: 1fr; }
    .product-grid { grid-template-columns: 1fr; }
    .about-stat-row { grid-template-columns: 1fr; }
    .sustain-inner { grid-template-columns: 1fr; }
    .hero-stat { padding: 16px 24px 16px 0; }
  }
`;

// ── Sub-components ────────────────────────────────────────────────────────────

const Logo = () => (
  <div className="nav-logo">
    <div className="nav-logo-bolt" />
    <span className="nav-logo-text">ELIXA</span>
  </div>
);

const SectionLabel = ({ children }) => (
  <p className="section-label fade-up">{children}</p>
);

const Rule = () => <hr className="rule-full" />;

// ── Main Component ─────────────────────────────────────────────────────────────
export default function ElixaProfile() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{css}</style>

      {/* ── Navbar ── */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <Logo />
        <div className="nav-right">
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#solution">Solution</a>
          <a className="nav-link" href="#model">Model</a>
          <a className="nav-link" href="#pilot">Pilot</a>
          <a className="nav-cta" href="mailto:kimnjiru2708@gmail.com">Get in Touch</a>
        </div>
      </nav>

      {/* ── Save PDF ── */}
      <button className="print-btn" onClick={() => window.print()}>
        ⬇ Save as PDF
      </button>

      {/* ════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${IMGS.hero})` }} />
        <div className="hero-gradient" />
        <div className="hero-grain" />
        <div className="hero-line" />

        <div className="hero-badge fade-in delay-2">
          <div className="hero-badge-year">Company Profile · 2026</div>
          <span className="hero-badge-co">ELIXA</span>
          <div className="hero-badge-loc">NAIROBI, KENYA</div>
        </div>

        <div className="hero-content">
          <div className="hero-eyebrow fade-up">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Smart Charging Solutions</span>
          </div>
          <h1 className="bebas hero-title fade-up delay-1">
            ELI<span className="accent">X</span>A
          </h1>
          <p className="hero-sub fade-up delay-2">
            Hospital-grade powerbank rental infrastructure.<br />
            Zero cost. Passive revenue. 24/7 charging — everywhere your patients wait.
          </p>
          <div className="hero-divider fade-up delay-3">
            <div className="hero-divider-bar" />
            <div className="hero-divider-dot" />
          </div>
          <div className="hero-stats fade-up delay-4">
            {[
              { n: "0 KES",  l: "Setup Cost to Hospital" },
              { n: "24/7",   l: "Station Uptime" },
              { n: "60s",    l: "Full Rental Process" },
              { n: "100%",   l: "M-Pesa Compatible" },
            ].map(({ n, l }) => (
              <div className="hero-stat" key={l}>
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
      <div id="about" className="section">
        <div className="about-grid">
          <div>
            <SectionLabel>About Elixa</SectionLabel>
            <h2 className="section-title bebas fade-up">
              Powering the Hospital <em>Experience</em>
            </h2>
            <p className="section-body fade-up delay-1">
              Elixa Smart Charging Solutions is a Nairobi-based technology company specialising
              in powerbank rental infrastructure for healthcare environments. We install, operate
              and maintain powerbank kiosks inside hospitals — at zero capital cost to our partners —
              giving patients, visitors and staff reliable, on-demand device charging around the clock.
            </p>
            <p className="section-body fade-up delay-2" style={{ marginTop: 16 }}>
              Our founder comes from a clinical and hospital operations background. We understand the
              rhythms, sensitivities and operational constraints of a healthcare facility from the
              inside — and we've built Elixa to work seamlessly within them.
            </p>
            <div className="about-pill fade-up delay-3" style={{ marginTop: 28 }}>
              <div className="about-pill-dot" />
              Keeping Kenya's digital economy charged
            </div>
          </div>
          <div className="about-right fade-up delay-2">
            <div className="about-stat-row">
              {[
                { n: "0 KES", l: "Capital cost to hospital" },
                { n: "30", l: "Day pilot programme" },
                { n: "6K", l: "mAh per powerbank" },
                { n: "100%", l: "M-Pesa native" },
              ].map(({ n, l }) => (
                <div className="about-stat-block" key={l}>
                  <div className="about-stat-n">{n}</div>
                  <div className="about-stat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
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
            <div className="pain-list">
              {[
                ["📵", "No charging points",      "Most hospital waiting areas and lobbies have zero accessible charging infrastructure."],
                ["💳", "Blocked M-Pesa payments", "Patients with dead phones can't pay bills via M-Pesa — creating friction at billing desks."],
                ["👨‍👩‍👧", "Family disconnection",   "Families lose contact with loved ones during procedures because their phones are dead."],
                ["🚖", "Stranded after visits",   "Visitors can't call transport home when their devices run out mid-visit."],
              ].map(([icon, title, desc]) => (
                <div className="pain-item" key={title}>
                  <div className="pain-icon">{icon}</div>
                  <div className="pain-text">
                    <strong>{title}</strong>
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PRODUCTS
      ════════════════════════════════════════════════ */}
      <div id="solution" className="section" style={{ paddingBottom: 0 }}>
        <SectionLabel>Our Products</SectionLabel>
        <h2 className="section-title bebas">The Elixa <em>Station Range</em></h2>
        <p className="section-body">
          Two station configurations tailored to any hospital environment — compact units
          for corridors and wards, and premium large-screen kiosks for high-traffic lobbies.
        </p>
      </div>

      <div className="product-grid" style={{ maxWidth: 1100, margin: "0 auto", marginTop: 52 }}>
        {[
          { img: IMGS.pb1, tag: "Core Unit",   title: "Powerbank Station",   desc: "12-slot compact unit. M-Pesa & cash. Fits any corridor or waiting area. Plug-in, tamper-proof." },
          { img: IMGS.pb2, tag: "Premium",     title: "Ad-Screen Kiosk",     desc: "24-slot with HD advertising display. QR, card & M-Pesa payment. Revenue from ad space." },
          { img: IMGS.pb3, tag: "The Device",  title: "6,000mAh Powerbank",  desc: "Fast-charge. Built-in USB-C, Micro-USB & Lightning cables. Hospital-branded." },
        ].map(({ img, tag, title, desc }) => (
          <div className="product-card" key={title}>
            <div className="product-card-indicator" />
            <img src={img} alt={title} loading="lazy"
              onError={e => { e.target.src = IMGS.tech; }} />
            <div className="product-card-overlay">
              <div className="product-card-tag">{tag}</div>
              <div className="product-card-title">{title}</div>
              <div className="product-card-desc">{desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="feature-banner" style={{ maxWidth: 1100, margin: "3px auto 0" }}>
        <img src={IMGS.charging} alt="Charging in hospital" loading="lazy"
          onError={e => { e.target.src = IMGS.pbhand; }} />
        <div className="feature-banner-overlay">
          <div>
            <div className="feature-banner-tag">In the Field</div>
            <div className="feature-banner-title bebas">
              Stay Connected.<br /><span>Stay Charged.</span>
            </div>
            <p className="feature-banner-sub">
              Elixa powerbanks travel with patients throughout the facility.
              No desk, no cord, no wait.
            </p>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          STATS BAR
      ════════════════════════════════════════════════ */}
      <div className="stats-bar">
        {[
          { n: "0 KES",  l: "Capital required from hospital" },
          { n: "30 Days", l: "Pilot programme duration" },
          { n: "6,000",  l: "mAh per powerbank unit" },
          { n: "100%",   l: "Revenue tracked & reported" },
        ].map(({ n, l }) => (
          <div className="stat-block" key={l}>
            <div className="stat-big">{n}</div>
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
            { n: "01", icon: "📍", title: "Approach Station",  desc: "Walk to any Elixa kiosk — placed at outpatient waiting areas, maternity wings, lobbies, and casualty units." },
            { n: "02", icon: "📲", title: "Scan QR Code",      desc: "Point your phone camera at the station QR code. A payment prompt opens instantly — no app required." },
            { n: "03", icon: "💸", title: "Pay via M-Pesa",    desc: "Complete payment (KES 50–100) via M-Pesa Paybill or STK Push. A powerbank releases in under 5 seconds." },
            { n: "04", icon: "🔋", title: "Return & Refund",   desc: "Return to any Elixa kiosk before leaving. Deposit is automatically refunded to your M-Pesa wallet." },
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
          M-PESA SECTION
      ════════════════════════════════════════════════ */}
      <div className="mpesa-section">
        <div className="mpesa-inner">
          <div className="mpesa-content">
            <SectionLabel>M-Pesa Native</SectionLabel>
            <h2 className="section-title bebas" style={{ maxWidth: 420 }}>
              Built for the <em>Kenyan Market</em>
            </h2>
            <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.85, marginTop: 18, maxWidth: 460 }}>
              Every Kenyan knows M-Pesa. Elixa is designed M-Pesa-first — patients and visitors
              don't need a card, a bank account, or a new app. They pay the same way they pay
              for everything else in their lives.
            </p>
            <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.85, marginTop: 14, maxWidth: 460 }}>
              Our stations also support cash and card where applicable, with full reconciliation
              reports sent to hospital management monthly.
            </p>
            <div className="mpesa-chips">
              {["M-Pesa", "Paybill", "STK Push", "Cash", "Card"].map(chip => (
                <div className="mpesa-chip" key={chip}>
                  <div className="mpesa-chip-dot" />
                  {chip}
                </div>
              ))}
            </div>
          </div>
          <div className="mpesa-img">
            <img src={IMGS.qr} alt="QR code payment scan" loading="lazy"
              onError={e => { e.target.src = IMGS.payment; }} />
            <div className="mpesa-img-overlay" />
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          BUSINESS MODEL
      ════════════════════════════════════════════════ */}
      <div id="model" className="section">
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
              ["Hardware & Kiosks",     "✓ We provide & own",     "No cost"],
              ["Installation",          "✓ Handled by Elixa",     "No involvement"],
              ["Maintenance & Repairs", "✓ Full SLA coverage",    "No involvement"],
              ["M-Pesa Integration",    "✓ Fully managed",        "No effort required"],
              ["Staff / Operations",    "✓ Elixa only",           "Zero staff needed"],
              ["Revenue Share",         "Primary operator share", "💰 Passive commission per rental"],
              ["Financial Risk",        "Elixa bears all risk",   "Zero financial exposure"],
              ["Monthly Reports",       "✓ Sent to management",   "Full transparency"],
            ].map(([a, b, c]) => (
              <tr key={a}>
                <td>{a}</td>
                <td className={b.startsWith("✓") ? "td-check" : "td-rev"}>{b}</td>
                <td className={c.startsWith("💰") ? "td-rev" : "td-cross"}>{c}</td>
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
            ["💰", "Passive Revenue Stream",       "Earn commission on every rental — 24 hours a day, 7 days a week — with zero operational input from your team."],
            ["🏥", "Enhanced Patient Experience",  "Patients and families rate healthcare facilities higher when connectivity needs are met. Elixa directly improves satisfaction scores."],
            ["📱", "Faster M-Pesa Payments",       "Charged phones mean faster bill settlements. Patients pay by M-Pesa without needing to track down a charging point first."],
            ["🔒", "Zero Operational Burden",      "No staff, no IT integration, no procurement headaches. Elixa handles everything end-to-end."],
            ["📺", "Advertising Revenue",          "Premium stations feature HD screens. We sell ad space to pharmacies, insurers and labs — and share that revenue with you too."],
            ["📊", "Full Transparency",            "Monthly reports: rental volumes, peak hours, revenue breakdown. You always know exactly what Elixa is generating for your facility."],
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
          SUSTAINABILITY
      ════════════════════════════════════════════════ */}
      <div className="sustain-strip">
        <div className="sustain-inner">
          {[
            { icon: "☀️", title: "Solar-Ready Infrastructure", desc: "Designed for seamless solar panel integration as renewable energy matures across Kenya.", sdgs: [] },
            { icon: "♻️", title: "Circular Economy",          desc: "Shared-use powerbanks reduce device waste. Batteries are maintained and responsibly recycled.", sdgs: [] },
            { icon: "⚡", title: "Energy Efficiency",         desc: "Smart standby modes and IoT-managed charging cycles minimise network energy draw.", sdgs: [] },
            { icon: "🌍", title: "UN SDG Alignment",          desc: "Every station deployed contributes to Kenya's digital and sustainability goals.", sdgs: ["SDG 7","SDG 9","SDG 11","SDG 13"] },
          ].map(({ icon, title, desc, sdgs }) => (
            <div className="sustain-block" key={title}>
              <div className="sustain-icon">{icon}</div>
              <div className="sustain-title">{title}</div>
              <div className="sustain-desc">{desc}</div>
              {sdgs.length > 0 && (
                <div className="sdg-badges">
                  {sdgs.map(s => <span className="sdg-badge" key={s}>{s}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          PILOT PROGRAMME
      ════════════════════════════════════════════════ */}
      <div id="pilot" className="section">
        <SectionLabel>Pilot Programme</SectionLabel>
        <h2 className="section-title bebas">Start Small. <em>Scale Fast.</em></h2>
        <p className="section-body">
          We propose a no-commitment 30-day pilot. No paperwork beyond a simple letter of
          agreement. No financial outlay. Just let us prove the concept inside your facility.
        </p>
        <div className="timeline">
          {[
            ["WEEK 1",    <><strong>Site Survey.</strong> Elixa team visits to identify optimal kiosk placement — outpatient, maternity, lobby. Your team gives 1–2 hours maximum.</>],
            ["WEEK 1",    <><strong>Installation.</strong> We install 1–2 kiosks at agreed locations. Plug-in, tamper-proof, no drilling or renovation needed.</>],
            ["WEEKS 2–4", <><strong>Live Operations.</strong> Elixa manages all collections, M-Pesa reconciliation, and maintenance. You receive daily logs if desired.</>],
            ["DAY 30",    <><strong>Joint Review.</strong> We present full usage data, revenue generated, and a proposal for expansion — with no pressure to commit.</>],
          ].map(([week, action], i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-week">{week}</div>
              <div className="timeline-action">{action}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          CONTACT
      ════════════════════════════════════════════════ */}
      <div className="contact-section">
        <div className="contact-inner">
          <div>
            <SectionLabel>Contact Us</SectionLabel>
            <h2 className="section-title bebas" style={{ fontSize: "clamp(32px,4.5vw,50px)", marginBottom: 44 }}>
              Let's Talk <em>Partnership</em>
            </h2>
            {[
              ["🏢", "Company",  "Elixa Smart Charging Solutions"],
              ["📍", "Location", "Nairobi, Kenya"],
              ["📧", "Email",    "kimnjiru2708@gmail.com"],
              ["📞", "Phone",    "+254 703 759 343"],
              ["👤", "Founder",  "Tony Kimathi — CEO"],
            ].map(([icon, label, value]) => (
              <div className="contact-item" key={label}>
                <div className="contact-icon">{icon}</div>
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
            <a className="cta-btn" href="mailto:kimnjiru2708@gmail.com">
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
