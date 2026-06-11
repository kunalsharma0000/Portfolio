import React, { useState, useEffect, useRef } from "react";
import kunal from "../../assets/image/kunal.png";
import resume from "../../assets/image/resume.pdf";
import { Link } from "react-router-dom";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600&display=swap');

  .gm-hero {
    --clr-bg:       #0a0f1e;
    --clr-surface:  #111a2e;
    --clr-accent:   #f59e0b;
    --clr-accent2:  #fbbf24;
    --clr-text:     #cbd5e1;
    --clr-text-hi:  #f1f5f9;
    --clr-border:   rgba(245, 158, 11, 0.18);
    --font-display: 'Playfair Display', serif;
    --font-body:    'Outfit', sans-serif;
  }

  .gm-hero * { box-sizing: border-box; }

  .gm-hero {
    font-family: var(--font-body);
    background: var(--clr-bg);
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 100px 0 80px;
  }

  .gm-hero::before,
  .gm-hero::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(130px);
    pointer-events: none;
    z-index: 0;
  }
  .gm-hero::before {
    width: 520px; height: 520px;
    background: rgba(245, 158, 11, 0.06);
    top: -140px; left: -120px;
  }
  .gm-hero::after {
    width: 440px; height: 440px;
    background: rgba(99, 102, 241, 0.05);
    bottom: -100px; right: -80px;
  }

  .gm-hero .grid-overlay {
    position: absolute; inset: 0; z-index: 0;
    background-image: radial-gradient(circle, rgba(245,158,11,.045) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  .gm-hero .container { position: relative; z-index: 1; }

  /* ════ KEYFRAMES ════ */
  @keyframes gm-fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes gm-zoomIn {
    from { opacity: 0; transform: scale(0.90); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes gm-float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-12px); }
  }
  @keyframes gm-spinSlow {
    to { transform: rotate(360deg); }
  }
  @keyframes gm-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  @keyframes gm-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes gm-chipIn {
    from { opacity: 0; transform: translateY(10px) scale(0.9); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  /* ════ BADGE ════ */
  .gm-hero .greeting-badge {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 8px 18px; border-radius: 30px;
    background: rgba(245,158,11,0.08);
    border: 1px solid rgba(245,158,11,0.22);
    margin-bottom: 22px;
    opacity: 0;
    animation: gm-fadeUp .6s cubic-bezier(.4,0,.2,1) .05s forwards;
  }
  .gm-hero .badge-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 0 3px rgba(34,197,94,0.22);
  }
  .gm-hero .badge-text {
    font-size: 0.82rem; font-weight: 500;
    color: var(--clr-accent); letter-spacing: 0.4px;
  }

  /* ════ TYPING LINE ════ */
  .gm-hero .typing-line {
    font-size: clamp(0.95rem, 2vw, 1.1rem);
    font-weight: 400; color: var(--clr-text);
    margin-bottom: 18px; min-height: 2em;
    opacity: 0;
    animation: gm-fadeUp .6s cubic-bezier(.4,0,.2,1) .12s forwards;
  }
  .gm-hero .typed-name { color: var(--clr-accent); font-weight: 600; }
  .gm-hero .typed-role {
    background: linear-gradient(90deg, var(--clr-accent), #fbbf24, #f97316, var(--clr-accent));
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; font-weight: 600;
    animation: gm-shimmer 2.8s linear infinite;
  }
  .gm-hero .cursor {
    display: inline-block; width: 2px; height: 1em;
    background: var(--clr-accent); margin-left: 2px;
    vertical-align: middle;
    animation: gm-blink .75s step-end infinite;
  }

  /* ════ HEADING ════ */
  .gm-hero .hero-heading {
    font-family: var(--font-display);
    font-size: clamp(2.4rem, 5.5vw, 3.6rem);
    font-weight: 700; line-height: 1.15;
    color: var(--clr-text-hi); margin-bottom: 20px;
    opacity: 0;
    animation: gm-fadeUp .7s cubic-bezier(.4,0,.2,1) .2s forwards;
  }
  .gm-hero .hero-heading .accent { color: var(--clr-accent); font-style: italic; }

  /* ════ LEAD ════ */
  .gm-hero .hero-lead {
    font-size: 1.02rem; font-weight: 300;
    color: var(--clr-text); line-height: 1.8;
    max-width: 490px; margin-bottom: 34px;
    opacity: 0;
    animation: gm-fadeUp .7s cubic-bezier(.4,0,.2,1) .35s forwards;
  }
  .gm-hero .hero-lead .hi { color: var(--clr-accent2); font-weight: 500; }

  /* ════ CTA ════ */
  .gm-hero .cta-wrap {
    display: flex; flex-wrap: wrap; gap: 14px;
    margin-bottom: 48px;
    opacity: 0;
    animation: gm-fadeUp .7s cubic-bezier(.4,0,.2,1) .5s forwards;
  }
  .gm-hero .btn-primary-gm {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 28px; border-radius: 10px;
    background: linear-gradient(135deg, var(--clr-accent), #f97316);
    color: #0c1220; font-family: var(--font-body);
    font-weight: 600; font-size: 0.92rem;
    text-decoration: none;
    box-shadow: 0 4px 20px rgba(245,158,11,.3);
    transition: transform .22s, box-shadow .22s;
  }
  .gm-hero .btn-primary-gm:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(245,158,11,.42); }
  .gm-hero .btn-outline-gm {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 12px 28px; border-radius: 10px;
    border: 1px solid var(--clr-border);
    background: transparent; color: var(--clr-text-hi);
    font-family: var(--font-body); font-weight: 500; font-size: 0.92rem;
    text-decoration: none;
    transition: border-color .22s, background .22s, transform .22s;
  }
  .gm-hero .btn-outline-gm:hover { border-color: var(--clr-accent); background: rgba(245,158,11,.06); transform: translateY(-2px); }

  /* ════ STATS ════ */
  .gm-hero .stats-row {
    display: flex; flex-wrap: wrap; gap: 0;
    opacity: 0;
    animation: gm-fadeUp .7s cubic-bezier(.4,0,.2,1) .65s forwards;
  }
  .gm-hero .stat-item {
    text-align: left; padding: 0 32px 0 0;
    border-right: 1px solid rgba(245,158,11,0.18); margin-right: 32px;
  }
  .gm-hero .stat-item:last-child { border-right: none; margin-right: 0; }
  .gm-hero .stat-number {
    display: block; font-family: var(--font-display);
    font-size: 2rem; font-weight: 700;
    color: var(--clr-accent); line-height: 1; margin-bottom: 5px;
  }
  .gm-hero .stat-label {
    display: block; font-size: 0.76rem; font-weight: 500;
    color: var(--clr-text); text-transform: uppercase; letter-spacing: 1.2px;
  }

  /* ════ IMAGE WRAP ════ */
  .gm-hero .hero-image-wrap {
    position: relative;
    display: flex; justify-content: center; align-items: center;
    /* tall enough to hold 420px image + chips sticking out */
    min-height: 480px;
    opacity: 0;
    animation: gm-zoomIn .9s cubic-bezier(.4,0,.2,1) .3s forwards;
  }

  /* subtle amber glow behind image */
  .gm-hero .img-glow {
    position: absolute;
    width: 340px; height: 340px; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.10) 0%, transparent 70%);
    z-index: 0; pointer-events: none;
  }

  /* spinning dashed ring */
  .gm-hero .spin-ring {
    position: absolute;
    width: 400px; height: 400px;
    border: 1.5px dashed rgba(245,158,11,0.18);
    border-radius: 50%; z-index: 1;
    animation: gm-spinSlow 20s linear infinite;
  }

  /* offset amber frame behind photo */
  .gm-hero .frame-border {
    position: absolute;
    width: 290px; height: 420px;
    border: 2px solid rgba(245,158,11,0.25);
    border-radius: 24px;
    top: 50%; left: 50%;
    transform: translate(calc(-50% + 14px), calc(-50% + 14px));
    z-index: 1;
    animation: gm-float 5.5s ease-in-out infinite;
  }

  /* ── THE PHOTO ── */
  .gm-hero .hero-img {
    position: relative; z-index: 2;
    width: 290px;
    height: 420px;
    object-fit: cover;
    object-position: center top;   /* keeps face in frame */
    border-radius: 24px;
    border: 1.5px solid rgba(245,158,11,0.20);
    box-shadow: 0 32px 72px rgba(0,0,0,.60), 0 0 0 1px rgba(245,158,11,0.08);
    display: block;
  }

  /* ════ FLOATING SKILL CHIPS ════ */
  .gm-hero .chip {
    position: absolute; z-index: 4;
    display: inline-flex; align-items: center; gap: 7px;
    padding: 8px 16px; border-radius: 30px;
    background: rgba(10, 15, 30, 0.88);
    border: 1px solid rgba(245,158,11,0.28);
    backdrop-filter: blur(12px);
    font-size: 0.78rem; font-weight: 600; color: var(--clr-text-hi);
    box-shadow: 0 6px 24px rgba(0,0,0,0.45);
    white-space: nowrap;
    opacity: 0;
    animation: gm-chipIn .5s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-hero .chip-dot {
    width: 7px; height: 7px; border-radius: 50%;
    background: var(--clr-accent); flex-shrink: 0;
  }

  /* 6 chip positions — spread around the photo */
  .gm-hero .chip-a { top: 18px;  right: -10px; animation-delay: .9s;  animation-name: gm-chipIn, gm-float; animation-duration: .5s, 4.2s; animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: .9s, 1.4s; }
  .gm-hero .chip-b { top: 110px; left: -30px;  animation-delay: 1.0s; animation-name: gm-chipIn, gm-float; animation-duration: .5s, 5s;   animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: 1.0s, 1.5s; }
  .gm-hero .chip-c { top: 200px; right: -22px; animation-delay: 1.1s; animation-name: gm-chipIn, gm-float; animation-duration: .5s, 3.8s; animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: 1.1s, 1.6s; }
  .gm-hero .chip-d { bottom: 120px; left: -28px; animation-delay: 1.2s; animation-name: gm-chipIn, gm-float; animation-duration: .5s, 4.6s; animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: 1.2s, 1.7s; }
  .gm-hero .chip-e { bottom: 40px;  right: -10px; animation-delay: 1.3s; animation-name: gm-chipIn, gm-float; animation-duration: .5s, 5.3s; animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: 1.3s, 1.8s; }
  .gm-hero .chip-f { bottom: -14px; left: 20px;  animation-delay: 1.4s; animation-name: gm-chipIn, gm-float; animation-duration: .5s, 4s;   animation-timing-function: cubic-bezier(.4,0,.2,1), ease-in-out; animation-fill-mode: forwards, none; animation-iteration-count: 1, infinite; animation-delay: 1.4s, 1.9s; }

  /* small accent dots (no big blob) */
  .gm-hero .deco-dot {
    position: absolute; border-radius: 50%; z-index: 3; pointer-events: none;
  }
  .gm-hero .deco-dot-1 {
    width: 14px; height: 14px;
    background: var(--clr-accent);
    top: 28px; left: 18px;
    box-shadow: 0 0 0 4px rgba(245,158,11,.18);
    animation: gm-float 4.5s ease-in-out .4s infinite;
  }
  .gm-hero .deco-dot-2 {
    width: 10px; height: 10px;
    background: #818cf8;
    bottom: 36px; right: 18px;
    box-shadow: 0 0 0 3px rgba(129,140,248,.2);
    animation: gm-float 5.8s ease-in-out 1s infinite;
  }

  /* ════ RESPONSIVE ════ */
  @media (max-width: 991.98px) {
    .gm-hero { padding: 110px 0 64px; }
    .gm-hero .hero-image-wrap { margin-top: 56px; min-height: 400px; }
    .gm-hero .hero-img { width: 260px; height: 370px; }
    .gm-hero .frame-border { width: 260px; height: 370px; }
    .gm-hero .spin-ring { width: 330px; height: 330px; }
    .gm-hero .chip-b, .gm-hero .chip-d { left: 0; }
    .gm-hero .chip-a, .gm-hero .chip-c, .gm-hero .chip-e { right: 0; }
  }
  @media (max-width: 575.98px) {
    .gm-hero .hero-img { width: 230px; height: 320px; }
    .gm-hero .frame-border { width: 230px; height: 320px; }
    .gm-hero .hero-image-wrap { min-height: 360px; }
    .gm-hero .spin-ring { width: 280px; height: 280px; }
    .gm-hero .chip-b, .gm-hero .chip-d, .gm-hero .chip-f { display: none; }
    .gm-hero .stat-item { padding: 0 20px 0 0; margin-right: 20px; }
  }
`;

/* ── Animated counter ── */
function useCounter(target, duration = 1600) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || ran.current) return;
      ran.current = true;
      const start = performance.now();
      const go = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setCount(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(go);
      };
      requestAnimationFrame(go);
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { count, ref };
}

function AnimatedStat({ number, label }) {
  const { count, ref } = useCounter(number);
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count}+</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ── Typing animation ── */
const PHRASES = [
  "Full Stack Developer",
  "React.js Specialist",
  "Node.js Engineer",
  "UI/UX Enthusiast",
];

function TypingText() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = PHRASES[phraseIdx];
    let timeout;
    if (!deleting && displayed.length < full.length) {
      timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length + 1)), 65);
    } else if (!deleting && displayed.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(full.slice(0, displayed.length - 1)), 38);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIdx((i) => (i + 1) % PHRASES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIdx]);

  return (
    <p className="typing-line">
      Hey, I'm <span className="typed-name">Kunal Sharma</span> — a{" "}
      <span className="typed-role">{displayed}</span>
      <span className="cursor" />
    </p>
  );
}

/* ── Root ── */
const Home = () => (
  <>
    <style dangerouslySetInnerHTML={{ __html: CSS }} />

    <section className="gm-hero">
      <div className="grid-overlay" />

      <div className="container">
        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-lg-6">
            <div className="greeting-badge">
              <span className="badge-dot" />
              <span className="badge-text">Available for new opportunities</span>
            </div>

            <TypingText />

            <h1 className="hero-heading">
              Turning Ideas<br />
              Into Scalable
              <span className="accent"> Web Solutions</span>
            </h1>

            <p className="hero-lead">
              Results-driven <span className="hi">Full Stack Developer</span> with 2+ years of
              hands-on experience building scalable web and mobile applications. Core expertise in
              React.js, Node.js, PostgreSQL and AWS — focused on high-performance, user-centric products.
            </p>

            <div className="cta-wrap">
              <a href={resume} className="btn-primary-gm" download>
                View My Resume
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                </svg>
              </a>
              <Link to="/contact" className="btn-outline-gm">Let's Connect</Link>
            </div>

            <div className="stats-row">
              <AnimatedStat number={2}  label="Years Experience" />
              <AnimatedStat number={10} label="Projects Completed" />
              <AnimatedStat number={5}  label="Happy Clients" />
            </div>
          </div>

          {/* RIGHT */}
          <div className="col-lg-6">
            <div className="hero-image-wrap">
              <div className="img-glow" />
              <div className="spin-ring" />
              <div className="frame-border" />

              <img
                src={kunal}
                alt="Kunal Sharma – Full Stack Developer"
                className="hero-img"
              />

              {/* 6 chips spread evenly around the photo */}
              <div className="chip chip-a"><span className="chip-dot" />React.js</div>
              <div className="chip chip-b"><span className="chip-dot" />Node.js</div>
              <div className="chip chip-c"><span className="chip-dot" />Next.js</div>
              <div className="chip chip-d"><span className="chip-dot" />PostgreSQL</div>
              <div className="chip chip-e"><span className="chip-dot" />React Native</div>
              <div className="chip chip-f"><span className="chip-dot" />AWS / DevOps</div>

              {/* tiny accent dots — no big blobs */}
              <span className="deco-dot deco-dot-1" />
              <span className="deco-dot deco-dot-2" />
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
);

export default Home;