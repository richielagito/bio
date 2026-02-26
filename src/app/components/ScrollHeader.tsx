"use client";

import { useEffect, useRef } from "react";
import styles from "../page.module.css";

export default function ScrollHeader() {
  const pathRef = useRef<SVGPathElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const curveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = 180; // Faster completion
      const progress = Math.min(scrollY / maxScroll, 1);

      // Ease-out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      // Edge points (sides): slightly below top initially, rise up with scroll
      const edgeY = 108 - 58 * easedProgress; // 108 → 50

      // Center control points: more curved, rise faster than edges
      const controlY = 75 - 75 * easedProgress; // 75 → 0

      if (pathRef.current) {
        pathRef.current.setAttribute(
          "d",
          `M0 ${edgeY}C480 ${controlY} 960 ${controlY} 1440 ${edgeY}L1440 120L0 120Z`,
        );
      }

      // Slide aurora up faster
      if (headerRef.current) {
        const translateY = -scrollY * 0.8 * easedProgress;
        headerRef.current.style.transform = `translateY(${translateY}px)`;
      }

      // Grow the curve height as scroll progresses
      if (curveRef.current) {
        const baseHeight = 65;
        const maxHeight = 120;
        const height = baseHeight + (maxHeight - baseHeight) * easedProgress;
        curveRef.current.style.height = `${height}px`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={headerRef} className={styles.headerBackground}>
      <div className="aurora-bg-scoped">
        <div className="aurora-orb orb-1"></div>
        <div className="aurora-orb orb-2"></div>
        <div className="aurora-orb orb-3"></div>
      </div>
      <div ref={curveRef} className={styles.curveOverlay}>
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className={styles.curveSvg}
        >
          <path
            ref={pathRef}
            d="M0 108C480 75 960 75 1440 108L1440 120L0 120Z"
            fill="var(--bg-color)"
          />
        </svg>
      </div>
    </div>
  );
}
