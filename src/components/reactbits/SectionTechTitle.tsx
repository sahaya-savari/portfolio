import { useLocation } from "@/lib/router-compat";
import TechText from "./TechText";

interface SectionTechTitleProps {
  lines: string[];
  align?: "left" | "center";
  className?: string;
}

/**
 * Renders a semantic sr-only <h1> on standalone routes or <h2> on the homepage for SEO/a11y,
 * paired with interactive React Bits <TechText /> rows.
 */
export default function SectionTechTitle({
  lines,
  align = "left",
  className = "mb-4",
}: SectionTechTitleProps) {
  const { pathname } = useLocation();
  const HeadingTag = pathname === "/" ? "h2" : "h1";

  return (
    <div className={className}>
      <HeadingTag className="sr-only">{lines.join(" ")}</HeadingTag>
      <div className="flex flex-col">
        {lines.map((line) => (
          <div key={line} className="w-full h-[46px] sm:h-[58px] md:h-[68px]">
            <TechText
              text={line}
              align={align}
              fontWeight={700}
              fontSize={58}
              letterSpacing={-0.03}
              color="#ffffff"
              accentColor="#a5b4fc"
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={12}
              intro="none"
              clickKick
              guides={false}
              sweep={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
