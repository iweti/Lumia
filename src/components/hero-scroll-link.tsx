"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import { ArrowDown } from "lucide-react";

const targetHash = "#tratamentos";
const duration = 900;

export function HeroScrollLink() {
  const activeScroll = useRef<AbortController | null>(null);

  useEffect(() => () => activeScroll.current?.abort(), []);

  function scrollToTreatments(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const target = document.getElementById(targetHash.slice(1));
    if (!target) return;

    event.preventDefault();
    activeScroll.current?.abort();
    const controller = new AbortController();
    activeScroll.current = controller;
    const stop = () => controller.abort();
    for (const type of ["wheel", "touchstart", "keydown", "popstate"]) {
      window.addEventListener(type, stop, {
        passive: true,
        signal: controller.signal,
      });
    }

    const start = window.scrollY;
    const margin =
      Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const distance = target.getBoundingClientRect().top - margin;
    const startTime = performance.now();

    function frame(now: number) {
      if (controller.signal.aborted) return;
      const progress = Math.max(0, Math.min((now - startTime) / duration, 1));
      const eased = progress * progress * (3 - 2 * progress);
      window.scrollTo({ top: start + distance * eased, behavior: "instant" });

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, "", targetHash);
        }
        target?.focus({ preventScroll: true });
        stop();
      }
    }

    requestAnimationFrame(frame);
  }

  return (
    <a className="hero-scroll" href={targetHash} onClick={scrollToTreatments}>
      <span>Conheça nossos tratamentos</span>
      <ArrowDown className="hero-scroll-arrow" size={30} aria-hidden="true" />
    </a>
  );
}
