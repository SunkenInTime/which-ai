"use client";

import { useEffect } from "react";

const K_CONTENT: Record<string, { title: string; bullet: string }> = {
  organize: {
    title: "Weekly Review",
    bullet: "Review this week’s notes and flashcards",
  },
  find: {
    title: "Instant Search",
    bullet: "Jump to any note, tag, or backlink in milliseconds",
  },
  review: {
    title: "Spaced Repetition",
    bullet: "12 flashcards due today across 3 active courses",
  },
};

export default function Behavior() {
  useEffect(() => {
    // Gallery: the design's <html> is its [data-source-html] div (page.css moved the html rules there), so its
    // motion classes go on that div; the original marked document.documentElement.
    const root = document.querySelector<HTMLElement>("[data-source-html]") ?? document.documentElement;
    const controller = new AbortController();
    const { signal } = controller;
    let io: IntersectionObserver | undefined;
    let raf = 0;

    try {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduced) {
        root.classList.add("js-motion");
        raf = requestAnimationFrame(() => {
          raf = requestAnimationFrame(() => {
            root.classList.add("is-loaded");
          });
        });

        const revealEls = document.querySelectorAll("[data-reveal]");
        if ("IntersectionObserver" in window) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-inview");
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.2 },
          );
          io = observer;
          revealEls.forEach((el) => observer.observe(el));
        } else {
          revealEls.forEach((el) => el.classList.add("is-inview"));
        }
      }

      // Mobile menu toggle
      const menuToggle = document.getElementById("menuToggle");
      const mobileMenu = document.getElementById("mobileMenu");
      if (menuToggle && mobileMenu) {
        menuToggle.addEventListener(
          "click",
          () => {
            const open = mobileMenu.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(open));
          },
          { signal },
        );
      }

      // Knowledge tabs
      const kTabs = document.querySelectorAll(".k-tab");
      const kpTitle = document.getElementById("kpTitle");
      const kpBullet = document.getElementById("kpBullet");
      kTabs.forEach((tab) => {
        tab.addEventListener(
          "click",
          () => {
            kTabs.forEach((t) => {
              t.classList.remove("is-active");
              t.setAttribute("aria-selected", "false");
            });
            tab.classList.add("is-active");
            tab.setAttribute("aria-selected", "true");
            const key = tab.getAttribute("data-ktab") ?? "";
            if (K_CONTENT[key] && kpTitle && kpBullet) {
              kpTitle.textContent = K_CONTENT[key].title;
              kpBullet.textContent = K_CONTENT[key].bullet;
            }
          },
          { signal },
        );
      });

      // Template search filter
      const searchInput = document.getElementById("templateSearch") as HTMLInputElement | null;
      const cards = document.querySelectorAll<HTMLElement>("#templateGrid .template-card");
      if (searchInput && cards.length) {
        searchInput.addEventListener(
          "input",
          () => {
            const q = searchInput.value.trim().toLowerCase();
            cards.forEach((card) => {
              const hay = card.getAttribute("data-template") || "";
              card.style.display = !q || hay.indexOf(q) !== -1 ? "" : "none";
            });
          },
          { signal },
        );
      }

      // Newsletter form feedback
      const newsletterForm = document.getElementById("newsletterForm") as HTMLFormElement | null;
      if (newsletterForm) {
        newsletterForm.addEventListener(
          "submit",
          (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector(".newsletter-btn");
            if (btn) {
              btn.textContent = "Subscribed";
            }
            newsletterForm.reset();
          },
          { signal },
        );
      }
    } catch {
      root.classList.remove("js-motion");
    }

    return () => {
      controller.abort();
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
