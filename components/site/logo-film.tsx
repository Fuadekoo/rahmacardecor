"use client";

import { useEffect, useRef } from "react";

/**
 * Loops for as long as any of it is on screen, and only downloads when it is
 * near. Visitors who prefer reduced motion get the poster, the finished logo.
 */
export function LogoFilm() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      // Browsers may refuse autoplay (data saver, low power): the poster stays.
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={video}
      width={1280}
      height={720}
      muted
      loop
      playsInline
      disablePictureInPicture
      preload="none"
      poster="/video/rahma-film-poster.jpg"
      aria-label="Logo film: a grey car is wrapped in yellow, tinted and protected, then drives off and becomes the Rahma Car Decor logo. No sound."
      className="film-edges pointer-events-none mx-auto block aspect-video h-auto w-full max-w-6xl"
    >
      <source src="/video/rahma-film.mp4" type="video/mp4" />
    </video>
  );
}
