import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import "./Portfolio.css";

import insurance from "../../assets/image/insurance.png";
import fii from "../../assets/image/fii.png";
import SSCAC from "../../assets/image/SSCAC.png";
import AppImg from "../../assets/image/App.png";
import omnisyncSuite from "../../assets/image/omnisync_management.jpg";
import omnisyncMobile from "../../assets/image/omnisync_mobile.jpg";
import threeShowcase from "../../assets/image/threejs_3d_showcase.jpg";
import Testimonials from "../Testimonials/Testimonials";
import FeaturedProjectShowcase from "./FeaturedProjectShowcase";

/* ─────────────────────────────────────────────
   Portfolio Data
   ───────────────────────────────────────────── */
const PROJECTS = [
  {
    id: "3d-hyper",
    title: "HyperDimension — Interactive 3D WebGL & GSAP Environment",
    category: "Animation & 3D",
    image: threeShowcase,
    description: "Next-generation interactive 3D digital experience engineered with Three.js, React Three Fiber (R3F), custom GLSL shaders, GSAP ScrollTrigger camera choreographies, and buttery 60FPS fluid physics.",
    tags: ["Three.js", "GSAP ScrollTrigger", "React Three Fiber", "WebGL", "Parallax Effects", "Page Transitions", "GLSL"],
    link: "https://github.com/kunalsharma0000",
    filter: "animation3d",
  },
  {
    id: "omni-1",
    title: "OmniSync Enterprise AI — Unified Management Suite",
    category: "Cross-Platform",
    image: omnisyncSuite,
    description: "Omnichannel enterprise management system built for Web ERP, native iOS (Apple App Store) and native Android (Google Play) with sub-50ms real-time sync, attendance & KPI analytics.",
    tags: ["React 19", "React Native", "Swift/Kotlin", "Node.js", "Redis", "PostgreSQL", "WebSockets"],
    link: "https://enterprise.omnisync.cloud",
    filter: "crossplatform",
    isFlagship: true,
  },
  {
    id: 1,
    title: "Global Health & Allied Services",
    category: "Full Stack",
    image: insurance,
    description: "Complete insurance platform with policy management, automated quotation calculator, and claims processing.",
    tags: ["React.js", "Node.js", "PostgreSQL", "Express", "REST APIs"],
    link: "https://globalhealthandalliedservices.com",
    filter: "fullstack",
  },
  {
    id: 2,
    title: "FII India Website",
    category: "Frontend & Motion",
    image: fii,
    description: "Modern responsive website built with React.js featuring dynamic content, sleek aesthetics, and smooth GSAP animations.",
    tags: ["React.js", "GSAP", "Tailwind CSS", "CSS3", "ScrollTrigger"],
    link: "https://fii-india.in/",
    filter: "frontend",
  },
  {
    id: 3,
    title: "SSCAC Website",
    category: "Frontend",
    image: SSCAC,
    description: "Professional enterprise portal with clean UI/UX design, accessible typography, and optimized Core Web Vitals.",
    tags: ["React.js", "Bootstrap 5", "Responsive Design"],
    link: "https://sscac.co.in/",
    filter: "frontend",
  },
  {
    id: 4,
    title: "Global Health Mobile App",
    category: "Mobile App",
    image: AppImg,
    description: "Cross-platform mobile application for health insurance services with biometric auth and instant claim filings.",
    tags: ["React Native", "Redux Toolkit", "Firebase", "Android & iOS"],
    link: "https://play.google.com",
    filter: "mobile",
  },
  {
    id: 5,
    title: "FlowState Mobile Management (iOS & Android)",
    category: "Mobile App",
    image: omnisyncMobile,
    description: "Native mobile team attendance, GPS geofencing, sprint Kanban boards, and offline SQLite synchronization for field teams.",
    tags: ["React Native", "Material 3", "Dynamic Island", "SQLite"],
    link: "https://apps.apple.com",
    filter: "mobile",
  },
];

