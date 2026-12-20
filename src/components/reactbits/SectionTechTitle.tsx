import { useLocation } from "@/lib/router-compat";

interface SectionTechTitleProps {
  lines: string[];
  align?: "left" | "center";
  className?: string;
}

/**
 * Renders a semantic, visible <h1> on standalone routes or <h2> on the homepage.
 * Replaces the heavy per-line canvas TechText renderer to eliminate scroll/CPU lag
 * while preserving the exact typography, sizing, and alignment.
 */
export default function SectionTechTitle({
  lines,
  align = "left",
  className = "mb-4",
}: SectionTechTitleProps) {
  const { pathname } = useLocation();
  const HeadingTag = pathname === "/" ? "h2" : "h1";
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div className={className}>
      <HeadingTag
        className={`font-heading font-bold tracking-[-0.03em] text-white leading-[1.08] text-[clamp(2rem,5vw,3.5rem)] ${alignClass}`}
      >
        {lines.map((line, i) => (
          <span key={line} className={i > 0 ? "block" : "block"}>
            {line}
          </span>
        ))}
      </HeadingTag>
    </div>
  );
}
