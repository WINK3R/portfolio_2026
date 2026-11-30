"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SkillIllustration } from "@/lib/skills";

export function SkillScreenshotsCarousel({
  title,
  images,
}: Readonly<{ title: string; images: SkillIllustration[] }>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) return null;

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const nextIndex = Math.max(0, Math.min(images.length - 1, index));
    track.scrollTo({ left: nextIndex * track.clientWidth, behavior: "smooth" });
  }

  return (
    <section
      aria-label={`Captures de ${title}`}
      aria-roledescription="carrousel"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          goTo(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      className="mt-6 min-w-0 rounded-2xl border border-black/10 bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
    >
      <p className="px-4 py-3 text-sm font-semibold text-black/70">
        {title}
      </p>
      <div
        ref={trackRef}
        onScroll={(event) => {
          const track = event.currentTarget;
          setActiveIndex(Math.max(0, Math.min(images.length - 1, Math.round(track.scrollLeft / track.clientWidth))));
        }}
        className="scrollbar-hidden flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
      >
        {images.map((image, index) => (
          <figure
            key={image.src}
            role="group"
            aria-roledescription="diapositive"
            aria-label={`${index + 1} sur ${images.length}`}
            className="w-full min-w-0 shrink-0 snap-start"
          >
            <a
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir en grand : ${image.alt}`}
              className="block bg-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 900px"
                className="aspect-video h-auto w-full object-contain"
              />
            </a>
            <figcaption className="min-h-28 px-4 pb-2 pt-4 text-sm leading-6 text-black/60 sm:min-h-20">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="flex items-center justify-between gap-3 px-4 pb-4 pt-2">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Capture précédente"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-default disabled:opacity-30"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p aria-live="polite" aria-atomic="true" className="text-sm font-medium text-black/55">
          {activeIndex + 1} / {images.length}
        </p>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          disabled={activeIndex === images.length - 1}
          aria-label="Capture suivante"
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black disabled:cursor-default disabled:opacity-30"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
