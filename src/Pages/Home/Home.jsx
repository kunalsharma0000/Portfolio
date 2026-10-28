import React, { useState, useEffect, useRef } from "react";
import kunal from "../../assets/image/kunal.png";
import resume from "../../assets/image/resume.pdf";
import { Link } from "react-router-dom";
import gsap from "gsap";
import ThreeCanvas from "../../components/ThreeCanvas/ThreeCanvas";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Outfit:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');

  .gm-hero {
    --clr-bg:       #080d1a;
    --clr-surface:  #111a2e;
    --clr-accent:   #f59e0b;
    --clr-accent2:  #fbbf24;
    --clr-text:     #cbd5e1;
    --clr-text-hi:  #f1f5f9;
    --clr-border:   rgba(245, 158, 11, 0.22);
    --font-display: 'Playfair Display', serif;
    --font-body:    'Outfit', sans-serif;
    --font-mono:    'JetBrains Mono', monospace;
  }

  .gm-hero * { box-sizing: border-box; }

  .gm-hero {
    font-family: var(--font-body);
    background: radial-gradient(circle at 50% 20%, #0d1527 0%, #080d1a 80%);
    min-height: 100vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    padding: 110px 0 90px;
  }

  .gm-hero::before,
  .gm-hero::after {
    content: '';
    position: absolute;
    border-radius: 50%;
    filter: blur(140px);
    pointer-events: none;
    z-index: 1;
  }
  .gm-hero::before {
    width: 550px; height: 550px;
    background: rgba(245, 158, 11, 0.08);
    top: -120px; left: -100px;
  }
  .gm-hero::after {
    width: 500px; height: 500px;
    background: rgba(139, 92, 246, 0.07);
    bottom: -100px; right: -80px;
  }

  .gm-hero .grid-overlay {
    position: absolute; inset: 0; z-index: 1;
    background-image: radial-gradient(circle, rgba(245,158,11,.04) 1px, transparent 1px);
    background-size: 36px 36px;
    pointer-events: none;
  }

  .gm-hero .container { position: relative; z-index: 3; }

  /* ════ BADGE ════ */
  .gm-hero .greeting-badge {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 8px 18px; border-radius: 30px;
    background: rgba(245,158,11,0.08);
    border: 1px solid rgba(245,158,11,0.28);
    margin-bottom: 20px;
    backdrop-filter: blur(10px);
  }
  .gm-hero .badge-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #22c55e;
    box-shadow: 0 0 10px rgba(34,197,94,0.6);
  }
  .gm-hero .badge-text {
    font-size: 0.82rem; font-weight: 600;
    color: var(--clr-accent); letter-spacing: 0.4px;
  }

  /* ════ FEATURED PROJECT PILL ════ */
  .hero-featured-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(139, 92, 246, 0.14);
    border: 1px solid rgba(139, 92, 246, 0.35);
    padding: 6px 14px;
    border-radius: 20px;
    color: #c084fc;
    font-size: 0.78rem;
    font-weight: 600;
    margin-left: 10px;
    text-decoration: none;
    transition: all 0.25s ease;
  }
  .hero-featured-pill:hover {
    background: rgba(139, 92, 246, 0.25);
    color: #f1f5f9;
    transform: translateY(-2px);
  }

  /* ════ TYPING LINE ════ */
  .gm-hero .typing-line {
    font-size: clamp(1rem, 2vw, 1.2rem);
    font-weight: 400; color: var(--clr-text);
    margin-bottom: 18px; min-height: 2em;
  }
  .gm-hero .typed-name { color: var(--clr-accent); font-weight: 700; }
  .gm-hero .typed-role {
    background: linear-gradient(90deg, var(--clr-accent), #fbbf24, #f97316, var(--clr-accent));
    background-size: 200% auto;
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text; font-weight: 700;
  }
  .gm-hero .cursor {
    display: inline-block; width: 2px; height: 1em;
    background: var(--clr-accent); margin-left: 2px;
    vertical-align: middle;
  }

  /* ════ HEADING ════ */
  .gm-hero .hero-heading {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 5.5vw, 4rem);
    font-weight: 700; line-height: 1.15;
    color: var(--clr-text-hi); margin-bottom: 22px;
  }
  .gm-hero .hero-heading .accent {
    color: var(--clr-accent);
    font-style: italic;
    background: linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  /* ════ LEAD ════ */
  .gm-hero .hero-lead {
    font-size: 1.05rem; font-weight: 300;
    color: var(--clr-text); line-height: 1.8;
    max-width: 520px; margin-bottom: 34px;
  }
  .gm-hero .hero-lead .hi { color: var(--clr-accent2); font-weight: 600; }

  /* ════ CTA ════ */
  .gm-hero .cta-wrap {
    display: flex; flex-wrap: wrap; gap: 14px;
    margin-bottom: 44px;
  }
  .gm-hero .btn-primary-gm {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 14px 30px; border-radius: 12px;
    background: linear-gradient(135deg, var(--clr-accent), #d97706);
    color: #0c1220; font-family: var(--font-body);
    font-weight: 700; font-size: 0.95rem;
    text-decoration: none;
    box-shadow: 0 6px 24px rgba(245,158,11,.35);
    transition: transform .25s ease, box-shadow .25s ease;
  }
  .gm-hero .btn-primary-gm:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 10px 32px rgba(245,158,11,.5);
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
  }
  .gm-hero .btn-outline-gm {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 13px 28px; border-radius: 12px;
    border: 1px solid var(--clr-border);
    background: rgba(17, 26, 46, 0.4);
    backdrop-filter: blur(10px);
    color: var(--clr-text-hi);
    font-family: var(--font-body); font-weight: 600; font-size: 0.95rem;
    text-decoration: none;
    transition: all .25s ease;
  }
  .gm-hero .btn-outline-gm:hover {
    border-color: var(--clr-accent);
    background: rgba(245,158,11,.1);
    transform: translateY(-3px);
  }

  /* ════ STATS ════ */
  .gm-hero .stats-row {
    display: flex; flex-wrap: wrap; gap: 0;
  }
  .gm-hero .stat-item {
    text-align: left; padding: 0 32px 0 0;
    border-right: 1px solid rgba(245,158,11,0.2); margin-right: 32px;
  }
  .gm-hero .stat-item:last-child { border-right: none; margin-right: 0; }
  .gm-hero .stat-number {
    display: block; font-family: var(--font-display);
    font-size: 2.2rem; font-weight: 700;
    color: var(--clr-accent); line-height: 1; margin-bottom: 5px;
  }
  .gm-hero .stat-label {
    display: block; font-size: 0.78rem; font-weight: 600;
    color: var(--clr-text); text-transform: uppercase; letter-spacing: 1.2px;
  }

  /* ════ IMAGE WRAP ════ */
  .gm-hero .hero-image-wrap {
    position: relative;
    display: flex; justify-content: center; align-items: center;
    min-height: 500px;
  }

  .gm-hero .img-glow {
    position: absolute;
    width: 380px; height: 380px; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.14) 0%, transparent 70%);
    z-index: 1; pointer-events: none;
  }

  .gm-hero .spin-ring {
    position: absolute;
    width: 430px; height: 430px;
    border: 1.5px dashed rgba(245,158,11,0.25);
    border-radius: 50%; z-index: 2;
  }

  .gm-hero .frame-border {
    position: absolute;
    width: 300px; height: 430px;
    border: 2px solid rgba(245,158,11,0.3);
    border-radius: 26px;
    top: 50%; left: 50%;
    transform: translate(calc(-50% + 14px), calc(-50% + 14px));
    z-index: 2;
  }

  .gm-hero .hero-img {
    position: relative; z-index: 3;
    width: 300px;
    height: 430px;
    object-fit: cover;
    object-position: center top;
    border-radius: 26px;
    border: 1.5px solid rgba(245,158,11,0.3);
    box-shadow: 0 32px 72px rgba(0,0,0,.7), 0 0 25px rgba(245,158,11,0.12);
    display: block;
    transition: transform 0.4s ease;
  }
  .gm-hero .hero-img:hover {
    transform: scale(1.02);
  }

  /* ════ FLOATING SKILL CHIPS ════ */
  .gm-hero .chip {
    position: absolute; z-index: 5;
    display: inline-flex; align-items: center; gap: 7px;
    padding: 9px 18px; border-radius: 30px;
    background: rgba(10, 15, 30, 0.9);
    border: 1px solid rgba(245,158,11,0.32);
    backdrop-filter: blur(14px);
    font-size: 0.8rem; font-weight: 600; color: var(--clr-text-hi);
    box-shadow: 0 8px 26px rgba(0,0,0,0.5);
    white-space: nowrap;
    cursor: default;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }
  .gm-hero .chip:hover {
    transform: translateY(-4px) scale(1.05);
    border-color: #fbbf24;
  }
  .gm-hero .chip-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: var(--clr-accent); flex-shrink: 0;
    box-shadow: 0 0 8px #f59e0b;
  }

  .gm-hero .chip-a { top: 18px;  right: -10px; }
  .gm-hero .chip-b { top: 110px; left: -30px; }
  .gm-hero .chip-c { top: 200px; right: -22px; }
  .gm-hero .chip-d { bottom: 120px; left: -28px; }
  .gm-hero .chip-e { bottom: 40px;  right: -10px; }
  .gm-hero .chip-f { bottom: -14px; left: 20px; }

  /* RESPONSIVE */
  @media (max-width: 991.98px) {
    .gm-hero { padding: 110px 0 64px; }
    .gm-hero .hero-image-wrap { margin-top: 56px; min-height: 420px; }
    .gm-hero .hero-img { width: 260px; height: 370px; }
    .gm-hero .frame-border { width: 260px; height: 370px; }
    .gm-hero .spin-ring { width: 340px; height: 340px; }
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

/* ── Animated counter with GSAP ── */
function useCounter(target, duration = 1.8) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration: duration,
      ease: "power2.out",
      scrollTrigger: el,
      onUpdate: () => {
        setCount(Math.round(obj.val));
      },
    });

    return () => tween.kill();
  }, [target, duration]);

  return { count, ref };
}

