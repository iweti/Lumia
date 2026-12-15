"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { treatments } from "@/lib/treatments";

type SlideDirection = "next" | "previous";

const smallScreenQuery = "(max-width: 820px)";

function subscribeToSmallScreen(onChange: () => void) {
  const mediaQuery = window.matchMedia(smallScreenQuery);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getSmallScreenSnapshot() {
  return window.matchMedia(smallScreenQuery).matches;
}

export function TreatmentCarousel() {
  const isSmallScreen = useSyncExternalStore(
    subscribeToSmallScreen,
    getSmallScreenSnapshot,
    () => false,
  );
  const cardsPerPage = isSmallScreen ? 1 : 2;
  const [currentTreatmentPosition, setCurrentTreatmentPosition] = useState(0);
  const activeTrack = useRef<HTMLDivElement>(null);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<SlideDirection | null>(
    null,
  );
  const pageCount = Math.ceil(treatments.length / cardsPerPage);
  const firstTreatmentIndex =
    cardsPerPage === 1
      ? currentTreatmentPosition
      : Math.floor(currentTreatmentPosition / 2) * 2;
  const currentPageIndex = Math.floor(firstTreatmentIndex / cardsPerPage);

  useEffect(() => {
    const card = activeTrack.current?.querySelector(".service-card");
    if (!isSmallScreen || !card) return;

    const noHover = window.matchMedia("(hover: none)");
    let observer: IntersectionObserver | undefined;

    const observeCenter = () => {
      observer?.disconnect();
      if (!noHover.matches) {
        card.removeAttribute("data-centered");
        return;
      }

      const inset = Math.floor(window.innerHeight * 0.44);
      observer = new IntersectionObserver(
        ([entry]) => card.toggleAttribute("data-centered", entry.isIntersecting),
        { rootMargin: `-${inset}px 0px` },
      );
      observer.observe(card);
    };

    observeCenter();
    window.addEventListener("resize", observeCenter);
    noHover.addEventListener("change", observeCenter);

    return () => {
      observer?.disconnect();
      card.removeAttribute("data-centered");
      window.removeEventListener("resize", observeCenter);
      noHover.removeEventListener("change", observeCenter);
    };
  }, [currentTreatmentPosition, isSmallScreen]);

  const changePage = (direction: SlideDirection) => {
    const offset = direction === "next" ? 1 : -1;
    setOutgoingIndex(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? null
        : firstTreatmentIndex,
    );
    setSlideDirection(direction);
    setCurrentTreatmentPosition(
      ((currentPageIndex + offset + pageCount) % pageCount) * cardsPerPage,
    );
  };

  return (
    <div
      className="service-carousel"
      role="region"
      aria-label="Carrossel de tratamentos"
      aria-roledescription="carrossel"
      data-reveal="from-right"
      data-reveal-delay="1"
    >
      <div className="service-carousel-controls">
        <button
          className="carousel-button carousel-previous"
          type="button"
          aria-label="Tratamento anterior"
          onClick={() => changePage("previous")}
        >
          <ArrowLeft aria-hidden size={25} />
        </button>
        <button
          className="carousel-button carousel-next"
          type="button"
          aria-label="Próximo tratamento"
          onClick={() => changePage("next")}
        >
          <ArrowRight aria-hidden size={25} />
        </button>
      </div>
      {(outgoingIndex === null
        ? [firstTreatmentIndex]
        : [firstTreatmentIndex, outgoingIndex]
      ).map((start, layer) => (
        <div
          key={`${currentTreatmentPosition}-${layer}`}
          ref={layer === 0 ? activeTrack : undefined}
          className={
            layer === 0
              ? "service-carousel-track"
              : "service-carousel-track service-carousel-outgoing"
          }
          data-direction={slideDirection ?? undefined}
          aria-live={layer === 0 ? "polite" : undefined}
          aria-hidden={layer === 1 || undefined}
          inert={layer === 1}
          onAnimationEnd={(event) => {
            if (layer === 1 && event.target === event.currentTarget)
              setOutgoingIndex(null);
          }}
        >
          {treatments
            .slice(start, start + cardsPerPage)
            .map((treatment, index) => {
              const treatmentIndex = start + index;

              return (
                <article
                  key={treatment.slug}
                  className="service-card"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${treatmentIndex + 1} de ${treatments.length}: ${treatment.title}`}
                >
                  <div className="service-art">
                    <Image
                      src={`/tratamentos/${treatment.slug}.webp`}
                      alt=""
                      fill
                      sizes="(max-width: 530px) calc(100vw - 104px), (max-width: 820px) 488px, 444px"
                    />
                  </div>
                  <div className="service-card-content">
                    <h3>{treatment.title}</h3>
                    <p className="service-card-description">
                      {treatment.description}
                    </p>
                    <Link
                      className="service-more"
                      href={"/tratamentos/" + treatment.slug}
                    >
                      Ver tratamento
                      <ArrowUpRight aria-hidden size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
        </div>
      ))}
    </div>
  );
}
