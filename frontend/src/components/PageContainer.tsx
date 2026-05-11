import type { ReactNode } from "react";

const widths = {
  /** Job list, announcements, home dashboard */
  wide: "max-w-6xl",
  /** Job detail, error states */
  content: "max-w-3xl",
  /** Profile and focused forms */
  narrow: "max-w-xl",
} as const;

type WidthKey = keyof typeof widths;

/**
 * Horizontally centered page column with consistent horizontal padding.
 */
export function PageContainer({
  children,
  width = "wide",
  className = "",
}: {
  children: ReactNode;
  width?: WidthKey;
  className?: string;
}) {
  return <div className={`mx-auto ${widths[width]} px-4 ${className}`}>{children}</div>;
}