function AnimatedStat({ number, label, suffix = "+" }) {
  const { count, ref } = useCounter(number);
  return (
    <div className="stat-item" ref={ref}>
      <span className="stat-number">{count}{suffix}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/* ── Typing animation ── */
const PHRASES = [
  "Full Stack Developer",
  "Animation & 3D Web Developer",
  "React.js & Three.js Engineer",
  "GSAP & WebGL Specialist",
  "React Native & Mobile Engineer",
];

function TypingText() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = PHRASES[phraseIdx];
    let timeout;
    if (!deleting && displayed.length < full.length) {
      timeout = setTimeout(
        () => setDisplayed(full.slice(0, displayed.length + 1)),
        60
      );
    } else if (!deleting && displayed.length === full.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(
        () => setDisplayed(full.slice(0, displayed.length - 1)),
        35
      );
    } else if (deleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % PHRASES.length);
      }, 200);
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

/* ── Root Home Component ── */
const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    if (!heroRef.current) return;

    // GSAP Stagger Entrance
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim-in", {
        opacity: 0,
        y: 35,
        stagger: 0.12,
        duration: 0.8,
        ease: "power2.out",
      });

      // Floating chips gentle physics
      gsap.to(".chip", {
        y: "-=10",
        repeat: -1,
        yoyo: true,
        duration: 2.8,
        stagger: 0.25,
        ease: "sine.inOut",
      });

      // Rotating dashed ring
      gsap.to(".spin-ring", {
        rotation: 360,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <section className="gm-hero" ref={heroRef}>
        {/* Three.js Interactive 3D Canvas */}
        <ThreeCanvas />

        <div className="grid-overlay" />

        <div className="container">
          <div className="row align-items-center">
            {/* LEFT COLUMN */}
            <div className="col-lg-6">
              <div className="d-flex align-items-center flex-wrap gap-2 hero-anim-in">
                <div className="greeting-badge mb-0">
                  <span className="badge-dot" />
                  <span className="badge-text">Available for New Opportunities</span>
                </div>
                <Link to="/portfolio" className="hero-featured-pill">
                  <i className="bi bi-star-fill text-warning"></i> OmniSync (Web, iOS, Android)
                </Link>
              </div>

              <div className="mt-3 hero-anim-in">
                <TypingText />
              </div>

              <h1 className="hero-heading hero-anim-in">
                Crafting Scalable<br />
                Multi-Platform &amp;
                <span className="accent"> Cloud Systems</span>
              </h1>

              <p className="hero-lead hero-anim-in">
                Results-driven <span className="hi">Full Stack &amp; Mobile Engineer</span> with
                expertise in architecting high-performance <span className="hi">Web Portals, iOS and Android Applications</span>.
                Mastering React, React Native, Node.js, PostgreSQL, Three.js and GSAP — built for
                demanding enterprise scale.
              </p>

              <div className="cta-wrap hero-anim-in">
                <a
                  href={resume}
                  className="btn-primary-gm"
                  download="Kunal_Sharma_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Download Kunal Sharma Official Resume PDF"
                >
                  Download CV / Resume
                  <i className="bi bi-file-earmark-arrow-down-fill"></i>
                </a>
                <Link to="/portfolio" className="btn-outline-gm">
                  <i className="bi bi-grid-fill"></i> View Projects
                </Link>
                <Link to="/contact" className="btn-outline-gm">
                  <i className="bi bi-chat-dots-fill"></i> Let's Connect
                </Link>
              </div>

              <div className="stats-row hero-anim-in">
                <AnimatedStat number={2} label="Years Exp." />
                <AnimatedStat number={15} label="Web & Mobile Projects" />
                <AnimatedStat number={99} label="% Uptime & Performance" suffix="%" />
                <AnimatedStat number={100} label="% Client Satisfaction" suffix="%" />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="col-lg-6">
              <div className="hero-image-wrap hero-anim-in">
                <div className="img-glow" />
                <div className="spin-ring" />
                <div className="frame-border" />

                <img
                  src={kunal}
                  alt="Kunal Sharma – Full Stack & Mobile Developer"
                  className="hero-img"
                />

                {/* 6 Interactive Skill Chips */}
                <div className="chip chip-a">
                  <span className="chip-dot" />React 19 &amp; Next.js
                </div>
                <div className="chip chip-b">
                  <span className="chip-dot" />React Native (iOS/Android)
                </div>
                <div className="chip chip-c">
                  <span className="chip-dot" />Three.js &amp; WebGL
                </div>
                <div className="chip chip-d">
                  <span className="chip-dot" />PostgreSQL &amp; Redis
                </div>
                <div className="chip chip-e">
                  <span className="chip-dot" />GSAP Animation
                </div>
                <div className="chip chip-f">
                  <span className="chip-dot" />Node.js &amp; WebSockets
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;