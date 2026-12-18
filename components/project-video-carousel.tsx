"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

type ProjectVideo = {
  src: string;
  poster?: string;
  title: string;
  caption: string;
  description?: string;
};

type ProjectVideoCarouselProps = {
  videos: ProjectVideo[];
};

// Une vidéo à la fois : la suivante arrive quand la vidéo en cours se
// termine, puis on revient à la première après la dernière.
export function ProjectVideoCarousel({
  videos,
}: Readonly<ProjectVideoCarouselProps>) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);
  const count = videos.length;

  const goTo = useCallback(
    (next: number) => {
      setProgress(0);
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  // Seule la vidéo active joue, depuis le début ; les autres sont en pause.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index) {
        video.currentTime = 0;
        if (!paused) video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    });
    // La pause est gérée à part : ne pas repartir de zéro quand elle change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    const video = videoRefs.current[index];
    if (!video) return;
    if (paused) video.pause();
    else video.play().catch(() => undefined);
  }, [paused, index]);

  // Progression de la vidéo active, pour remplir la barre de l'indicateur.
  useEffect(() => {
    let frame = 0;
    const tick = () => {
      const video = videoRefs.current[index];
      if (video && video.duration > 0) {
        setProgress(Math.min(video.currentTime / video.duration, 1));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [index]);

  return (
    <div
      className="relative mt-6 sm:mt-8"
      aria-roledescription="carrousel"
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current;
        const end = event.changedTouches[0]?.clientX;
        touchStartX.current = null;
        if (start === null || end === undefined) return;
        const delta = end - start;
        if (Math.abs(delta) > 50) goTo(index + (delta < 0 ? 1 : -1));
      }}
    >
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {videos.map((video, i) => (
            <div
              key={video.src}
              aria-roledescription="diapositive"
              aria-label={`Vidéo ${i + 1} sur ${count}`}
              aria-hidden={i !== index}
              inert={i !== index}
              className="flex w-full shrink-0 flex-col items-center gap-5 pb-12 sm:flex-row sm:justify-center sm:gap-10 lg:gap-16"
            >
              <video
                ref={(element) => {
                  videoRefs.current[i] = element;
                }}
                src={video.src}
                poster={video.poster}
                autoPlay={i === 0}
                muted
                playsInline
                loop={count === 1}
                preload={i === 0 ? "auto" : "metadata"}
                aria-label={video.title}
                onEnded={() => goTo(i + 1)}
                className="aspect-[9/16] w-full max-w-[280px] shrink-0 rounded-xl bg-neutral-100 object-contain ring-1 ring-black/8 sm:w-[260px] lg:w-[300px] lg:max-w-none"
              />
              <div className="w-full max-w-[280px] sm:max-w-md">
                <h3 className="text-balance text-xl font-semibold tracking-[-0.02em] text-black">
                  {video.title}
                </h3>
                <p className="mt-3 text-pretty text-base leading-7 text-black/75 sm:text-[1.0625rem] sm:leading-8">
                  {video.description ?? video.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 right-0 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? "Reprendre la lecture" : "Mettre en pause"}
          className="flex size-8 items-center justify-center rounded-full text-black/60 transition hover:bg-black/5 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {paused ? (
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor" />
            </svg>
          )}
        </button>
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Vidéo précédente"
          aria-hidden={index === 0}
          className={`flex size-8 items-center justify-center rounded-full bg-white text-black ring-1 ring-black/10 transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${index === 0 ? "invisible" : ""}`}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <div className="flex items-center gap-1.5">
          {videos.map((video, i) => (
            <button
              key={video.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Vidéo ${i + 1} sur ${count}`}
              aria-current={i === index ? "true" : undefined}
              className="group flex h-6 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span
                className={`relative block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-out ${
                  i === index
                    ? "w-10 bg-black/12"
                    : "w-2 bg-black/20 group-hover:bg-black/40"
                }`}
              >
                {i === index ? (
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-black"
                    style={{ width: `${progress * 100}%` }}
                  />
                ) : null}
              </span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Vidéo suivante"
          aria-hidden={index === count - 1}
          className={`flex size-8 items-center justify-center rounded-full bg-white text-black ring-1 ring-black/10 transition hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${index === count - 1 ? "invisible" : ""}`}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
