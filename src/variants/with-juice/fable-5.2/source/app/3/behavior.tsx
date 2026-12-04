"use client";

import { useEffect } from "react";

export default function Behavior() {
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let observer: IntersectionObserver | undefined;

    // Radial rays around "Get started" button
    const raysContainer = document.getElementById("radial-rays");
    if (raysContainer) {
      raysContainer.replaceChildren();
      const totalRays = 33;
      for (let i = 0; i < totalRays; i++) {
        const ray = document.createElement("span");
        ray.className = "radial-ray";
        const angle = i * (360 / totalRays);
        ray.style.transform = "translate(-50%, 0) rotate(" + angle + "deg) translateY(77px)";
        raysContainer.appendChild(ray);
      }
    }

    // Feature row selection
    const featureRows = document.querySelectorAll(".feature-row");
    featureRows.forEach((row) => {
      row.addEventListener(
        "click",
        () => {
          featureRows.forEach((r) => {
            r.classList.remove("is-active");
            r.setAttribute("aria-selected", "false");
          });
          row.classList.add("is-active");
          row.setAttribute("aria-selected", "true");
        },
        { signal },
      );
    });

    // FAQ accordion
    const faqTriggers = document.querySelectorAll(".faq-trigger");
    faqTriggers.forEach((trigger) => {
      trigger.addEventListener(
        "click",
        () => {
          const item = trigger.closest(".faq-item");
          if (!item) return;
          const isOpen = item.classList.toggle("is-open");
          trigger.setAttribute("aria-expanded", String(isOpen));
          const icon = trigger.querySelector(".faq-icon");
          if (icon) {
            icon.textContent = isOpen ? "−" : "+";
          }
        },
        { signal },
      );
    });

    // Scroll reveals
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealEls = document.querySelectorAll<HTMLElement>(".portrait-card, [data-reveal]");
    if (!prefersReduced && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const stagger = el.getAttribute("data-stagger");
              if (stagger !== null) {
                el.style.transitionDelay = parseInt(stagger, 10) * 80 + "ms";
              }
              el.classList.add("is-visible");
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.15 },
      );
      observer = io;
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Footer wordmark scroll slide
    const wordmark = document.getElementById("footer-wordmark");
    const footer = document.querySelector(".footer");
    if (wordmark && footer && !prefersReduced) {
      window.addEventListener(
        "scroll",
        () => {
          const rect = footer.getBoundingClientRect();
          const vh = window.innerHeight;
          if (rect.top < vh && rect.bottom > 0) {
            const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
            wordmark.style.transform = "translateX(" + (-progress * 80).toFixed(1) + "px)";
          }
        },
        { passive: true, signal },
      );
    }

    return () => {
      controller.abort();
      observer?.disconnect();
    };
  }, []);

  return null;
}
