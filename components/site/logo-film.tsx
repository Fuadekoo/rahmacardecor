"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Plays on its own while on screen, and only downloads when it is near.
 * Visitors who prefer reduced motion get the poster and a play button.
 */
export function LogoFilm() {
  const video = useRef<HTMLVideoElement>(null);
  /** Set once the visitor uses the button, so scrolling never overrules them. */
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pausedByVisitor.current = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
      // Browsers may refuse autoplay (data saver, low power): the poster stays.
      else if (!pausedByVisitor.current) el.play().catch(() => {});
    }, { threshold: 0.35 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const el = video.current;
    if (!el) return;
    pausedByVisitor.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }

  const Icon = playing ? Pause : Play;
  return (
    <div className="relative mx-auto max-w-6xl">
      <video
        ref={video}
        width={1280}
        height={720}
        muted
        loop
        playsInline
        preload="none"
        poster="/video/rahma-film-poster.jpg"
        aria-label="Logo film: a grey car is wrapped in yellow, tinted and protected, then drives off and becomes the Rahma Car Decor logo. No sound."
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="film-edges block aspect-video h-auto w-full"
      >
        <source src="/video/rahma-film.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause the film" : "Play the film"}
        className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full border border-white/40 bg-ink/70 text-white transition-colors hover:bg-white hover:text-ink"
      >
        <Icon className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
