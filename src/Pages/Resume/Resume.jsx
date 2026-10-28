import React, { useState, useEffect, useRef } from "react";
import resume from "../../assets/image/resume.pdf";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,600&family=Inter:wght@300;400;500;600;700&display=swap');
  @import url('https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css');

  .gm-resume {
    --clr-bg:        #0a0f1e;
    --clr-surface:   #0f1628;
    --clr-surface2:  #141d35;
    --clr-accent:    #f59e0b;
    --clr-accent2:   #fbbf24;
    --clr-text:      #94a3b8;
    --clr-text-hi:   #f1f5f9;
    --clr-border:    rgba(245, 158, 11, 0.14);
    --clr-border-h:  rgba(245, 158, 11, 0.40);
    --font-display:  'Playfair Display', serif;
    --font-body:     'Inter', sans-serif;
    --radius-sm:     10px;
    --radius-md:     14px;
    --radius-lg:     20px;
  }

  .gm-resume * { box-sizing: border-box; margin: 0; padding: 0; }

  .gm-resume {
    font-family: var(--font-body);
    background: var(--clr-bg);
    padding: 96px 0 120px;
    position: relative;
    overflow: hidden;
    color: var(--clr-text);
  }

  .gm-resume::before {
    content: '';
    position: absolute;
    width: 900px; height: 900px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(245,158,11,0.04) 0%, transparent 70%);
    top: -100px; right: -300px;
    pointer-events: none;
  }
  .gm-resume::after {
    content: '';
    position: absolute;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.05) 0%, transparent 70%);
    bottom: 10%; left: -200px;
    pointer-events: none;
  }

  .gm-resume .gm-container {
    width: 100%; max-width: 1180px;
    margin: 0 auto;
    padding: 0 32px;
    position: relative; z-index: 1;
  }

  /* ── Section Header ── */
  .gm-resume .sec-header {
    text-align: center;
    margin-bottom: 64px;
  }
  .gm-resume .sec-eyebrow {
    display: inline-block;
    font-size: 0.72rem; font-weight: 700;
    color: var(--clr-accent);
    text-transform: uppercase; letter-spacing: 3px;
    margin-bottom: 14px;
  }
  .gm-resume .sec-title {
    font-family: var(--font-display);
    font-size: clamp(2.2rem, 4.5vw, 3rem);
    font-weight: 700; color: var(--clr-text-hi);
    line-height: 1.15; margin-bottom: 18px;
  }
  .gm-resume .sec-rule {
    display: block;
    width: 64px; height: 3px;
    background: linear-gradient(90deg, var(--clr-accent), transparent);
    border-radius: 3px; margin: 0 auto 20px;
  }
  .gm-resume .sec-sub {
    font-size: 1.05rem; font-weight: 300;
    color: var(--clr-text); max-width: 560px; margin: 0 auto;
    line-height: 1.75;
  }

  /* ── Download CV Action ── */
  .gm-resume .resume-download-cta {
    display: flex;
    justify-content: center;
    margin: -36px auto 56px;
    position: relative;
    z-index: 10;
  }
  .gm-resume .btn-resume-download {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 13px 30px;
    border-radius: 50px;
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    color: #0c1220;
    font-weight: 700;
    font-size: 0.95rem;
    text-decoration: none;
    box-shadow: 0 8px 26px rgba(245, 158, 11, 0.35);
    transition: all 0.3s cubic-bezier(.4,0,.2,1);
    border: 1px solid rgba(251, 191, 36, 0.5);
  }
  .gm-resume .btn-resume-download:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 14px 36px rgba(245, 158, 11, 0.5);
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    color: #050811;
  }
  .gm-resume .btn-resume-download i {
    font-size: 1.25rem;
  }
  .gm-resume .btn-resume-badge {
    background: rgba(12, 18, 32, 0.85);
    color: #fbbf24;
    font-size: 0.72rem;
    padding: 3px 10px;
    border-radius: 20px;
    font-weight: 600;
  }

  @media (max-width: 576px) {
    .gm-resume .resume-download-cta { margin: -20px auto 35px; width: 100%; }
    .gm-resume .btn-resume-download { width: 100%; justify-content: center; padding: 12px 18px; font-size: 0.86rem; }
  }

  /* ── Core Skill Cards ── */
  @keyframes gm-fadeUp {
    from { opacity: 0; transform: translateY(36px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes gm-fadeLeft {
    from { opacity: 0; transform: translateX(-28px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes gm-drawLine { to { stroke-dashoffset: 0; } }
  @keyframes gm-pulse {
    0%,100% { box-shadow: 0 0 0 4px rgba(245,158,11,0.2); }
    50%      { box-shadow: 0 0 0 9px rgba(245,158,11,0.06); }
  }

  .gm-resume .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 24px;
    margin-bottom: 80px;
  }

  .gm-resume .skill-card {
    background: var(--clr-surface);
    border: 1px solid var(--clr-border);
    border-radius: var(--radius-lg);
    padding: 32px 28px 28px;
    transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
    opacity: 0;
    cursor: default;
  }
  .gm-resume .skill-card.visible {
    animation: gm-fadeUp 0.55s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-resume .skill-card:hover {
    transform: translateY(-8px) !important;
    border-color: var(--clr-border-h);
    box-shadow: 0 20px 50px rgba(245,158,11,0.10);
  }

  .gm-resume .sk-icon-wrap {
    width: 60px; height: 60px;
    display: flex; align-items: center; justify-content: center;
    border-radius: var(--radius-md);
    background: rgba(245,158,11,0.10);
    border: 1px solid rgba(245,158,11,0.22);
    margin-bottom: 22px;
    font-size: 1.7rem;
    line-height: 1;
  }
  .gm-resume .sk-icon-wrap i {
    font-size: 28px;
    color: var(--clr-accent);
  }
  .gm-resume .sk-icon-wrap span {
    font-size: 1.5rem;
    line-height: 1;
  }
  .gm-resume .sk-name {
    font-size: 1.1rem; font-weight: 600;
    color: var(--clr-text-hi); margin-bottom: 8px;
  }
  .gm-resume .sk-desc {
    font-size: 0.86rem; color: var(--clr-text);
    line-height: 1.7; margin-bottom: 20px; min-height: 56px;
  }
  .gm-resume .sk-pct-row {
    display: flex; justify-content: space-between;
    align-items: center; margin-bottom: 10px;
  }
  .gm-resume .sk-pct-label {
    font-size: 0.78rem; font-weight: 500; color: var(--clr-text);
  }
  .gm-resume .sk-pct-val {
    font-size: 0.92rem; font-weight: 700; color: var(--clr-accent);
  }
  .gm-resume .sk-track {
    width: 100%; height: 8px;
    background: rgba(245,158,11,0.08);
    border-radius: 8px; overflow: hidden;
  }
  .gm-resume .sk-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--clr-accent) 0%, #fbbf24 100%);
    border-radius: 8px; width: 0;
    transition: width 1.3s cubic-bezier(.4,0,.2,1);
  }
  .gm-resume .sk-fill.go { width: var(--w); }

  /* ── Skill Tabs ── */
  .gm-resume .tabs-section { margin-bottom: 80px; }

  .gm-resume .tab-row {
    display: flex; flex-wrap: wrap; gap: 10px;
    justify-content: center; margin-bottom: 24px;
  }
  .gm-resume .tab-btn {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 11px 22px; border-radius: 40px;
    border: 1px solid rgba(245,158,11,0.22);
    background: var(--clr-surface);
    color: var(--clr-text); font-size: 0.85rem; font-weight: 500;
    cursor: pointer; font-family: var(--font-body); outline: none;
    transition: all 0.2s ease;
  }
  .gm-resume .tab-btn i { font-size: 16px; }
  .gm-resume .tab-btn:hover {
    border-color: var(--clr-accent2); color: var(--clr-text-hi);
  }
  .gm-resume .tab-btn.active {
    background: var(--clr-accent);
    border-color: var(--clr-accent);
    color: #1a0d00; font-weight: 700;
    box-shadow: 0 4px 20px rgba(245,158,11,0.28);
  }
  .gm-resume .tab-count {
    font-size: 0.70rem; font-weight: 700;
    background: rgba(0,0,0,0.18);
    border-radius: 20px; padding: 2px 8px;
  }
  .gm-resume .tab-btn:not(.active) .tab-count {
    background: rgba(245,158,11,0.12); color: var(--clr-accent);
  }

  .gm-resume .tab-panel {
    background: var(--clr-surface);
    border: 1px solid var(--clr-border);
    border-radius: var(--radius-lg);
    padding: 32px 36px;
    animation: gm-fadeUp 0.3s ease;
  }
  .gm-resume .tag-grid {
    display: flex; flex-wrap: wrap; gap: 12px;
  }
  .gm-resume .skill-tag {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 10px 20px; border-radius: 28px;
    background: rgba(245,158,11,0.05);
    border: 1px solid rgba(245,158,11,0.18);
    color: var(--clr-text-hi); font-size: 0.88rem; font-weight: 500;
    transition: all 0.18s ease; cursor: default;
  }
  .gm-resume .skill-tag i { font-size: 16px; color: var(--clr-accent); }
  .gm-resume .skill-tag:hover {
    border-color: var(--clr-accent);
    background: rgba(245,158,11,0.10);
    color: var(--clr-accent2);
    transform: translateY(-2px);
  }

  /* ── Block headings ── */
  .gm-resume .block-head {
    font-family: var(--font-display);
    font-size: clamp(1.4rem, 2.5vw, 1.75rem);
    font-weight: 700; color: var(--clr-text-hi);
    margin-bottom: 8px;
    display: flex; align-items: center; gap: 14px;
  }
  .gm-resume .block-head::after {
    content: ''; flex: 1; height: 1px;
    background: linear-gradient(90deg, var(--clr-border-h), transparent);
  }
  .gm-resume .block-lead {
    font-size: 0.97rem; font-weight: 300; color: var(--clr-text);
    line-height: 1.7; margin-bottom: 36px;
  }

  /* ── Timeline ── */
  .gm-resume .timeline {
    position: relative;
    padding-left: 52px;
    margin-bottom: 72px;
  }
  .gm-resume .timeline::before {
    content: '';
    position: absolute;
    left: 18px; top: 12px; bottom: 12px; width: 2px;
    background: linear-gradient(180deg, var(--clr-accent) 0%, rgba(245,158,11,0.25) 65%, transparent 100%);
    border-radius: 2px;
  }
  .gm-resume .tl-item {
    position: relative; padding-bottom: 36px;
    opacity: 0; transform: translateX(-24px);
  }
  .gm-resume .tl-item.visible {
    animation: gm-fadeLeft 0.5s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-resume .tl-dot {
    position: absolute; left: -41px; top: 13px;
    width: 16px; height: 16px; border-radius: 50%;
    background: var(--clr-accent);
    box-shadow: 0 0 0 4px rgba(245,158,11,0.18), 0 0 0 8px rgba(245,158,11,0.05);
    z-index: 2;
  }
  .gm-resume .tl-item.visible .tl-dot { animation: gm-pulse 2.8s ease-in-out infinite; }

  .gm-resume .tl-card {
    background: var(--clr-surface);
    border: 1px solid var(--clr-border);
    border-radius: var(--radius-md);
    padding: 28px 30px;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  }
  .gm-resume .tl-card:hover {
    transform: translateX(8px);
    border-color: var(--clr-border-h);
    box-shadow: 0 10px 36px rgba(245,158,11,0.07);
  }
  .gm-resume .tl-top {
    display: flex; justify-content: space-between;
    align-items: flex-start; flex-wrap: wrap; gap: 12px;
    margin-bottom: 14px;
  }
  .gm-resume .tl-company {
    font-size: 1.08rem; font-weight: 700; color: var(--clr-accent);
  }
  .gm-resume .tl-location {
    font-size: 0.80rem; color: var(--clr-text); margin-top: 3px;
    display: flex; align-items: center; gap: 5px;
  }
  .gm-resume .tl-location i { font-size: 13px; }
  .gm-resume .tl-period {
    font-size: 0.80rem; font-weight: 500; color: var(--clr-text);
    padding: 5px 14px;
    background: rgba(245,158,11,0.08);
    border: 1px solid rgba(245,158,11,0.15);
    border-radius: 30px; white-space: nowrap; flex-shrink: 0;
    display: flex; align-items: center; gap: 6px;
  }
  .gm-resume .tl-period i { font-size: 13px; color: var(--clr-accent); }
  .gm-resume .tl-role {
    font-size: 1.05rem; font-weight: 600; color: var(--clr-text-hi);
    font-style: italic; margin-bottom: 14px;
  }
  .gm-resume .tl-desc { font-size: 0.90rem; color: var(--clr-text); line-height: 1.78; }
  .gm-resume .tl-desc ul { margin: 10px 0 0 20px; }
  .gm-resume .tl-desc li { margin-bottom: 8px; }
  .gm-resume .tl-desc li::marker { color: var(--clr-accent); }
  .gm-resume .tl-desc p { margin-bottom: 0; }

  .gm-resume .tech-badges {
    display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px;
  }
  .gm-resume .tech-badge {
    font-size: 0.74rem; font-weight: 600;
    padding: 4px 12px; border-radius: 20px;
    background: rgba(245,158,11,0.07);
    border: 1px solid rgba(245,158,11,0.18);
    color: var(--clr-accent2);
  }

  /* ── Cert Cards ── */
  .gm-resume .certs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
    margin-bottom: 0;
  }
  .gm-resume .cert-card {
    display: flex; align-items: center; gap: 20px;
    background: var(--clr-surface);
    border: 1px solid var(--clr-border);
    border-radius: var(--radius-md);
    padding: 24px 26px;
    opacity: 0;
    transition: border-color 0.25s, transform 0.25s;
  }
  .gm-resume .cert-card.visible {
    animation: gm-fadeUp 0.5s cubic-bezier(.4,0,.2,1) forwards;
  }
  .gm-resume .cert-card:hover {
    transform: translateY(-4px) !important;
    border-color: var(--clr-border-h);
  }
  .gm-resume .cert-icon-wrap {
    width: 56px; height: 56px; flex-shrink: 0;
    border-radius: var(--radius-sm);
    background: rgba(245,158,11,0.10);
    border: 1px solid rgba(245,158,11,0.20);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.5rem;
  }
  .gm-resume .cert-name {
    font-size: 1rem; font-weight: 600; color: var(--clr-text-hi); margin-bottom: 3px;
  }
  .gm-resume .cert-provider {
    font-size: 0.80rem; color: var(--clr-text);
    display: flex; align-items: center; gap: 5px;
  }
  .gm-resume .cert-provider i { font-size: 13px; color: var(--clr-accent); }

  /* ── Section spacers ── */
  .gm-resume .sec-gap-sm { margin-bottom: 56px; }
  .gm-resume .sec-gap-md { margin-bottom: 80px; }

  /* ── Responsive ── */
  @media (max-width: 992px) {
    .gm-resume { padding: 80px 0 90px; }
    .gm-resume .skills-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
  }
  @media (max-width: 768px) {
    .gm-resume { padding: 60px 0 70px; }
    .gm-resume .gm-container { padding: 0 18px; }
    .gm-resume .sec-header { margin-bottom: 40px; }
    .gm-resume .skills-grid { grid-template-columns: 1fr; gap: 16px; margin-bottom: 50px; }
    .gm-resume .skill-card { padding: 22px 18px 20px; }
    .gm-resume .tabs-section { margin-bottom: 50px; }
    .gm-resume .tab-row { gap: 8px; justify-content: center; }
    .gm-resume .tab-btn { padding: 8px 16px; font-size: 0.82rem; }
    .gm-resume .tab-panel { padding: 20px 16px; }
    .gm-resume .tag-grid { gap: 8px; }
    .gm-resume .skill-tag { padding: 8px 14px; font-size: 0.82rem; }
    .gm-resume .timeline { padding-left: 38px; margin-bottom: 50px; }
    .gm-resume .timeline::before { left: 14px; }
    .gm-resume .tl-dot { left: -28px; width: 14px; height: 14px; top: 16px; }
    .gm-resume .tl-card { padding: 20px 16px; }
    .gm-resume .tl-top { flex-direction: column; gap: 8px; }
    .gm-resume .tl-period { align-self: flex-start; }
    .gm-resume .certs-grid { grid-template-columns: 1fr; gap: 14px; }
  }
  @media (max-width: 480px) {
    .gm-resume { padding: 48px 0 60px; }
    .gm-resume .gm-container { padding: 0 14px; }
    .gm-resume .sec-title { font-size: 1.85rem; }
    .gm-resume .sec-sub { font-size: 0.92rem; }
    .gm-resume .block-head { font-size: 1.35rem; }
    .gm-resume .timeline { padding-left: 30px; }
    .gm-resume .timeline::before { left: 10px; }
    .gm-resume .tl-dot { left: -24px; width: 12px; height: 12px; }
    .gm-resume .tab-btn { padding: 7px 12px; font-size: 0.78rem; gap: 5px; }
  }
`;

/* ── DATA ── */
const CORE_SKILLS = [
  {
    name: "Animation & 3D Web",
    icon: "bi bi-boxes",
    pct: 95,
    desc: "Three.js, React Three Fiber (R3F), WebGL, GSAP ScrollTrigger, Parallax & Page Transitions"
  },
  {
    name: "GSAP & Scroll Motion",
    icon: "bi bi-play-circle-fill",
    pct: 94,
    desc: "GSAP timelines, Scroll-Driven Animations, interactive micro-animations & 60FPS fluid physics"
  },
  {
    name: "React.js & R3F",
    icon: "bi bi-arrow-repeat",
    pct: 93,
    desc: "React 19, React Three Fiber scene graphs, dynamic components, Redux & high-performance UI"
  },
  {
    name: "JavaScript & WebGL",
    icon: "bi bi-filetype-js",
    pct: 92,
    desc: "Modern ES6+, WebGL rendering pipelines, custom GLSL shader logic & asynchronous architectures"
  },
  {
    name: "Next.js",
    icon: "bi bi-triangle",
    pct: 88,
    desc: "SSR, SSG, full-stack web with App Router, smooth view transitions & server actions"
  },
  {
    name: "Responsive UI & Perf",
    icon: "bi bi-speedometer2",
    pct: 94,
    desc: "Pixel-perfect mobile responsiveness, Lighthouse 95+ audits, 60FPS rendering & GPU acceleration"
  },
  {
    name: "Node.js & Real-time",
    icon: "bi bi-hdd-network",
    pct: 88,
    desc: "Backend RESTful APIs, WebSockets live data streams, Redis caching & microservices"
  },
  {
    name: "React Native",
    icon: "bi bi-phone",
    pct: 85,
    desc: "Cross-platform iOS & Android mobile engineering with native modules & offline sync"
  },
];

const SKILL_TABS = [
  {
    id: "animation3d",
    label: "Animation & 3D Web",
    icon: "bi bi-boxes",
    skills: [
      { name: "GSAP",                          icon: "bi bi-play-circle-fill" },
      { name: "GSAP ScrollTrigger",            icon: "bi bi-magic" },
      { name: "Three.js",                      icon: "bi bi-box-fill" },
      { name: "React Three Fiber (R3F)",       icon: "bi bi-triangle-fill" },
      { name: "WebGL",                         icon: "bi bi-gpu-card" },
      { name: "Scroll-Driven Animations",       icon: "bi bi-mouse" },
      { name: "Interactive 3D Experiences",   icon: "bi bi-eye-fill" },
      { name: "Parallax Effects",              icon: "bi bi-layers-half" },
      { name: "Page Transitions",              icon: "bi bi-arrow-left-right" },
      { name: "Responsive UI Viewports",       icon: "bi bi-phone" },
      { name: "Performance Optimization",      icon: "bi bi-speedometer2" },
      { name: "GLSL Shaders",                  icon: "bi bi-cpu" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "bi bi-layout-text-window-reverse",
    skills: [
      { name: "React.js",            icon: "bi bi-arrow-repeat" },
      { name: "Next.js",             icon: "bi bi-triangle" },
      { name: "React Three Fiber",   icon: "bi bi-box" },
      { name: "Redux Toolkit",       icon: "bi bi-arrow-clockwise" },
      { name: "Tailwind CSS",        icon: "bi bi-wind" },
      { name: "Bootstrap 5",         icon: "bi bi-bootstrap" },
      { name: "Framer Motion",       icon: "bi bi-play-circle" },
      { name: "Ant Design",          icon: "bi bi-palette" },
      { name: "React Native (Expo)", icon: "bi bi-phone" },
      { name: "HTML5 & Semantic UI", icon: "bi bi-filetype-html" },
      { name: "CSS3 & Modern Layout",icon: "bi bi-filetype-css" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    icon: "bi bi-server",
    skills: [
      { name: "Node.js",     icon: "bi bi-hdd-network" },
      { name: "Express.js",  icon: "bi bi-lightning" },
      { name: "REST APIs",   icon: "bi bi-link-45deg" },
      { name: "WebSockets",  icon: "bi bi-broadcast" },
      { name: "JWT Auth",    icon: "bi bi-shield-lock" },
      { name: "WordPress",   icon: "bi bi-wordpress" },
      { name: "Shopify",     icon: "bi bi-bag" },
    ],
  },
  {
    id: "database",
    label: "Databases",
    icon: "bi bi-database",
    skills: [
      { name: "PostgreSQL", icon: "bi bi-database" },
      { name: "Redis",      icon: "bi bi-database-gear" },
      { name: "MongoDB",    icon: "bi bi-leaf" },
    ],
  },
  {
    id: "devops",
    label: "Cloud & DevOps",
    icon: "bi bi-cloud",
    skills: [
      { name: "AWS EC2", icon: "bi bi-cloud-fill" },
      { name: "Docker",  icon: "bi bi-box-seam" },
      { name: "CI/CD",   icon: "bi bi-git" },
      { name: "Git",     icon: "bi bi-git" },
      { name: "GitHub",  icon: "bi bi-github" },
    ],
  },
  {
    id: "tools",
    label: "Dev Tools",
    icon: "bi bi-tools",
    skills: [
      { name: "VS Code",             icon: "bi bi-code-slash" },
      { name: "Postman",             icon: "bi bi-send" },
      { name: "Thunder Client",      icon: "bi bi-lightning-charge" },
      { name: "Three.js Inspector",  icon: "bi bi-boxes" },
      { name: "Grafana",             icon: "bi bi-graph-up" },
      { name: "Jira",                icon: "bi bi-kanban" },
      { name: "Figma",               icon: "bi bi-vector-pen" },
      { name: "Lighthouse",          icon: "bi bi-speedometer2" },
      { name: "Chrome DevTools",     icon: "bi bi-bug" },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "bi bi-code",
    skills: [
      { name: "JavaScript (ES6+)", icon: "bi bi-filetype-js" },
      { name: "GLSL / Shaders",    icon: "bi bi-cpu" },
      { name: "HTML5",             icon: "bi bi-filetype-html" },
      { name: "CSS3",              icon: "bi bi-filetype-css" },
    ],
  },
];

const EXPERIENCE = [
  {
    company: "Udichindia Private Limited",
    location: "Noida, Uttar Pradesh",
    period: "March 2025 – Present",
    position: "Software Developer — Full Stack & 3D Web",
    bullets: [
      "Engineered full-stack enterprise web and mobile applications with React.js, Node.js, PostgreSQL, and Redis, deployed on AWS EC2.",
      "Integrated interactive 3D WebGL data visualizers and smooth GSAP timelines for real-time analytics, cutting frontend latency and optimizing 60 FPS transitions.",
      "Implemented performance monitoring via Grafana, optimizing Core Web Vitals, memory footprint, and rendering bottlenecks with Lighthouse and Chrome DevTools.",
      "Spearheaded responsive UI architecture ensuring 100% fluid mobile adaptability across all handheld and tablet devices.",
    ],
    tech: ["Three.js", "GSAP ScrollTrigger", "React.js", "Node.js", "PostgreSQL", "Redis", "AWS EC2", "Grafana"],
  },
  {
    company: "The Diamour",
    location: "Mumbai, Maharashtra",
    period: "May 2024 – February 2025",
    position: "Software Developer — Creative & Frontend Engineering",
    bullets: [
      "Orchestrated complex scroll-driven animations, multi-layer parallax depth effects, and smooth page transitions using GSAP ScrollTrigger, boosting user engagement by 40%.",
      "Transformed Figma design systems into responsive, fluid UI components with Next.js, incorporating interactive 3D product previews.",
      "Developed AI-powered features on the frontend integrated with Django backend, fine-tuning asset loading and GPU memory utilization.",
      "Optimized mobile responsiveness and touch interactions, guaranteeing zero horizontal scroll and rapid first contentful paint.",
    ],
    tech: ["GSAP", "ScrollTrigger", "Next.js", "Three.js", "Django", "JavaScript", "Figma", "Responsive UI"],
  },
  {
    company: "ConsoleBit Technology",
    location: "Alwar, Rajasthan",
    period: "November 2023 – May 2024",
    position: "Frontend Developer",
    bullets: [
      "Built responsive, dynamic web applications with React.js, JavaScript, Redux, and Tailwind CSS, executing creative motion designs.",
      "Implemented GSAP micro-animations and smooth transition choreography that elevated user experience and conversion rates.",
      "Executed front-end performance profiling with Chrome DevTools, resolving layout shifts (CLS) and optimizing largest contentful paint (LCP) for mobile users.",
    ],
    tech: ["React.js", "GSAP", "Redux", "Tailwind CSS", "JavaScript", "Lighthouse", "Chrome DevTools"],
  },
];

const PROJECTS = [
  {
    name: "Interactive 3D WebGL Metaverse & Kinetic Experience",
    tech: ["Three.js", "React Three Fiber (R3F)", "GSAP ScrollTrigger", "WebGL", "GLSL", "React 19"],
    bullets: [
      "Engineered real-time interactive 3D digital experiences using Three.js and React Three Fiber (R3F) with custom vertex/fragment GLSL shaders and dynamic lighting.",
      "Choreographed camera paths, scene rotations, and multi-stage parallax effects with GSAP ScrollTrigger, delivering steady 60 FPS page transitions.",
      "Implemented performance optimizations including geometry instancing, texture mipmaps, draw-call batching, and responsive canvas scaling for ultra-fast mobile loading.",
    ],
  },
  {
    name: "Global Health & Allied Services",
    tech: ["React.js", "Node.js", "PostgreSQL", "Redis", "AWS EC2", "Bootstrap", "GSAP"],
    bullets: [
      "Developed a full-stack insurance platform enabling policy purchases, claims tracking, and instant quote calculation.",
      "Engineered smooth animated user onboarding flows with GSAP, deployed on AWS EC2 with Redis caching for sub-second response times.",
    ],
  },
  {
    name: "Talent and Skilled Assess (TSA) Real-Time Platform",
    tech: ["React.js", "Node.js", "PostgreSQL", "WebSockets", "Ant Design", "Framer Motion"],
    bullets: [
      "Engineered a real-time online assessment platform featuring Excel-based exam uploads, auto-generated secure exam codes, and live candidate monitoring via WebSockets.",
      "Integrated responsive UI design with animated telemetry feedback, verified across dozens of mobile and desktop viewport form-factors.",
    ],
  },
];

const EDUCATION = [
  {
    institution: "GLA University Mathura",
    period: "2019 – 2023",
    degree: "Bachelor of Technology",
    desc: "Comprehensive coursework covering programming fundamentals, data structures, algorithms, databases and software engineering principles.",
  },
];

const CERTIFICATIONS = [
  { name: "React.js",           provider: "Udemy", icon: "⚛️" },
  { name: "C++",                provider: "Udemy", icon: "💻" },
  { name: "Frontend Developer", provider: "Udemy", icon: "🎨" },
];

/* ── Intersection Observer Hook ── */
function useVisible(threshold = 0.15) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

/* ── SkillCard ── */
function SkillCard({ skill, delay }) {
  const [ref, vis] = useVisible(0.15);
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (vis) { const t = setTimeout(() => setGo(true), 220); return () => clearTimeout(t); }
  }, [vis]);
  return (
    <div
      ref={ref}
      className={`skill-card ${vis ? "visible" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="sk-icon-wrap">
        <i className={skill.icon} aria-hidden="true" />
      </div>
      <div className="sk-name">{skill.name}</div>
      <div className="sk-desc">{skill.desc}</div>
      <div className="sk-pct-row">
        <span className="sk-pct-label">Proficiency</span>
        <span className="sk-pct-val">{skill.pct}%</span>
      </div>
      <div className="sk-track">
        <div className={`sk-fill ${go ? "go" : ""}`} style={{ "--w": `${skill.pct}%` }} />
      </div>
    </div>
  );
}

/* ── SkillTabs ── */
function SkillTabs() {
  const [active, setActive] = useState("animation3d");
  const cur = SKILL_TABS.find(t => t.id === active);
  return (
    <div className="tabs-section">
      <div className="tab-row">
        {SKILL_TABS.map(tab => (
          <button
            key={tab.id}
            className={`tab-btn ${active === tab.id ? "active" : ""}`}
            onClick={() => setActive(tab.id)}
          >
            <i className={tab.icon} aria-hidden="true" />
            {tab.label}
            <span className="tab-count">{tab.skills.length}</span>
          </button>
        ))}
      </div>
      <div className="tab-panel" key={active}>
        <div className="tag-grid">
          {cur.skills.map(s => (
            <span key={s.name} className="skill-tag">
              <i className={s.icon} aria-hidden="true" />
              {s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Timeline Item ── */
function TlItem({ item, delay }) {
  const [ref, vis] = useVisible(0.12);
  return (
    <div
      ref={ref}
      className={`tl-item ${vis ? "visible" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="tl-dot" />
      <div className="tl-card">
        <div className="tl-top">
          <div>
            <div className="tl-company">{item.company || item.institution || item.name}</div>
            {item.location && (
              <div className="tl-location">
                <i className="bi bi-geo-alt-fill" aria-hidden="true" />
                {item.location}
              </div>
            )}
          </div>
          {item.period && (
            <span className="tl-period">
              <i className="bi bi-calendar3" aria-hidden="true" />
              {item.period}
            </span>
          )}
        </div>
        <div className="tl-role">{item.position || item.degree}</div>
        <div className="tl-desc">
          {item.desc && <p>{item.desc}</p>}
          {item.bullets && (
            <ul>
              {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          )}
        </div>
        {item.tech && item.tech.length > 0 && (
          <div className="tech-badges">
            {item.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── CertCard ── */
function CertCard({ cert, delay }) {
  const [ref, vis] = useVisible();
  return (
    <div
      ref={ref}
      className={`cert-card ${vis ? "visible" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="cert-icon-wrap">{cert.icon}</div>
      <div>
        <div className="cert-name">{cert.name}</div>
        <div className="cert-provider">
          <i className="bi bi-patch-check-fill" aria-hidden="true" />
          {cert.provider}
        </div>
      </div>
    </div>
  );
}

/* ── SectionHeader ── */
function SH({ eyebrow, title, sub }) {
  return (
    <div className="sec-header">
      <span className="sec-eyebrow">{eyebrow}</span>
      <h2 className="sec-title">{title}</h2>
      <span className="sec-rule" />
      {sub && <p className="sec-sub">{sub}</p>}
    </div>
  );
}

/* ── Root ── */
export default function Resume() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css"
      />

      <section id="resume" className="gm-resume">
        <div className="gm-container">

          {/* ── CORE SKILLS ── */}
          <SH
            eyebrow="Skills"
            title="Technical Expertise"
            sub="A comprehensive toolkit spanning full-stack development, cloud infrastructure, and modern UI/UX."
          />
          <div className="resume-download-cta">
            <a
              href={resume}
              className="btn-resume-download"
              download="Kunal_Sharma_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              title="Download Kunal Sharma Official Resume PDF"
            >
              <i className="bi bi-file-earmark-pdf-fill" aria-hidden="true"></i>
              <span>Download Official CV / Resume</span>
              <span className="btn-resume-badge">PDF &bull; Latest</span>
            </a>
          </div>
          <div className="skills-grid sec-gap-md">
            {CORE_SKILLS.map((s, i) => (
              <SkillCard key={s.name} skill={s} delay={i * 75} />
            ))}
          </div>

          {/* ── FULL SKILL TABS ── */}
          <SH
            eyebrow="Toolkit"
            title="Full Skill Set"
            sub="Every technology I work with, organised by category."
          />
          <SkillTabs />

          {/* ── EXPERIENCE ── */}
          <div style={{ marginTop: "16px" }}>
            <SH
              eyebrow="Experience"
              title="Professional Journey"
              sub="Real-world projects where I've applied my skills to deliver impactful digital products."
            />
          </div>

          <h3 className="block-head">
            <i className="bi bi-briefcase-fill" style={{ color: "var(--clr-accent)", fontSize: "1.1rem" }} />
            Work Experience
          </h3>
          <p className="block-lead">2+ years building production-grade web and mobile applications.</p>
          <div className="timeline">
            {EXPERIENCE.map((item, i) => (
              <TlItem key={i} item={item} delay={i * 100} />
            ))}
          </div>

          <h3 className="block-head">
            <i className="bi bi-folder2-open" style={{ color: "var(--clr-accent)", fontSize: "1.1rem" }} />
            Projects
          </h3>
          <p className="block-lead">Selected projects that showcase full-stack engineering capabilities.</p>
          <div className="timeline">
            {PROJECTS.map((item, i) => (
              <TlItem key={i} item={item} delay={i * 100} />
            ))}
          </div>

          <h3 className="block-head">
            <i className="bi bi-mortarboard-fill" style={{ color: "var(--clr-accent)", fontSize: "1.1rem" }} />
            Education
          </h3>
          <p className="block-lead">Academic foundation in Computer Science and continuous self-driven learning.</p>
          <div className="timeline">
            {EDUCATION.map((item, i) => (
              <TlItem key={i} item={item} delay={i * 100} />
            ))}
          </div>

          {/* ── CERTIFICATIONS ── */}
          <SH
            eyebrow="Certifications"
            title="Credentials"
          />
          <div className="certs-grid">
            {CERTIFICATIONS.map((cert, i) => (
              <CertCard key={cert.name} cert={cert} delay={i * 100} />
            ))}
          </div>

        </div>
      </section>
    </>
  );
}