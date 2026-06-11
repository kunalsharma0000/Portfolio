import React, { useState, useEffect, useRef } from "react";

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
  @media (max-width: 768px) {
    .gm-resume { padding: 64px 0 80px; }
    .gm-resume .gm-container { padding: 0 20px; }
    .gm-resume .skills-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
    .gm-resume .skill-card { padding: 24px 20px 22px; }
    .gm-resume .tab-panel { padding: 24px 20px; }
    .gm-resume .tl-card { padding: 22px 20px; }
    .gm-resume .certs-grid { grid-template-columns: 1fr; }
  }
  @media (max-width: 480px) {
    .gm-resume .skills-grid { grid-template-columns: 1fr; }
    .gm-resume .timeline { padding-left: 36px; }
    .gm-resume .timeline::before { left: 13px; }
    .gm-resume .tl-dot { left: -29px; }
    .gm-resume .tl-top { flex-direction: column; gap: 8px; }
    .gm-resume .tab-btn { padding: 9px 16px; font-size: 0.80rem; }
  }
`;

/* ── DATA ── */
const CORE_SKILLS = [
  { name: "React.js",     icon: "bi bi-arrow-repeat",       pct: 92, desc: "Component-based UI with Redux, React Router & dynamic apps" },
  { name: "Next.js",      icon: "bi bi-triangle",           pct: 82, desc: "SSR, SSG & full-stack web with App Router" },
  { name: "Node.js",      icon: "bi bi-hdd-network",        pct: 88, desc: "Backend APIs, server-side logic & real-time services" },
  { name: "JavaScript",   icon: "bi bi-filetype-js",        pct: 90, desc: "Modern ES6+, async/await, robust application logic" },
  { name: "PostgreSQL",   icon: "bi bi-database",           pct: 82, desc: "Relational DB design, query optimisation, Redis integration" },
  { name: "React Native", icon: "bi bi-phone",              pct: 80, desc: "Cross-platform Expo mobile app development" },
  { name: "AWS EC2",      icon: "bi bi-cloud-fill",         pct: 75, desc: "Cloud deployment, Docker & CI/CD pipelines" },
  { name: "Git & GitHub", icon: "bi bi-git",                pct: 88, desc: "Version control, PR workflows & project hosting" },
];

const SKILL_TABS = [
  {
    id: "frontend", label: "Frontend", icon: "bi bi-layout-text-window-reverse",
    skills: [
      { name: "React.js",            icon: "bi bi-arrow-repeat" },
      { name: "Next.js",             icon: "bi bi-triangle" },
      { name: "Redux",               icon: "bi bi-arrow-clockwise" },
      { name: "Tailwind CSS",        icon: "bi bi-wind" },
      { name: "Bootstrap",           icon: "bi bi-box" },
      { name: "Framer Motion",       icon: "bi bi-play-circle" },
      { name: "Ant Design",          icon: "bi bi-palette" },
      { name: "React Native (Expo)", icon: "bi bi-phone" },
      { name: "HTML5",               icon: "bi bi-filetype-html" },
      { name: "CSS3",                icon: "bi bi-filetype-css" },
    ],
  },
  {
    id: "backend", label: "Backend", icon: "bi bi-server",
    skills: [
      { name: "Node.js",    icon: "bi bi-hdd-network" },
      { name: "Express.js", icon: "bi bi-lightning" },
      { name: "REST APIs",  icon: "bi bi-link-45deg" },
      { name: "JWT",        icon: "bi bi-shield-lock" },
      { name: "WordPress",  icon: "bi bi-wordpress" },
      { name: "Shopify",    icon: "bi bi-bag" },
    ],
  },
  {
    id: "database", label: "Databases", icon: "bi bi-database",
    skills: [
      { name: "PostgreSQL", icon: "bi bi-database" },
      { name: "Redis",      icon: "bi bi-database-gear" },
      { name: "MongoDB",    icon: "bi bi-leaf" },
    ],
  },
  {
    id: "devops", label: "Cloud & DevOps", icon: "bi bi-cloud",
    skills: [
      { name: "AWS EC2", icon: "bi bi-cloud-fill" },
      { name: "Docker",  icon: "bi bi-box-seam" },
      { name: "CI/CD",   icon: "bi bi-git" },
      { name: "Git",     icon: "bi bi-git" },
      { name: "GitHub",  icon: "bi bi-github" },
    ],
  },
  {
    id: "tools", label: "Dev Tools", icon: "bi bi-tools",
    skills: [
      { name: "VS Code",         icon: "bi bi-code-slash" },
      { name: "Postman",         icon: "bi bi-send" },
      { name: "Thunder Client",  icon: "bi bi-lightning-charge" },
      { name: "Grafana",         icon: "bi bi-graph-up" },
      { name: "Jira",            icon: "bi bi-kanban" },
      { name: "Figma",           icon: "bi bi-vector-pen" },
      { name: "Lighthouse",      icon: "bi bi-speedometer2" },
      { name: "Chrome DevTools", icon: "bi bi-bug" },
    ],
  },
  {
    id: "languages", label: "Languages", icon: "bi bi-code",
    skills: [
      { name: "JavaScript", icon: "bi bi-filetype-js" },
      { name: "HTML5",      icon: "bi bi-filetype-html" },
      { name: "CSS3",       icon: "bi bi-filetype-css" },
    ],
  },
];

const EXPERIENCE = [
  {
    company: "Udichindia Private Limited",
    location: "Noida, Uttar Pradesh",
    period: "March 2025 – Present",
    position: "Software Developer",
    bullets: [
      "Designed, developed and deployed a full-stack insurance web platform end-to-end using React.js, Node.js, PostgreSQL and Redis, with deployment on AWS EC2 for scalable cloud hosting.",
      "Implemented performance monitoring via Grafana and optimised front-end bottlenecks using Lighthouse and Chrome DevTools, reducing load times significantly.",
      "Collaborated with cross-functional teams through Jira to manage project timelines and deliver high-quality, scalable software solutions.",
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "Redis", "AWS EC2", "Grafana", "Jira"],
  },
  {
    company: "The Diamour",
    location: "Mumbai, Maharashtra",
    period: "May 2024 – February 2025",
    position: "Software Developer",
    bullets: [
      "Transformed Figma design concepts into functional UI elements using Next.js, boosting website engagement by 40% as measured by telemetry.",
      "Developed AI-powered features on the frontend and integrated with a Django backend, enhancing overall platform functionality and performance.",
      "Built responsive front-end interfaces using HTML, CSS and JavaScript; handled database operations and collaborated closely with product and design teams.",
    ],
    tech: ["Next.js", "Django", "HTML", "CSS", "JavaScript", "Figma"],
  },
  {
    company: "ConsoleBit Technology",
    location: "Alwar, Rajasthan",
    period: "November 2023 – May 2024",
    position: "Frontend Developer",
    bullets: [
      "Built responsive web applications using React.js, JavaScript, Redux and Tailwind CSS; collaborated with product and design teams to convert design ideas into functional UI elements.",
      "Implemented performance monitoring using Lighthouse and Chrome DevTools to identify and resolve front-end bottlenecks, improving website loading speed.",
    ],
    tech: ["React.js", "Redux", "Tailwind CSS", "JavaScript", "Lighthouse", "Chrome DevTools"],
  },
];

const PROJECTS = [
  {
    name: "Global Health and Allied Services",
    tech: ["React.js", "Node.js", "PostgreSQL", "Redis", "AWS EC2", "Bootstrap"],
    bullets: [
      "Developed a full-stack insurance web & mobile application enabling users to purchase and renew insurance policies through a user-friendly interface.",
      "Built using React.js, Node.js, PostgreSQL and Redis; deployed on AWS EC2 for scalable cloud hosting and performance optimisation.",
    ],
  },
  {
    name: "Talent and Skilled Assess (TSA)",
    tech: ["React.js", "Node.js", "PostgreSQL", "WebSockets", "Ant Design"],
    bullets: [
      "Engineered a real-time online assessment platform featuring Excel-based exam uploads, auto-generated secure exam codes, candidate verification and live monitoring via WebSockets.",
      "Built with React.js, Node.js and PostgreSQL; integrated Ant Design component library for a clean, accessible UI.",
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
  const [active, setActive] = useState("frontend");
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