"use client";

import { useEffect } from "react";

export default function Behavior() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observed = document.querySelectorAll("[data-observe]");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      observed.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const controller = new AbortController();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    observed.forEach((el) => io.observe(el));

    // Scroll-tied phone lift in Capture stage (~40px)
    const phone = document.getElementById("stagePhone");
    const stageWrap = document.querySelector(".capture-stage-wrap");
    let raf = 0;
    if (phone && stageWrap) {
      let ticking = false;
      const updatePhone = () => {
        ticking = false;
        if (window.innerWidth <= 600) {
          phone.style.transform = "";
          return;
        }
        const rect = stageWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const lift = (progress - 0.5) * -40;
        const baseX = window.innerWidth <= 900 ? 60 : 115;
        const baseY = window.innerWidth <= 900 ? 20 : 30;
        phone.style.transform = `translate(${baseX}px, ${(baseY + lift).toFixed(1)}px)`;
      };

      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            raf = requestAnimationFrame(updatePhone);
          }
        },
        { passive: true, signal: controller.signal },
      );
      updatePhone();
    }

    return () => {
      controller.abort();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
