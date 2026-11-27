import TechText from "./TechText";

interface SectionTechTitleProps {
  lines: string[];
  align?: "left" | "center";
  className?: string;
}

/**
 * Renders a semantic sr-only <h2> for SEO/a11y paired with interactive React Bits <TechText /> rows
 * aligned for section headers across mobile and desktop viewports.
 */
export default function SectionTechTitle({
  lines,
  align = "left",
  className = "mb-4",
}: SectionTechTitleProps) {
  return (
    <div className={className}>
      <h2 className="sr-only">{lines.join(" ")}</h2>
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
