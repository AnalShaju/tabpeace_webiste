"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}

type Props = {
  src: string;
  poster: string;
  label: string;
  /** True for the first feature, which sits near the top of the page. */
  priority?: boolean;
};

export default function FeatureVideo({
  src,
  poster,
  label,
  priority = false,
}: Props) {
  const reduced = usePrefersReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inView = useRef(false);

  // The file is requested only once the frame is near the viewport. Even the
  // priority video waits for this client-side check, so visitors who prefer
  // reduced motion never download it.
  const [armed, setArmed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const play = () => {
    const el = videoRef.current;
    if (el && inView.current && !document.hidden) {
      // Blocked autoplay fails silently; the poster stays visible.
      el.play().catch(() => {});
    }
  };

  // Start downloading shortly before the video scrolls into view.
  useEffect(() => {
    if (reduced || armed) return;
    const frame = frameRef.current;
    if (!frame) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(frame);
    return () => io.disconnect();
  }, [reduced, armed]);

  // The src attribute is set by React in the same commit; load() makes sure
  // the new source is fetched before any play() call.
  useEffect(() => {
    if (armed) videoRef.current?.load();
  }, [armed]);

  // Play only while visible, and pause when the tab is hidden.
  useEffect(() => {
    if (reduced) return;
    const el = videoRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting;
        if (entry.isIntersecting) play();
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) el.pause();
      else play();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      inView.current = false;
    };
  }, [reduced]);

  return (
    <div
      ref={frameRef}
      className="relative block aspect-video w-full"
    >
      <Image
        src={poster}
        alt={reduced ? label : ""}
        fill
        sizes="(min-width: 1120px) 560px, (min-width: 768px) 50vw, 100vw"
        priority={priority}
        className="object-cover"
      />
      {!reduced && (
        <video
          ref={videoRef}
          src={armed ? src : undefined}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload={priority ? "auto" : "metadata"}
          onLoadedData={() => {
            setLoaded(true);
            play();
          }}
          onCanPlay={play}
          className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-opacity motion-safe:duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
