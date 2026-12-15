"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

type GalleryPhoto = { src: string; alt: string; caption?: string };

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function ClinicGallery({
  photos,
}: {
  photos: [GalleryPhoto, ...GalleryPhoto[]];
}) {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const count = photos.length;
  const isPlaying = count > 1 && !prefersReducedMotion;
  const photo = photos[index];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(() => setIndex((index + 1) % count), 6000);
    return () => window.clearTimeout(timer);
  }, [count, index, isPlaying]);

  function move(step: number) {
    setIndex((current) => (current + step + count) % count);
  }

  return (
    <figure className="space-gallery" data-reveal="scale" data-reveal-delay="1">
      <div
        className="space-gallery-photo"
        aria-live={isPlaying ? "off" : "polite"}
      >
        {photos.map(({ src, alt }, position) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            className="space-gallery-slide"
            aria-hidden={position !== index}
            fill
            sizes="(max-width: 760px) 95vw, 860px"
          />
        ))}
        {count > 1 && (
          <div className="space-gallery-controls">
            <button
              className="carousel-button"
              type="button"
              aria-label="Foto anterior"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={25} aria-hidden="true" />
            </button>
            <button
              className="carousel-button"
              type="button"
              aria-label="Próxima foto"
              onClick={() => move(1)}
            >
              <ArrowRight size={25} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {(photo.caption || count > 1) && (
        <figcaption className="space-gallery-bar">
          {count > 1 && (
            <div
              className="space-gallery-dots"
              role="group"
              aria-label="Selecionar imagem"
            >
              {photos.map(({ src, alt }, position) => (
                <button
                  key={src}
                  type="button"
                  aria-label={alt}
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => setIndex(position)}
                />
              ))}
            </div>
          )}
          {photo.caption && <span>{photo.caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}
