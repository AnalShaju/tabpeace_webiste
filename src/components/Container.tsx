import type { ReactNode } from "react";

/**
 * The one shared content column: 1232px max, centered. Side padding lives on
 * <body>, so every box lines up on the same edges.
 */
export default function Container({
  children,
  className = "",
  as: Tag = "div",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "main" | "footer";
  id?: string;
}) {
  return (
    <Tag id={id} className={`mx-auto w-full max-w-[1232px] ${className}`}>
      {children}
    </Tag>
  );
}
