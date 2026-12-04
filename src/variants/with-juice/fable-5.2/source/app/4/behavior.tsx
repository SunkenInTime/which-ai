"use client";

import { useEffect } from "react";

export default function Behavior() {
  useEffect(() => {
    // Gallery: the design's <html> is its [data-source-html] div (page.css moved the html rules there), so its
    // motion classes go on that div; the original marked document.documentElement.
    const root = document.querySelector<HTMLElement>("[data-source-html]") ?? document.documentElement;
    const controller = new AbortController();
    const observers: IntersectionObserver[] = [];
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    let raf = 0;

    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      root.classList.add("js-anim");

      // On-load hero & montage choreography
      const title = document.querySelector(".hero-title");
      const subline = document.querySelector(".hero-subline");
      const cta = document.querySelector(".hero-cta-wrap");
      const wave = document.querySelector(".pencil-wave");
      const editor = document.querySelector(".m-editor");
      const cards = document.querySelectorAll<HTMLElement>(".m-card");

      raf = requestAnimationFrame(() => {
        if (title) title.classList.add("in");
        later(() => {
          if (subline) subline.classList.add("in");
          if (cta) cta.classList.add("in");
        }, 200);

        later(() => {
          if (wave) wave.classList.add("in");
          if (editor) editor.classList.add("in");
          cards.forEach((card, idx) => {
            later(() => {
              card.classList.add("in");
            }, 70 * (idx + 1));
          });
        }, 400);
      });

      // Scroll reveals via IntersectionObserver
      if ("IntersectionObserver" in window) {
        const revealObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("in");
                revealObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 },
        );
        observers.push(revealObs);

        document.querySelectorAll(".benefit-row, .audience-row").forEach((el) => {
          revealObs.observe(el);
        });

        const platformRow = document.querySelector(".platform-row");
        if (platformRow) {
          const icons = platformRow.querySelectorAll(".platform-icon");
          const iconObs = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  icons.forEach((ic, i) => {
                    later(() => {
                      ic.classList.add("in");
                    }, i * 50);
                  });
                  iconObs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.2 },
          );
          observers.push(iconObs);
          iconObs.observe(platformRow);
        }
      } else {
        document.querySelectorAll(".benefit-row, .audience-row, .platform-icon").forEach((el) => {
          el.classList.add("in");
        });
      }

      // Subtle linear scroll parallax on montage cards (max 24px)
      const montage = document.querySelector(".montage-outer");
      let ticking = false;
      const updateParallax = () => {
        ticking = false;
        if (!montage || window.innerWidth <= 760) return;
        const rect = montage.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
        cards.forEach((card) => {
          const speed = parseFloat(card.getAttribute("data-speed") || "0");
          const offset = (progress - 0.5) * speed;
          card.style.setProperty("--parallax-y", offset.toFixed(1) + "px");
        });
      };

      window.addEventListener(
        "scroll",
        () => {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateParallax);
          }
        },
        { passive: true, signal: controller.signal },
      );
    } catch {
      root.classList.remove("js-anim");
    }

    return () => {
      controller.abort();
      observers.forEach((o) => o.disconnect());
      timers.forEach((t) => window.clearTimeout(t));
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
