"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play } from "@/components/icons";

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/**
 * Decorative looping video behind the home hero.
 *
 * Moving content that runs longer than five seconds needs a way to stop it
 * (WCAG 2.2.2), so a pause button sits in the top corner. Visitors who prefer
 * reduced motion see the poster image and can start the video themselves.
 */
export function BackgroundVideo({
  src,
  poster,
  labels,
}: {
  src: string;
  poster: string;
  labels: { play: string; pause: string };
}) {
  const reduceMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  // null = the visitor has not chosen yet; then reduced motion decides.
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const playing = choice ? choice === "play" : !reduceMotion;

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (playing) {
      void element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [playing]);

  return (
    <>
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        className="absolute inset-0 h-full w-full object-cover object-center"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={src} type="video/mp4" />
      </video>

      <button
        type="button"
        onClick={() => setChoice(playing ? "pause" : "play")}
        className="absolute top-[calc(var(--spacing-header)+1rem)] right-4 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/40 bg-ink-950/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-ink-950 sm:right-6 lg:right-10"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {playing ? labels.pause : labels.play}
      </button>
    </>
  );
}
