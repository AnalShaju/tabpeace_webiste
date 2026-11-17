"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A feature card that becomes sticky on wide screens (see .stack-card in
 * globals.css). If the card is taller than the viewport minus 140px, it is
 * marked data-tall and stays static, so no content is ever trapped.
 */
export default function StackCard({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () =>
      el.toggleAttribute(
        "data-tall",
        el.offsetHeight > window.innerHeight - 140,
      );
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    window.addEventListener("resize", check);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <article
      ref={ref}
      data-feature-card=""
      className={`stack-card ${className}`}
      style={{ "--stack-i": index } as CSSProperties}
    >
      {children}
    </article>
  );
}
