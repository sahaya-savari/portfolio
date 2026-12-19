import { useEffect, useMemo, useState } from "react";
import { Link } from "@/lib/router-compat";
import {
  ArrowLeft,
  Download,
  Mail,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Phone,
} from "lucide-react";
import SEOHead from "../components/SEOHead";
import { SITE_URL, createBreadcrumbSchema } from "../seo";
import {
  EXPERIENCES,
  HONORS_AND_AWARDS,
  EDUCATION_HISTORY,
  PROJECTS,
  CONTACT_INFO,
  TOP_SKILLS,
  LANGUAGES,
} from "../data";

export default function RecruiterMode() {
  const [copiedAts, setCopiedAts] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string>("All");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCopyAts = () => {
    const atsText = [
      `# ${CONTACT_INFO.name} - ${CONTACT_INFO.headline}`,
      `Email: ${CONTACT_INFO.primaryEmail} | Phone: ${CONTACT_INFO.phone} | Portfolio: ${CONTACT_INFO.website} | GitHub: ${CONTACT_INFO.github} | LinkedIn: ${CONTACT_INFO.linkedin}`,
      "Availability: Open to internships, graduate opportunities, and entry-level roles (remote, hybrid, or relocation)",
      "Career Interests: Artificial Intelligence, Machine Learning, Software Engineering, Full-Stack Development, Backend Development, Data Science",
      "",
      "## Professional Summary",
      "M.Sc. Artificial Intelligence student at St. Joseph's College (Autonomous), Tiruchirappalli (2025-2027), and B.Sc. Data Science graduate from Thiagarajar College, Madurai (2022-2025). Remote Digital Marketing Intern at HodoLabs Technologies Pvt. Ltd. conducting technical SEO audits across 5 client websites, following a 1-month Web Development and Software Engineering training program. Part of winning teams at AIxcelerate 2026 (Overall Champion, 66 teams, INR 8,000) and VibeCraft Season 2026 (5th Place, 110 teams).",
      "",
      "## Top Skills & Competencies",
      `- Top Skills: ${TOP_SKILLS.join(", ")}`,
      `- Programming: Python, TypeScript, JavaScript, SQL, Dart`,
      `- AI & Data: Machine Learning, Data Analytics, Data Wrangling, Prompt Engineering`,
      `- Web, Mobile & Backend: React.js, Next.js, Node.js, PostgreSQL, Flutter, SQLite, Tailwind CSS, Vite, Firebase, Vercel, REST APIs`,
      `- Languages Spoken: ${LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(", ")}`,
      "",
      "## Work Experience & Training",
      "- Digital Marketing Intern - HodoLabs Technologies Pvt. Ltd., Remote (June 2026 - Present)",
      "  * Technical SEO audits, website performance analysis, keyword research, Google Business Profile optimization, Ubersuggest, Google PageSpeed Insights, metadata analysis, and Google Sheets reporting across 5 client websites.",
      "- Web Development and Software Engineering Trainee - HodoLabs Technologies, Remote (May 2026 - June 2026)",
      "  * Completed a 1-month training program covering React.js, Node.js, PostgreSQL, REST APIs, and Git & GitHub.",
      "",
      "## Projects",
      "- NelSync AI: Team NelSync AI (DIT-029, led by Jeeva Loganathan) won Overall Champion (66 teams, INR 8,000) at AIxcelerate 2026. Contributed pitch deck, problem research, presentation prep, team coordination, and Q&A prep.",
      "- VibeCraft Season 2026 (NeuraGenZers): 5th Place (110 teams, 440 participants, September 2026) at SRM IST Tiruchirappalli YUVA 2026. Attendance Predictor and Planner & Free Class Locator and Smart Timetable Search.",
      "- PrepMind AI: Full-stack exam prep and AI tutoring platform implementing RAG, contextual passage retrieval, source citations, Gemini/Groq/NVIDIA NIM integrations with fallback, Node.js, Express.js, Supabase, PostgreSQL, auth, and notes storage.",
      "- Daily Spark: Offline-first habit and streak tracker built with React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Router, Capacitor, and Tauri 2.",
      "- SLI Vault: Local-first cross-platform library for links, Markdown notes, and images built with Flutter, Dart, and SQLite for Android, Windows, and Linux.",
      "- Portfolio Website: High-performance SPA built with React, TypeScript, Vite, and Tailwind CSS, deployed on Firebase Hosting.",
      "",
      "## Honors & Awards",
      "- AIxcelerate 2026 (September 2026) - Overall Champion, Team NelSync AI (DIT-029, led by Jeeva Loganathan), 66 teams, INR 8,000",
      "- VibeCraft Season 2026 (September 2026) - 5th Place, Team NeuraGenZers, 110 teams, 440 participants (SRM IST Tiruchirappalli)",
      "- BOOTFEST 2K26 (March 12, 2026) - First Prize in Quiz, Second Prize in Capture the Flag; contributed to St. Joseph's College Overall Runner-up Trophy",
      "- Achievers Day 2026 (March 2026) - Certificate of Merit, Interdepartmental Contest Winner (St. Joseph's College)",
      "",
      "## Leadership & Activities",
      "- Event In-Charge (Treasure Titans) - AION 2K26 (February 2026, St. Joseph's College)",
      "- Class Representative (First-year B.Sc. Data Science) - Thiagarajar College, Madurai (June 2022 - July 2023)",
      "",
      "## Education",
      "- M.Sc. Artificial Intelligence (2025 - 2027) - St. Joseph's College (Autonomous), Tiruchirappalli",
      "- B.Sc. Data Science (2022 - 2025) - Thiagarajar College, Madurai",
      "- Class XII (HSC, Bio-Maths) - St. Mary's Higher Secondary School, Madurai (2022, 470/600, 78.33%)",
      "- Class X (SSLC) - St. Mary's Higher Secondary School, Madurai (2020, 425/500, 85.00%)",
    ].join("\n");

    navigator.clipboard.writeText(atsText);
    setCopiedAts(true);
    setTimeout(() => setCopiedAts(false), 2500);
  };

  const recruiterSchema = useMemo(() => {
    const breadcrumb = createBreadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Recruiter Summary", url: `${SITE_URL}/recruiter` },
    ]);
    return {
      "@context": "https://schema.org",
      "@graph": [
        breadcrumb,
        {
          "@type": "AboutPage",
          "@id": `${SITE_URL}/recruiter/#webpage`,
          url: `${SITE_URL}/recruiter`,
          name: "Recruiter Summary | Sahaya Savari",
          mainEntity: { "@id": `${SITE_URL}/#person` },
        },
      ],
    };
  }, []);

  return (
    <>
      <SEOHead
        title="Recruiter Summary & Technical Profile | Sahaya Savari"
        description="ATS-friendly recruiter summary for Sahaya Savari F, M.Sc. Artificial Intelligence student and AI/ML and Full-Stack Developer open to internships, graduate opportunities, and entry-level roles."
        url={`${SITE_URL}/recruiter`}
        schema={recruiterSchema}
      />
      <div className="pt-32 pb-24 px-6 max-w-screen-md mx-auto min-h-screen bg-black text-white selection:bg-white selection:text-black">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-white/50 hover:text-white mb-12 transition-colors font-body text-sm no-print"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <header className="mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold tracking-tight mb-2">
              Sahaya Savari F
            </h1>
            <p className="text-lg sm:text-xl font-body text-white/70 mb-4">
              M.Sc. Artificial Intelligence Student | Aspiring AI/ML Engineer &amp; Full-Stack
              Developer
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm font-body text-white/60">
              <a
                href={`mailto:${CONTACT_INFO.primaryEmail}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400" /> {CONTACT_INFO.primaryEmail}
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-cyan-400" /> {CONTACT_INFO.phone}
              </a>
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> github.com/sahaya-savari
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> linkedin.com/in/sahaya-savari
              </a>
            </div>
          </div>
          <div className="no-print flex items-center gap-3 shrink-0">
            <button
              onClick={handleCopyAts}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium text-xs sm:text-sm transition-all cursor-pointer ${
                copiedAts
                  ? "bg-emerald-400 text-black font-semibold"
                  : "bg-white/10 hover:bg-white/20 text-white border border-white/20"
              }`}
              title="Copy formatted candidate summary for ATS / hiring managers"
            >
              {copiedAts ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedAts ? "ATS Copied!" : "Copy ATS Summary"}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full font-medium text-xs sm:text-sm hover:scale-105 transition-transform cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Save as PDF
            </button>
          </div>
        </header>

        <section className="mb-12">
          <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest mb-4">
            Professional Summary
          </h2>
          <p className="text-base font-body leading-relaxed text-white/80">
            M.Sc. Artificial Intelligence student at St. Joseph's College (Autonomous),
            Tiruchirappalli (2025-2027), and B.Sc. Data Science graduate from Thiagarajar College,
            Madurai (2022-2025). Remote Digital Marketing Intern at HodoLabs Technologies Pvt. Ltd.
            conducting technical SEO audits across 5 client websites, following a 1-month Web
            Development and Software Engineering training program. Part of winning teams at
            AIxcelerate 2026 (Overall Champion, 66 teams, INR 8,000) and VibeCraft Season 2026 (5th
            Place, 110 teams). Open to internships, graduate opportunities, and entry-level roles.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest mb-4">
            Work Experience
          </h2>
          <div className="space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company + exp.role} className="border-l-2 border-white/20 pl-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                  <h3 className="text-lg font-heading font-bold text-white">{exp.role}</h3>
                  <span className="text-xs font-mono text-white/50">{exp.period}</span>
                </div>
                <p className="text-sm font-body text-cyan-400 mb-2">
                  {exp.company} · {exp.location}
                </p>
                <ul className="text-sm font-body text-white/70 space-y-1 list-disc list-inside">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest mb-4">
            Core Competencies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 font-body text-sm text-white/80">
            <div>
              <strong className="block text-white mb-2">Languages & AI</strong>
              <ul className="space-y-1 text-white/80">
                <li>Python</li>
                <li>TypeScript / JavaScript</li>
                <li>Machine Learning / NLP</li>
                <li>SQL</li>
              </ul>
            </div>
            <div>
              <strong className="block text-white mb-2">Frontend</strong>
              <ul className="space-y-1 text-white/80">
                <li>React / Vite</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>Semantic HTML / SEO</li>
              </ul>
            </div>
            <div>
              <strong className="block text-white mb-2">Backend &amp; Tools</strong>
              <ul className="space-y-1 text-white/80">
                <li>Node.js / SQL / PostgreSQL</li>
                <li>Firebase / Vercel</li>
                <li>Git / GitHub</li>
                <li>RESTful APIs</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest">
              Top Projects
            </h2>
            <div className="no-print flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-mono text-white/50 mr-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" /> Match:
              </span>
              {[
                "All",
                "Python",
                "Machine Learning",
                "React",
                "TypeScript",
                "Next.js",
                "IndexedDB",
              ].map((skill) => (
                <button
                  key={skill}
                  onClick={() => setSelectedSkill(skill)}
                  className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    selectedSkill === skill
                      ? "bg-white text-black font-semibold"
                      : "bg-white/5 border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-8">
            {PROJECTS.filter(
              (p) =>
                selectedSkill === "All" ||
                p.stack.toLowerCase().includes(selectedSkill.toLowerCase()) ||
                p.techStack.some((t) => t.toLowerCase().includes(selectedSkill.toLowerCase())),
            ).map((project) => (
              <div key={project.id}>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-heading font-bold text-white">{project.title}</h3>
                    {project.status.includes("Champion") ||
                    project.tag.includes("Champion") ||
                    project.tag.includes("1st Place") ? (
                      <span className="text-[10px] font-mono uppercase bg-amber-500/10 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-full">
                        🏆 1st Place Champion
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono uppercase bg-white/10 text-white/70 border border-white/20 px-2 py-0.5 rounded-full">
                        {project.status}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-body text-white/50 border border-white/10 px-2 py-1 rounded-full mt-1 sm:mt-0">
                    {project.stack}
                  </span>
                </div>
                <p className="text-sm font-body text-white/70 leading-relaxed">
                  {project.longDesc || project.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest mb-4">
            Honors &amp; Awards
          </h2>
          <div className="space-y-3 font-body text-sm">
            {HONORS_AND_AWARDS.map((award) => (
              <div
                key={award.title + award.event}
                className="flex justify-between items-baseline border-b border-white/10 pb-2"
              >
                <div>
                  <span className="font-semibold text-white">
                    {award.badge} {award.title}
                  </span>{" "}
                  - {award.event} ({award.organizer})
                </div>
                <span className="text-xs text-white/50">{award.date}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-sm font-body font-bold text-white/70 uppercase tracking-widest mb-4">
            Education
          </h2>
          <div className="space-y-4">
            {EDUCATION_HISTORY.map((edu) => (
              <div key={edu.degree}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="text-lg font-bold font-body text-white">{edu.degree}</h3>
                  <span className="text-sm font-body text-white/50">
                    {edu.period} {edu.grade ? `(${edu.grade})` : ""}
                  </span>
                </div>
                <p className="text-sm font-body text-white/70">{edu.institution}</p>
                <p className="text-xs font-mono text-white/50 mt-0.5">{edu.focus}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
