interface ProjectArchitectureDiagramProps {
  projectId: string;
}

interface DiagramStep {
  title: string;
  sub: string;
  accent: string;
}

const PREPMIND_STEPS: DiagramStep[] = [
  { title: "React / TS Client", sub: "Auth, chat, notes UI", accent: "#60a5fa" },
  { title: "Node / Express API", sub: "Session & request routing", accent: "#818cf8" },
  { title: "RAG Retrieval", sub: "Embeddings + top passages", accent: "#34d399" },
  { title: "Supabase / Postgres", sub: "Auth & saved notes", accent: "#22d3ee" },
  { title: "LLM Fallback Chain", sub: "Gemini -> Groq -> NIM", accent: "#fbbf24" },
];

const SLIVAULT_STEPS: DiagramStep[] = [
  { title: "Flutter / Dart UI", sub: "Android, Windows, Linux", accent: "#60a5fa" },
  { title: "Capture Services", sub: "Links, Markdown, images", accent: "#818cf8" },
  { title: "Local Enrichment", sub: "OpenGraph & color palette", accent: "#34d399" },
  { title: "App-Private SQLite", sub: "Zero cloud, zero telemetry", accent: "#22d3ee" },
  { title: "ZIP v3 Backup", sub: "SHA-256 verified export", accent: "#fbbf24" },
];

function FlowDiagram({
  label,
  steps,
  caption,
}: {
  label: string;
  steps: DiagramStep[];
  caption: string;
}) {
  return (
    <figure className="mt-6 rounded-2xl border border-white/10 bg-[#0b0b10] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="text-[11px] font-mono uppercase tracking-widest text-white/60">
          Architecture Flow
        </span>
        <span className="text-[10px] font-mono text-white/40">{label}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-2 items-stretch">
        {steps.map((step, i) => (
          <div key={step.title} className="relative flex flex-col sm:flex-row items-center gap-2">
            <div className="w-full h-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-left flex flex-col justify-center">
              <span
                className="inline-block w-6 h-0.5 rounded-full mb-2"
                style={{ backgroundColor: step.accent }}
                aria-hidden="true"
              />
              <div className="text-xs font-heading font-semibold text-white leading-snug">
                {step.title}
              </div>
              <div className="text-[11px] font-body text-white/55 mt-0.5 leading-snug">
                {step.sub}
              </div>
            </div>
            {i < steps.length - 1 && (
              <svg
                className="w-4 h-4 shrink-0 text-white/35 rotate-90 sm:rotate-0"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8h9m0 0L8.5 4.5M12 8l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs font-body text-white/45 leading-relaxed">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function ProjectArchitectureDiagram({ projectId }: ProjectArchitectureDiagramProps) {
  if (projectId === "prepmind-ai") {
    return (
      <FlowDiagram
        label="PrepMind AI · RAG Pipeline"
        steps={PREPMIND_STEPS}
        caption="Implemented architecture based on public repository source files (api/ai.js, api/rag.js, server/server.js, server/db.js, and app/src/context/AuthContext.tsx). Grounded answers return retrieved source citations with multi-provider fallback."
      />
    );
  }

  if (projectId === "sli-vault") {
    return (
      <FlowDiagram
        label="SLI Vault · Local-First Storage"
        steps={SLIVAULT_STEPS}
        caption="Cross-platform Flutter/Dart desktop and mobile application architecture storing links, Markdown notes, and images in app-private SQLite with portable SHA-256 verified ZIP v3 backups. Separate browser demo hosted on GitHub Pages."
      />
    );
  }

  return null;
}
