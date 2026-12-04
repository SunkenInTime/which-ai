"use client";

import { useLayoutEffect, useRef } from "react";

// Juice returns each design as one standalone HTML file: a <style> in <head>, Google Fonts links, the markup and an
// inline script. docs/benchmarks/juice-1/import.mjs splits each file into page.css (the page's styles and its bundled
// fonts, scoped to this page's root div) and page.ts (the markup and scripts); this component puts the page back
// together inside the gallery.
//
// The original scripts ran once on a fresh document. Here a design can mount and unmount without a page load, so each
// script runs against stand-ins for the globals it touches:
// - `document.body` is the page's [data-source-body] div and `document.documentElement` its [data-source-html] div,
//   which is where page.css moved the page's html and body rules;
// - `document.readyState` is "complete", as by the time the original's end-of-body script waited on load;
// - listeners added to window, document or a matchMedia list, timers, animation frames and observers are removed when
//   the design goes.
// Everything else (scroll position, viewport size, matchMedia, observers) is the real window, as in the original.

export interface StaticHtmlPage {
  title: string | null;
  htmlAttributes: Record<string, string>;
  bodyAttributes: Record<string, string>;
  body: string;
  scripts: string[];
}

type Cleanup = () => void;

function reactAttributes(attributes: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [name, value] of Object.entries(attributes)) {
    if (name === "lang") continue;
    out[name === "class" ? "className" : name] = value;
  }
  return out;
}

function bindTarget<T extends object>(target: T, overrides: Record<PropertyKey, unknown>): T {
  return new Proxy(target, {
    get(real, prop) {
      if (Object.prototype.hasOwnProperty.call(overrides, prop)) return overrides[prop];
      const value = Reflect.get(real, prop, real);
      return typeof value === "function" ? value.bind(real) : value;
    },
    set(real, prop, value) {
      return Reflect.set(real, prop, value, real);
    },
  });
}

function runScripts(scripts: string[], html: HTMLElement, body: HTMLElement): Cleanup {
  const cleanups: Cleanup[] = [];
  let live = true;

  const listen = (target: Window | Document) =>
    function addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) {
      target.addEventListener(type, listener, options);
      cleanups.push(() => target.removeEventListener(type, listener, options));
    };

  // Scripts request a frame or timeout on every scroll, so only the pending ones are kept: each leaves its set when it
  // runs, and whatever is still pending when the design goes is cancelled.
  const timeouts = new Set<number>();
  const intervals = new Set<number>();
  const frames = new Set<number>();
  cleanups.push(() => {
    timeouts.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    frames.forEach((id) => window.cancelAnimationFrame(id));
  });

  const timers = {
    setTimeout: (handler: TimerHandler, ms?: number, ...args: unknown[]) => {
      const id: number = window.setTimeout(
        typeof handler === "function"
          ? (...callArgs: unknown[]) => {
              timeouts.delete(id);
              handler(...callArgs);
            }
          : handler,
        ms,
        ...args,
      );
      timeouts.add(id);
      return id;
    },
    clearTimeout: (id?: number) => {
      if (id !== undefined) timeouts.delete(id);
      window.clearTimeout(id);
    },
    setInterval: (handler: TimerHandler, ms?: number, ...args: unknown[]) => {
      const id = window.setInterval(handler, ms, ...args);
      intervals.add(id);
      return id;
    },
    clearInterval: (id?: number) => {
      if (id !== undefined) intervals.delete(id);
      window.clearInterval(id);
    },
    requestAnimationFrame: (callback: FrameRequestCallback) => {
      const id: number = window.requestAnimationFrame((t) => {
        frames.delete(id);
        if (live) callback(t);
      });
      frames.add(id);
      return id;
    },
    cancelAnimationFrame: (id: number) => {
      frames.delete(id);
      window.cancelAnimationFrame(id);
    },
  };

  // Observers the scripts make are disconnected with the design, so a reveal can't fire on a page that has gone.
  // Where a browser lacks one, the scripts get undefined, so their own `'IntersectionObserver' in window` fallbacks
  // still run.
  const observers = {
    IntersectionObserver:
      typeof IntersectionObserver === "function"
        ? class extends IntersectionObserver {
            constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
              super(callback, options);
              cleanups.push(() => this.disconnect());
            }
          }
        : undefined,
    ResizeObserver:
      typeof ResizeObserver === "function"
        ? class extends ResizeObserver {
            constructor(callback: ResizeObserverCallback) {
              super(callback);
              cleanups.push(() => this.disconnect());
            }
          }
        : undefined,
    MutationObserver: class extends MutationObserver {
      constructor(callback: MutationCallback) {
        super(callback);
        cleanups.push(() => this.disconnect());
      }
    },
  };

  // Media query lists the scripts listen to (a theme that follows the system's colour scheme) lose those listeners
  // with the design too.
  const matchMedia = (query: string): MediaQueryList => {
    const list = window.matchMedia(query);
    return bindTarget(list, {
      addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions) {
        list.addEventListener(type, listener, options);
        cleanups.push(() => list.removeEventListener(type, listener, options));
      },
      addListener(listener: (this: MediaQueryList, event: MediaQueryListEvent) => void) {
        list.addListener(listener);
        cleanups.push(() => list.removeListener(listener));
      },
    });
  };

  const doc = bindTarget(document, {
    body,
    documentElement: html,
    readyState: "complete",
    addEventListener: listen(document),
  });
  const win: Window = bindTarget(window, {
    ...timers,
    ...observers,
    matchMedia,
    document: doc,
    addEventListener: listen(window),
  });

  for (const code of scripts) {
    try {
      // Globals the scripts name directly resolve to the stand-ins; `this` is the stand-in window, as at top level.
      new Function(
        "window",
        "self",
        "globalThis",
        "document",
        "addEventListener",
        "setTimeout",
        "setInterval",
        "requestAnimationFrame",
        "clearTimeout",
        "clearInterval",
        "cancelAnimationFrame",
        "IntersectionObserver",
        "ResizeObserver",
        "MutationObserver",
        "matchMedia",
        code,
      ).call(
        win,
        win,
        win,
        win,
        doc,
        listen(window),
        timers.setTimeout,
        timers.setInterval,
        timers.requestAnimationFrame,
        timers.clearTimeout,
        timers.clearInterval,
        timers.cancelAnimationFrame,
        observers.IntersectionObserver,
        observers.ResizeObserver,
        observers.MutationObserver,
        matchMedia,
      );
    } catch (error) {
      // A throwing script stops only itself, as in a browser; report it the way the browser would.
      window.reportError?.(error);
    }
  }

  return () => {
    live = false;
    cleanups.splice(0).forEach((cleanup) => cleanup());
  };
}

export function StaticHtmlPageView({ page, iteration }: { page: StaticHtmlPage; iteration: string }) {
  const htmlRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const html = htmlRef.current;
    const body = bodyRef.current;
    if (!html || !body) return;
    return runScripts(page.scripts, html, body);
  }, [page]);

  return (
    <div {...reactAttributes(page.htmlAttributes)} data-source-html={iteration} ref={htmlRef}>
        <div
          {...reactAttributes(page.bodyAttributes)}
          data-source-body=""
          ref={bodyRef}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: page.body }}
        />
    </div>
  );
}
