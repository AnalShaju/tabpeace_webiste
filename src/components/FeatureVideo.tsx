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

  // "front" = this card is the frontmost one: its top has passed the hand-off
  // line and the next card has not covered it yet. Updated on scroll.
  const front = useRef(true);

  // Play when active (in view, front, tab visible); pause otherwise. Pausing
  // keeps currentTime, so nothing reloads on resume.
  const play = () => {
    const el = videoRef.current;
    if (!el) return;
    if (inView.current && front.current && !document.hidden) {
      // Blocked autoplay fails silently; the poster stays visible.
      el.play().catch(() => {});
    } else {
      el.pause();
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
        play();
      },
      { threshold: 0.35 },
    );
    io.observe(el);

    document.addEventListener("visibilitychange", play);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", play);
      inView.current = false;
    };
  }, [reduced]);

  // Stacked cards stay on screen when covered, so the observer alone would
  // keep them playing. A card is covered once the next card reaches
  // (its top + 48px). For one-video-at-a-time, the next card also takes over
  // once its top passes the hand-off line (55% of the viewport), and a card
  // only plays after its own top has passed that line.
  useEffect(() => {
    if (reduced) return;
    const card = frameRef.current?.closest<HTMLElement>("[data-feature-card]");
    if (!card) return;
    // Only real feature cards count as "next" (the wrapper also holds a
    // spacer after the last card).
    const nextCard = (el: Element) => {
      const n = el.nextElementSibling;
      return n instanceof HTMLElement && n.hasAttribute("data-feature-card")
        ? n
        : null;
    };
    // How far `el` is covered by the card after it, 0..1. Uses the layout
    // height, not the transformed rect, so the scale can't feed back.
    const coverOf = (el: HTMLElement) => {
      const n = nextCard(el);
      if (!n) return 0;
      const top = el.getBoundingClientRect().top;
      const h = el.offsetHeight;
      return Math.min(
        1,
        Math.max(0, (top + h - n.getBoundingClientRect().top) / h),
      );
    };
    const next = nextCard(card);
    const isFirst = !card.previousElementSibling;
    let raf = 0;

    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.55;
      const top = card.getBoundingClientRect().top;
      const nextTop = next ? next.getBoundingClientRect().top : Infinity;
      // 40px on phones (14px strips), 48px on larger screens (24px strips).
      const covered =
        nextTop <= top + (window.innerWidth < 768 ? 40 : 48) || nextTop < line;

      // --cover (0..1): how far the next card has slid over this one. Drives
      // the shadow. --depth adds up the covers of every later card, so cards
      // deeper in the pile shrink and darken more (strips step 100/94/88%).
      // The last card stays at 0.
      const cover = coverOf(card);
      let depth = cover;
      for (let c = next; c; c = nextCard(c)) depth += coverOf(c);
      card.style.setProperty("--cover", cover.toFixed(3));
      card.style.setProperty("--depth", depth.toFixed(3));

      const reached = isFirst || top < line;
      const was = front.current;
      front.current = reached && !covered;
      if (was !== front.current) play();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      card.style.removeProperty("--cover");
      card.style.removeProperty("--depth");
    };
  }, [reduced]);

  return (
    <div
      ref={frameRef}
      className="feather-edges relative block aspect-video w-full"
    >
      <Image
        src={poster}
        alt={reduced ? label : ""}
        fill
        sizes="(min-width: 1232px) 700px, (min-width: 900px) 58vw, 100vw"
        priority={priority}
        className="object-cover"
      />
      {!reduced && (
        <video
          ref={videoRef}
          width={1600}
          height={900}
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
