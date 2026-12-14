"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type ProductPhoto = {
  src: string;
  alt: string;
};

type ProductGalleryProps = {
  name: string;
  photos: ProductPhoto[];
};

type Slide = {
  current: number;
  previous: number | null;
  direction: 1 | -1;
};

const INTERVAL_MS = 4000;
const IMAGE_SIZES = "(min-width: 1280px) 680px, (min-width: 768px) 55vw, 100vw";

function slideStyle(from: string, to: string): CSSProperties {
  return { "--slide-from": from, "--slide-to": to } as CSSProperties;
}

function step(slide: Slide, direction: 1 | -1, count: number): Slide {
  return {
    previous: slide.current,
    current: (slide.current + direction + count) % count,
    direction,
  };
}

export default function ProductGallery({ name, photos }: ProductGalleryProps) {
  const [slide, setSlide] = useState<Slide>({
    current: 0,
    previous: null,
    direction: 1,
  });
  const [isHovered, setIsHovered] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const count = photos.length;

  useEffect(() => {
    if (count < 2 || isHovered) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (document.hidden || motion.matches) return;
      setSlide((last) => step(last, 1, count));
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [count, isHovered, slide.current]);

  function movePhoto(direction: 1 | -1) {
    if (count > 1) setSlide((last) => step(last, direction, count));
  }

  function selectPhoto(index: number) {
    setSlide((last) => {
      if (index === last.current) return last;

      return {
        previous: last.current,
        current: index,
        direction: index > last.current ? 1 : -1,
      };
    });
  }

  const current = photos[slide.current];
  const previous = slide.previous === null ? undefined : photos[slide.previous];
  if (!current) return null;

  const arrowClass =
    "absolute top-1/2 z-20 grid size-11 -translate-y-1/2 place-items-center " +
    "rounded-full bg-white/95 text-xl text-[#32170f] shadow-sm hover:bg-white " +
    "focus-visible:outline-2 focus-visible:outline-offset-2";

  return (
    <section
      aria-label={`${name} photo gallery`}
      aria-roledescription="carousel"
      className="min-w-0"
    >
      <div
        className="relative isolate overflow-hidden bg-[#eee8df]"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
      >
        <div
          className="relative z-0 aspect-[4/3] overflow-hidden"
          style={{ touchAction: "pan-y pinch-zoom" }}
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current =
              event.touches.length === 1
                ? { x: touch.clientX, y: touch.clientY }
                : null;
          }}
          onTouchCancel={() => {
            touchStart.current = null;
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            touchStart.current = null;
            if (!start) return;

            const touch = event.changedTouches[0];
            const dx = touch.clientX - start.x;
            const dy = touch.clientY - start.y;

            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
              movePhoto(dx < 0 ? 1 : -1);
            }
          }}
        >
          {previous && (
            <div
              key={`out-${slide.previous}`}
              aria-hidden="true"
              className="product-gallery-slide pointer-events-none absolute inset-0 bg-[#eee8df]"
              style={slideStyle("0%", slide.direction === 1 ? "-100%" : "100%")}
            >
              <Image
                src={previous.src}
                alt=""
                fill
                sizes={IMAGE_SIZES}
                className="object-contain"
              />
            </div>
          )}

          <div
            key={`in-${slide.current}`}
            className={`pointer-events-none absolute inset-0 bg-[#eee8df] ${
              previous ? "product-gallery-slide" : ""
            }`}
            style={slideStyle(slide.direction === 1 ? "100%" : "-100%", "0%")}
            onAnimationEnd={() => {
              setSlide((last) =>
                last.current === slide.current
                  ? { ...last, previous: null }
                  : last
              );
            }}
          >
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes={IMAGE_SIZES}
              className="object-contain"
            />
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              className={`${arrowClass} left-3`}
              onClick={() => movePhoto(-1)}
            >
              ←
            </button>

            <button
              type="button"
              aria-label="Next photo"
              className={`${arrowClass} right-3`}
              onClick={() => {
                console.log("Panah kanan diklik");
                movePhoto(1);
              }}
            >
              →
            </button>

            <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
              {slide.current + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {photos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              aria-label={`Show photo ${index + 1}: ${photo.alt}`}
              aria-pressed={slide.current === index}
              onClick={() => selectPhoto(index)}
              className={`relative h-16 w-20 shrink-0 overflow-hidden border-2 md:h-20 md:w-24 ${
                slide.current === index
                  ? "border-[#32170f]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}