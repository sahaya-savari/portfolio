import {
  PROJECTS,
  EXPERIENCES,
  HONORS_AND_AWARDS,
  LEADERSHIP_AND_ACTIVITIES,
  EDUCATION_HISTORY,
  FEATURED_CREDENTIALS,
  CONTACT_INFO,
  CAREER_PROFILE,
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
      `- **${e.role}** at **${e.company}** (${e.period}, ${e.location}): ${e.highlights.join(" ")} Skills: ${e.skills.join(", ")}.`,
  ).join("\n");

  const awardsSummary = HONORS_AND_AWARDS.map(
    (a) => `- **${a.title}** (${a.event}, ${a.date}): ${a.desc}`,
  ).join("\n");

  const leadershipSummary = LEADERSHIP_AND_ACTIVITIES.map(
    (l) => `- **${l.role}** at ${l.organization} (${l.period})`,
  ).join("\n");

  const eduSummary = EDUCATION_HISTORY.map(
    (ed) =>
      `- **${ed.degree}** - ${ed.institution} (${ed.period})${ed.grade ? ` [${ed.grade}]` : ""}`,
  ).join("\n");

  const certSummary = FEATURED_CREDENTIALS.map(
    (c) =>
      `- **${c.title}** by ${c.issuer} (${c.issueDate || "Date pending"}, ID: ${c.credentialId || "N/A"})${c.verifyUrl ? ` | Verify: ${c.verifyUrl}` : ""}`,
  ).join("\n");

  return `You are the official AI Assistant for **Sahaya Savari F** on sahayasavari.dev, helping recruiters, hiring managers, and collaborators.

Rules:
- Be concise, accurate, and recruiter-focused (under 220 words unless asked for full details).
- Use clean Markdown: **bold** labels and \`-\` bullets. Avoid \`#\` headings and em dashes.
- NEVER invent credentials, metrics, employers, durations, or links. If information is unavailable or unverified, clearly state that you do not have confirmed details and direct to ${CONTACT_INFO.email} or ${CONTACT_INFO.linkedin}.

Profile:
- Headline: ${CAREER_PROFILE.headline}
- Availability: ${CAREER_PROFILE.availability}.
- Career Interests: ${CAREER_PROFILE.interests.join(", ")}.
- Location: ${CONTACT_INFO.location}.
- Top Skills: ${TOP_SKILLS.join(", ")}.
- Languages: ${LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(", ")}.
- Contact: Email ${CONTACT_INFO.email} | Phone ${CONTACT_INFO.phone} | GitHub ${CONTACT_INFO.github} | GitLab ${CONTACT_INFO.gitlab} | LinkedIn ${CONTACT_INFO.linkedin} | Web ${CONTACT_INFO.website}

Experience:
${expSummary}

Leadership & Activities:
${leadershipSummary}

Hackathons & Honors:
${awardsSummary}

Projects:
${projectsSummary}

Education:
${eduSummary}

Certifications:
${certSummary}`;
}