const FILTERS = [
  { label: "All Projects", value: "all" },
  { label: "Animation & 3D", value: "animation3d" },
  { label: "Cross-Platform", value: "crossplatform" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Mobile Apps", value: "mobile" },
  { label: "Frontend", value: "frontend" },
];

/* ─────────────────────────────────────────────
   Portfolio Component
   ───────────────────────────────────────────── */
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [modalImage, setModalImage] = useState(null);
  const gridRef = useRef(null);
  const headerRef = useRef(null);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filter === activeFilter);

  const openModal = (imageSrc) => setModalImage(imageSrc);
  const closeModal = () => setModalImage(null);

  // GSAP 3D card entrance and tilt interaction
  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".portfolio-card");

    gsap.fromTo(
      cards,
      { opacity: 0, y: 30, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      }
    );

    // 3D tilt on mousemove
    const handleCardTilt = (e, card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * -8;
      const tiltY = ((x - centerX) / centerX) * 8;

      gsap.to(card, {
        rotateX: tiltX,
        rotateY: tiltY,
        transformPerspective: 900,
        duration: 0.25,
        ease: "power1.out",
      });
    };

    const handleCardReset = (card) => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: "power2.out",
      });
    };

    const listeners = [];
    cards.forEach((card) => {
      const onMove = (e) => handleCardTilt(e, card);
      const onLeave = () => handleCardReset(card);
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      listeners.push({ card, onMove, onLeave });
    });

    return () => {
      listeners.forEach(({ card, onMove, onLeave }) => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [activeFilter]);

  return (
    <>
      <section id="portfolio" className="gm-portfolio">
        <div className="container">
          {/* ══════ SECTION HEADER ══════ */}
          <div className="section-header" ref={headerRef}>
            <span className="section-label">
              <i className="bi bi-briefcase-fill me-1"></i> Featured Work
            </span>
            <h2 className="section-heading">Engineered With Precision</h2>

            <div className="title-decoration">
              <svg viewBox="0 0 200 20" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M 0,10 C 40,0 60,20 100,10 C 140,0 160,20 200,10"
                  fill="none"
                  strokeWidth="2"
                />
              </svg>
            </div>

            <p className="section-subtitle">
              A comprehensive showcase of enterprise multi-platform applications,
              native Android & iOS mobile apps, high-concurrency systems, and
              dynamic interactive web experiences.
            </p>
          </div>

          {/* ══════ FLAGSHIP MULTI-PLATFORM SHOWCASE ══════ */}
          <FeaturedProjectShowcase />

          {/* ══════ FILTER TABS ══════ */}
          <div className="filter-wrapper">
            <div className="filter-tabs">
              {FILTERS.map((filter) => (
                <button
                  key={filter.value}
                  className={`filter-btn ${
                    activeFilter === filter.value ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* ══════ PROJECT GRID ══════ */}
          <div className="portfolio-grid" ref={gridRef}>
            <div className="row g-4">
              {filteredProjects.map((project) => (
                <div key={project.id} className="col-lg-6 col-md-6">
                  <div className="portfolio-card">
                    {/* Image */}
                    <div className="card-image-wrap">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="card-image"
                        loading="lazy"
                      />

                      {/* Overlay with action buttons */}
                      <div className="card-overlay">
                        <div className="overlay-actions">
                          <button
                            className="action-btn"
                            onClick={() => openModal(project.image)}
                            title="View Full Preview"
                          >
                            <i className="bi bi-arrows-fullscreen"></i>
                          </button>
                          {project.link !== "#" && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="action-btn"
                              title="Live Deployment"
                            >
                              <i className="bi bi-arrow-up-right"></i>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="card-content">
                      <span className="card-category">
                        {project.category}
                      </span>
                      <h3 className="card-title">{project.title}</h3>
                      <p className="card-desc">{project.description}</p>

                      <div className="card-tags">
                        {project.tags.map((tag, i) => (
                          <span key={i} className="tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ══════ MODAL LIGHTBOX ══════ */}
        {modalImage && (
          <div className="gm-lightbox-backdrop" onClick={closeModal}>
            <div className="gm-lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="gm-lightbox-close"
                onClick={closeModal}
                aria-label="Close"
              >
                ×
              </button>
              <img src={modalImage} alt="Portfolio" className="gm-lightbox-image" />
            </div>
          </div>
        )}

        <div>
          <Testimonials />
        </div>
      </section>
    </>
  );
};

export default Portfolio;