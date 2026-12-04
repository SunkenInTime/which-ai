"use client";

import { useEffect } from "react";

export default function Behavior() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let observer: IntersectionObserver | undefined;

    // The email bars are presentational: submitting does nothing.
    document.querySelectorAll("form.email-bar").forEach((form) => {
      form.addEventListener("submit", (e) => e.preventDefault(), { signal });
    });

    try {
      // Prepare mind map rings for stroke-dashoffset draw-in
      const rings = document.querySelectorAll<SVGCircleElement>(".mindmap-ring");
      rings.forEach((ring, idx) => {
        const r = parseFloat(ring.getAttribute("r") || "0");
        const len = 2 * Math.PI * r;
        ring.style.strokeDasharray = String(len);
        ring.style.strokeDashoffset = String(len);
        ring.style.transitionDelay = 200 + idx * 150 + "ms";
      });

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              if (entry.target.id === "brainStage") {
                rings.forEach((ring) => {
                  ring.style.strokeDashoffset = "0";
                });
              }
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 },
      );
      observer = io;

      document.querySelectorAll("[data-reveal], #brainStage").forEach((el) => {
        io.observe(el);
      });

      // Theme switcher hover ring
      const switcher = document.getElementById("themeSwitcher");
      if (switcher) {
        const swatches = switcher.querySelectorAll(".swatch");
        const defaultSwatch = swatches[2];

        swatches.forEach((swatch) => {
          swatch.addEventListener(
            "mouseenter",
            () => {
              swatches.forEach((s) => s.classList.remove("swatch--active"));
              swatch.classList.add("swatch--active");
            },
            { signal },
          );
        });

        switcher.addEventListener(
          "mouseleave",
          () => {
            swatches.forEach((s) => s.classList.remove("swatch--active"));
            if (defaultSwatch) defaultSwatch.classList.add("swatch--active");
          },
          { signal },
        );
      }
    } catch {
      // Fallback: ensure all elements are visible
      document.querySelectorAll("[data-reveal], #brainStage").forEach((el) => {
        el.classList.add("is-visible");
      });
    }

    return () => {
      controller.abort();
      observer?.disconnect();
    };
  }, []);

  return null;
}
