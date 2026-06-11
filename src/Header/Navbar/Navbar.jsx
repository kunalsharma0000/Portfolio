import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home",     to: "/Home",      icon: "bi bi-house-door-fill" },
  { label: "About",    to: "/about",     icon: "bi bi-person-fill" },
  { label: "Resume",   to: "/resume",    icon: "bi bi-file-earmark-text-fill" },
  { label: "Portfolio",to: "/portfolio", icon: "bi bi-grid-fill" },
  { label: "Services", to: "/services",  icon: "bi bi-briefcase-fill" },
  { label: "Contact",  to: "/contact",   icon: "bi bi-envelope-fill" },
];



const Navbar = () => {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`ef-navbar${scrolled ? " ef-navbar--scrolled" : ""}`}>
      <div className="ef-navbar__inner">

        {/* ── Mobile Toggler ── */}
        <button
          className={`ef-toggler${menuOpen ? " ef-toggler--open" : ""}`}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((p) => !p)}
        >
          <span /><span /><span />
        </button>

        {/* ── Nav Links (icons only, centered) ── */}
        <div className={`ef-collapse${menuOpen ? " ef-collapse--open" : ""}`}>
          <ul className="ef-nav">
            {NAV_LINKS.map(({ label, to, icon }) => {
              const active = isActive(to);
              const isHome = label === "Home";
              return (
                <li key={to} className="ef-nav__item">
                  <Link
                    to={to}
                    className={`ef-nav__link${active ? " ef-nav__link--active" : ""}${isHome ? " ef-nav__link--home" : ""}`}
                    aria-label={label}
                    onClick={closeMenu}
                  >
                    <i className={icon} />
                    <span className="ef-nav__tooltip">{label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* ── Social Icons ── */}
         
        </div>

      </div>
    </nav>
  );
};

export default Navbar;