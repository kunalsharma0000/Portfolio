import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Check if device supports hover (avoid showing on touch devices)
    if (window.matchMedia("(hover: none)").matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let isVisible = false;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (!isVisible) {
        isVisible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }

      gsap.to(dot, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.08,
        ease: "power2.out",
      });

      gsap.to(ring, {
        x: mouse.x,
        y: mouse.y,
        duration: 0.35,
        ease: "power2.out",
      });
    };

    // Use event delegation for hover states
    const onMouseOver = (e) => {
      const target = e.target.closest(
        "a, button, .action-btn, .filter-btn, .portfolio-card, input, textarea, select, [role='button'], .omni-nav-tab, .btn-primary-gm, .btn-outline-gm"
      );
      if (target) {
        gsap.to(ring, {
          scale: 1.6,
          borderColor: "rgba(245, 158, 11, 0.9)",
          backgroundColor: "rgba(245, 158, 11, 0.12)",
          duration: 0.25,
        });
        gsap.to(dot, {
          scale: 0.6,
          backgroundColor: "#fbbf24",
          duration: 0.25,
        });
      } else {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(245, 158, 11, 0.4)",
          backgroundColor: "transparent",
          duration: 0.25,
        });
        gsap.to(dot, {
          scale: 1,
          backgroundColor: "#f59e0b",
          duration: 0.25,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "8px",
          height: "8px",
          backgroundColor: "#f59e0b",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99999,
          boxShadow: "0 0 12px rgba(245, 158, 11, 0.9)",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "36px",
          height: "36px",
          border: "1.5px solid rgba(245, 158, 11, 0.4)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 99998,
          transition: "transform 0.1s ease-out",
          boxShadow: "0 0 15px rgba(245, 158, 11, 0.15)",
        }}
      />
    </>
  );
};

export default CustomCursor;
