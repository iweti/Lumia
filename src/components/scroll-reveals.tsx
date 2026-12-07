"use client";

import { useLayoutEffect } from "react";

const revealSelector = "[data-reveal]";

export function ScrollReveals() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!("IntersectionObserver" in window)) {
      document
        .querySelectorAll(revealSelector)
        .forEach((element) => element.setAttribute("data-revealed", "true"));
      return;
    }

    const observed = new WeakSet<Element>();
    const reveal = (
      element: Element,
      currentObserver: IntersectionObserver,
    ) => {
      element.setAttribute("data-revealed", "true");
      currentObserver.unobserve(element);
    };
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target, currentObserver);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );

    const observe = (element: Element) => {
      if (observed.has(element)) return;
      observed.add(element);
      const bounds = element.getBoundingClientRect();
      const isVisible =
        bounds.bottom > 0 &&
        bounds.top < window.innerHeight &&
        bounds.right > 0 &&
        bounds.left < window.innerWidth;
      if (isVisible) {
        reveal(element, observer);
      } else {
        observer.observe(element);
      }
    };

    const scan = (node: Node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(revealSelector)) observe(node);
      node.querySelectorAll(revealSelector).forEach(observe);
    };

    document.querySelectorAll(revealSelector).forEach(observe);
    document.documentElement.dataset.scrollRevealsReady = "true";
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(scan));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
