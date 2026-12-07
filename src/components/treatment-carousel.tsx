"use client";

import { useState, useSyncExternalStore } from "react";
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
  const [slideDirection, setSlideDirection] = useState<SlideDirection | null>(
    null,
  );
  const pageCount = Math.ceil(treatments.length / cardsPerPage);
  const firstTreatmentIndex =
    cardsPerPage === 1
      ? currentTreatmentPosition
      : Math.floor(currentTreatmentPosition / 2) * 2;
  const currentPageIndex = Math.floor(firstTreatmentIndex / cardsPerPage);
  const visibleTreatments = treatments.slice(
    firstTreatmentIndex,
    firstTreatmentIndex + cardsPerPage,
  );

  const showPrevious = () => {
    setSlideDirection("previous");
    setCurrentTreatmentPosition(
      ((currentPageIndex - 1 + pageCount) % pageCount) * cardsPerPage,
    );
  };

  const showNext = () => {
    setSlideDirection("next");
    setCurrentTreatmentPosition(
      ((currentPageIndex + 1) % pageCount) * cardsPerPage,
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
          onClick={showPrevious}
        >
          <ArrowLeft aria-hidden size={25} />
        </button>
        <button
          className="carousel-button carousel-next"
          type="button"
          aria-label="Próximo tratamento"
          onClick={showNext}
        >
          <ArrowRight aria-hidden size={25} />
        </button>
      </div>
      <div
        key={currentTreatmentPosition}
        className="service-carousel-track"
        data-direction={slideDirection ?? undefined}
        aria-live="polite"
      >
        {visibleTreatments.map((treatment, index) => {
          const treatmentIndex = firstTreatmentIndex + index;
          const Icon = treatment.icon;

          return (
            <article
              key={treatment.slug}
              className="service-card"
              data-treatment-index={treatmentIndex}
              role="group"
              aria-roledescription="slide"
              aria-label={`${treatmentIndex + 1} de ${treatments.length}: ${treatment.title}`}
            >
              <div className="service-art">
                <Icon aria-hidden size={48} />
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
    </div>
  );
}
