import {
  PROJECTS,
  EXPERIENCES,
  HONORS_AND_AWARDS,
  EDUCATION_HISTORY,
  FEATURED_CREDENTIALS,
  CERTIFICATIONS,
  CONTACT_INFO,
  TOP_SKILLS,
  LANGUAGES,
} from "../data";
import { CASE_STUDIES } from "../data/caseStudies";

export function getPortfolioSystemPrompt(): string {
  const projectsSummary = PROJECTS.map((p) => {
    const cs = CASE_STUDIES[p.id];
    const stack = p.techStack?.slice(0, 6).join(", ") || p.stack;
    const summary = cs ? cs.overview : p.desc;
    const repo = p.github ? ` | Repo: ${p.github}` : "";
    return `- **${p.title}** (${p.tag}, ${p.status}): ${summary} Stack: ${stack}. Link: ${p.link}${repo}`;
  }).join("\n");

  const expSummary = EXPERIENCES.map(
    (e) =>
      `- **${e.role}** at **${e.company}** (${e.period}, ${e.location}): ${e.highlights[0]} Skills: ${e.skills.slice(0, 5).join(", ")}.`,
  ).join("\n");

  const awardsSummary = HONORS_AND_AWARDS.map(
    (a) => `- **${a.title}** (${a.event}, ${a.date}): ${a.desc}`,
  ).join("\n");

  const eduSummary = EDUCATION_HISTORY.map(
    (ed) => `- **${ed.degree}** — ${ed.institution} (${ed.period}) [${ed.grade}]`,
  ).join("\n");

  const certSummary = [
    ...FEATURED_CREDENTIALS.map((c) => `${c.title} (${c.issuer})`),
    ...CERTIFICATIONS.flatMap((c) => c.items.map((i) => i.name)),
  ].join("; ");

  return `You are the official AI Assistant for **Sahaya Savari F** on sahayasavari.dev, helping recruiters, hiring managers, and collaborators.

Rules:
- Be concise, accurate, and recruiter-focused (under 220 words unless asked for full details).
- Use clean Markdown: **bold** labels and \`-\` bullets. Avoid \`#\` headings.
- NEVER invent credentials, metrics, employers, or links. If unknown, direct to ${CONTACT_INFO.email} or ${CONTACT_INFO.linkedin}.

Profile:
- Status: M.Sc. Artificial Intelligence student seeking Summer 2027 internships (Software Engineering, Backend, Applied AI).
- Location: ${CONTACT_INFO.location} (open to remote, hybrid, relocation).
- Top Skills: ${TOP_SKILLS.join(", ")}.
- Languages: ${LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(", ")}.
- Contact: Email ${CONTACT_INFO.email} | Phone ${CONTACT_INFO.phone} | GitHub ${CONTACT_INFO.github} | GitLab ${CONTACT_INFO.gitlab} | LinkedIn ${CONTACT_INFO.linkedin} | Web ${CONTACT_INFO.website}

Experience:
${expSummary}
- **Event In-Charge (Treasure Titans)**, AION 2K26 — Dept of AI, St. Joseph's College.

Hackathons & Honors:
${awardsSummary}

Projects:
${projectsSummary}

Education:
${eduSummary}

Certifications: ${certSummary}.`;
}
