import {
  PROJECTS,
  FEATURED_CREDENTIALS,
  EXPERIENCES,
  HONORS_AND_AWARDS,
  LEADERSHIP_AND_ACTIVITIES,
  EDUCATION_HISTORY,
  CAREER_PROFILE,
  CONTACT_INFO,
  TOP_SKILLS,
  LANGUAGES,
} from "../data";
import { CASE_STUDIES } from "../data/caseStudies";

const escapeRegExp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const hasWord = (q: string, word: string) =>
  new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(word)}(?:$|[^a-z0-9])`, "i").test(q);

const hasAny = (q: string, items: string[]) =>
  items.some((item) => (item.includes(" ") ? q.includes(item) : hasWord(q, item)));

function formatEducationList(): string {
  return EDUCATION_HISTORY.map((ed) => {
    const gradePart = ed.grade ? ` - **${ed.grade}**` : "";
    return `- **${ed.degree}**\n  ${ed.institution} (${ed.period})${gradePart}\n  *Focus:* ${ed.focus}`;
  }).join("\n\n");
}

function formatCertificationList(): string {
  return FEATURED_CREDENTIALS.map((c) => {
    const idPart = c.credentialId ? ` | *ID:* ${c.credentialId}` : "";
    const verifyPart = c.verifyUrl ? `\n  [Verify Credential](${c.verifyUrl})` : "";
    return `- **${c.title}** - ${c.issuer}\n  *Issued:* ${c.issueDate || "Pending"}${idPart}\n  ${c.desc}${verifyPart}`;
  }).join("\n\n");
}

export function answerQuestion(query: string): string {
  const q = query.trim().toLowerCase().replace(/\s+/g, " ");

  if (!q) {
    return `I am Sahaya Savari F's portfolio assistant. Ask me about his education, internship, certifications, projects, hackathons, skills, or contact details.`;
  }

  // 1. Academic grades, CGPA, GPA, percentage, school marks (high priority before generic education)
  if (
    hasAny(q, [
      "cgpa",
      "gpa",
      "percentage",
      "percent",
      "marks",
      "marksheet",
      "grade",
      "grades",
      "class xii",
      "class x",
      "12th",
      "10th",
      "hsc",
      "sslc",
    ])
  ) {
    return (
      `**Academic Marks & Grades:**\n\n` +
      `No verified undergraduate percentage (B.Sc. Data Science) or postgraduate CGPA (M.Sc. Artificial Intelligence) is currently published on this portfolio.\n\n` +
      `**Confirmed School Marks:**\n` +
      `- **Class XII (HSC, Bio-Maths):** St. Mary's Higher Secondary School, Madurai (2022) - **470/600 (78.33%)**\n` +
      `- **Class X (SSLC):** St. Mary's Higher Secondary School, Madurai (2020) - **425/500 (85.00%)**\n\n` +
      `For official academic records, please contact [${CONTACT_INFO.email}](mailto:${CONTACT_INFO.email}).`
    );
  }

  // 2. Specific certification queries (BEFORE VibeCraft's "yuva" and BEFORE generic "ai" / "quiz")
  if (hasAny(q, ["yuva ai", "yuva ai for all", "nielit", "skill india"])) {
    const c = FEATURED_CREDENTIALS.find((cred) => cred.title.includes("Yuva AI"))!;
    return (
      `**${c.title}**\n\n` +
      `- **Issuer:** ${c.issuer}\n` +
      `- **Issue Date:** ${c.issueDate}\n` +
      `- **Duration:** 4 Hours 30 Minutes\n\n` +
      `${c.desc}`
    );
  }

  if (hasAny(q, ["ibm", "coursera", "data analyst"])) {
    const c = FEATURED_CREDENTIALS.find((cred) => cred.title.includes("IBM"))!;
    return (
      `**${c.title}**\n\n` +
      `- **Issuer:** ${c.issuer}\n` +
      `- **Issue Date:** ${c.issueDate}\n` +
      `- **Credential ID:** ${c.credentialId}\n` +
      (c.verifyUrl ? `- [Verify Credential](${c.verifyUrl})\n\n` : "\n") +
      `${c.desc}`
    );
  }

  if (hasAny(q, ["nptel", "iit madras", "introduction to machine learning"])) {
    const c = FEATURED_CREDENTIALS.find(
      (cred) => cred.title.includes("NPTEL") || cred.issuer.includes("NPTEL"),
    )!;
    return (
      `**${c.title}**\n\n` +
      `- **Issuer:** ${c.issuer}\n` +
      `- **Issue Date:** ${c.issueDate}\n` +
      `- **Credential ID:** ${c.credentialId}\n` +
      (c.verifyUrl ? `- [Verify Credential](${c.verifyUrl})\n\n` : "\n") +
      `${c.desc}`
    );
  }

  if (
    hasAny(q, [
      "certification",
      "certifications",
      "certificaton",
      "certificatons",
      "certficate",
      "certficates",
      "certificate",
      "certificates",
      "credential",
      "credentials",
      "courses",
      "specialization",
      "show certifications",
      "list certifications",
    ])
  ) {
    return `**Certifications & Credentials:**\n\n` + formatCertificationList();
  }

  // 3. BOOTFEST / Quiz / CTF (BEFORE PrepMind's "quiz" and BEFORE NelSync's "prize")
  if (hasAny(q, ["bootfest", "capture the flag", "ctf", "quiz", "bishop heber"])) {
    return (
      `**BOOTFEST 2K26 (Bishop Heber College, Tiruchirappalli - 12 March 2026)**\n\n` +
      `- **Personal Achievements:** First Prize in Quiz and Second Prize in Capture the Flag (CTF).\n` +
      `- **College Contribution:** Contributed to St. Joseph's College winning the Overall Runner-up Trophy.\n\n` +
      `Personal event results are distinct from the overall college trophy.`
    );
  }

  // 4. AIxcelerate 2026 / NelSync AI / Prize money / Team leader
  if (
    hasAny(q, [
      "nelsync",
      "aixcelerate",
      "paddy",
      "procurement",
      "jeeva",
      "dit-029",
      "prize money",
      "cash prize",
      "prize",
      "how much prize",
      "defineinfotech",
      "dhanalakshmi",
    ])
  ) {
    const p = PROJECTS.find((proj) => proj.id === "nelsync-ai")!;
    return (
      `**NelSync AI - Overall Champion (AIxcelerate 2026 Hackathon)**\n\n` +
      `Team NelSync AI (**Team DIT-029**, 4 members, led by **Jeeva Loganathan**) won **Overall Champion out of 66 competing teams** at AIxcelerate 2026 (September 2026), hosted by Dhanalakshmi Srinivasan University with DefineInfoTech.\n\n` +
      `**Award & Milestones:**\n` +
      `- **Cash Prize:** INR 8,000, championship shield, and certificates.\n` +
      `- **Stage 1:** 95/100 (Rank 2) | **Stage 2:** Top 48 | **Final:** Top 12.\n\n` +
      `**Sahaya's Individual Contributions:**\n` +
      `- Initial pitch deck preparation and problem statement research.\n` +
      `- Technical presentation preparation and final presentation research.\n` +
      `- Team coordination and Q&A preparation.\n\n` +
      `**Stack:** Python, Machine Learning, Data Analytics, Logistics Optimization.\n` +
      `[View Project Link](${p.link})`
    );
  }

  // 5. VibeCraft Season 2026 / NeuraGenZers (strict phrases so "Yuva AI" never hits this)
  if (
    hasAny(q, [
      "vibecraft",
      "vibe craft",
      "neuragenzers",
      "neura genzers",
      "attendance predictor",
      "free class",
      "timetable",
      "neuro tech titans",
      "yuva 2026",
      "yuva'26",
      "yuva26",
      "srm",
    ])
  ) {
    return (
      `**VibeCraft Season 2026 (Team NeuraGenZers) - 5th Place (110 Teams, 440 Participants)**\n\n` +
      `Held in **September 2026** at **SRM IST Tiruchirappalli** (organized by Neuro Tech Titans, YUVA 2026). Team NeuraGenZers built:\n\n` +
      `- **Attendance Predictor and Planner**\n` +
      `- **Free Class Locator and Smart Timetable Search**\n\n` +
      `**Tech Stack:** Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, Recharts 3, Gemini API, Vercel.\n` +
      `[Live Application](https://neuragenzers.vercel.app/)`
    );
  }

  // 6. Specific Projects
  if (hasAny(q, ["prepmind", "prep mind", "exam prep", "rag", "nvidia nim"])) {
    const p = PROJECTS.find((proj) => proj.id === "prepmind-ai");
    return (
      `**PrepMind AI - Full-Stack RAG & AI Tutoring Platform**\n\n` +
      `- **RAG & Tutoring:** Retrieval-Augmented Generation (RAG), contextual passage retrieval, Gemini embeddings, retrieved source citations, and document-based AI tutoring.\n` +
      `- **AI Providers:** Google Gemini API, Groq API, and NVIDIA NIM integrations with fallback handling.\n` +
      `- **Backend & Auth:** Node.js, Express.js, Supabase, PostgreSQL, registration, login, session management, password reset, and database-backed notes storage.\n\n` +
      `[Live Platform](${p?.link || "https://prep-weblearning.vercel.app/"}) · [GitHub](https://github.com/sahaya-savari/PrepMind)`
    );
  }

  if (hasAny(q, ["daily spark", "dailyspark", "habit", "habit tracker", "streak"])) {
    const p = PROJECTS.find((proj) => proj.id === "daily-spark");
    return (
      `**Daily Spark - Offline-First Habit Tracker**\n\n` +
      `- Local-first architecture with offline persistence, zero accounts, and zero telemetry.\n` +
      `- Cross-platform support via Capacitor (Android) and Tauri 2 (desktop).\n` +
      `- 6-month activity heatmap, 1-tap check-ins, and export/backup support.\n\n` +
      `**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Router, Capacitor, Tauri 2.\n` +
      `[Live Platform](${p?.link || "https://dailyspark.sahayasavari.dev/"}) · [GitHub](https://github.com/sahaya-savari/daily-spark)`
    );
  }

  if (hasAny(q, ["sli vault", "slivault", "vault", "flutter", "dart", "sqlite"])) {
    const p = PROJECTS.find((proj) => proj.id === "sli-vault");
    return (
      `**SLI Vault - Local-First Library for Links, Notes & Images**\n\n` +
      `- Cross-platform Flutter application (Android, Windows, Linux) using app-private SQLite storage with zero accounts, zero cloud sync, and zero telemetry.\n` +
      `- Portable ZIP v3 backups with SHA-256 verification, CSV export, and optional biometric lock.\n` +
      `- OpenGraph link previews, Markdown notes, tag cloud, and OLED Black theme.\n\n` +
      `**Tech Stack:** Flutter, Dart, SQLite (sqflite / sqflite_common_ffi).\n` +
      `[Live Browser Demo](${p?.link || "https://sahaya-savari.github.io/sli-vault/demo/"}) · [GitHub](https://github.com/sahaya-savari/sli-vault)`
    );
  }

  if (hasAny(q, ["portfolio website", "this website", "this portfolio", "this site"])) {
    const p = PROJECTS.find((proj) => proj.id === "portfolio-website")!;
    const cs = CASE_STUDIES[p.id];
    return (
      `**${p.title}**\n\n` +
      `${p.desc}\n\n` +
      `- **Tech Stack:** ${p.techStack.join(", ")}\n` +
      `- **Architecture:** ${cs ? cs.architecture : p.architecture}\n` +
      `[Live Site](${p.link}) · [GitHub](${p.github})`
    );
  }

  // 7. Leadership, Achievers Day, AION, Class Representative
  if (hasAny(q, ["achievers", "achievers day", "interdepartmental"])) {
    return (
      `**Achievers Day 2026 (St. Joseph's College - March 2026)**\n\n` +
      `Awarded a **Certificate of Merit** as **Interdepartmental Contest Winner** at St. Joseph's College (Autonomous), Tiruchirappalli.`
    );
  }

  if (hasAny(q, ["aion", "treasure titans", "class representative", "class rep", "leadership"])) {
    return (
      `**Leadership & Extracurricular Activities:**\n\n` +
      LEADERSHIP_AND_ACTIVITIES.map(
        (l) => `- **${l.role}** - ${l.organization} (${l.period})`,
      ).join("\n")
    );
  }

  // 8. Experience, Internship, Training, HodoLabs
  if (
    hasAny(q, [
      "hodolabs",
      "hodo labs",
      "internship",
      "intern",
      "trainee",
      "training",
      "experience",
      "work experience",
      "seo",
      "digital marketing",
      "ubersuggest",
      "pagespeed",
    ])
  ) {
    return (
      `**Work Experience & Training:**\n\n` +
      EXPERIENCES.map(
        (e) =>
          `- **${e.role}** at **${e.company}** (${e.period} | ${e.location})\n` +
          `  ${e.highlights.join(" ")}\n` +
          `  *Skills:* ${e.skills.join(", ")}`,
      ).join("\n\n") +
      `\n\n**Leadership & Activities:**\n` +
      LEADERSHIP_AND_ACTIVITIES.map(
        (l) => `- **${l.role}** - ${l.organization} (${l.period})`,
      ).join("\n")
    );
  }

  // 9. Career Interests / Availability / Why Hire
  if (
    hasAny(q, [
      "career interest",
      "career interests",
      "career objective",
      "why hire",
      "hire sahaya",
      "open to",
      "looking for",
      "availability",
      "available",
      "roles",
      "opportunities",
      "recruiter",
      "entry level",
      "entry-level",
      "graduate",
    ])
  ) {
    return (
      `**Why Hire Sahaya Savari F:**\n\n` +
      `1. **Hackathon Achievements:** Team NelSync AI (led by Jeeva Loganathan) won Overall Champion (66 teams) at AIxcelerate 2026 (INR 8,000); Team NeuraGenZers placed 5th (110 teams) at VibeCraft Season 2026.\n` +
      `2. **Academic Foundation:** Pursuing M.Sc. Artificial Intelligence at St. Joseph's College (Autonomous), Tiruchirappalli (2025-2027), with B.Sc. Data Science from Thiagarajar College, Madurai (2022-2025).\n` +
      `3. **Practical Technical Stack:** Experience with Python, React, TypeScript, Next.js, Node.js, Express.js, PostgreSQL, Supabase, Flutter, Dart, and SQLite.\n` +
      `4. **Industry Exposure:** Remote Digital Marketing Intern at HodoLabs Technologies Pvt. Ltd. (technical SEO audits across 5 client websites) following a 1-month Web Development and Software Engineering training program.\n\n` +
      `**Career Interests:** ${CAREER_PROFILE.interests.join(", ")}.\n` +
      `**Availability:** ${CAREER_PROFILE.availability}.`
    );
  }

  // 10. All Hackathons / Awards overview
  if (
    hasAny(q, [
      "hackathon",
      "hackathons",
      "award",
      "awards",
      "honor",
      "honors",
      "achievement",
      "achievements",
      "competition",
      "competitions",
      "trophy",
      "winner",
      "championship",
    ])
  ) {
    return (
      `**Hackathons & Achievements:**\n\n` +
      HONORS_AND_AWARDS.map(
        (a) => `- **${a.title}** (${a.date})\n  ${a.organizer}\n  ${a.desc}`,
      ).join("\n\n")
    );
  }

  // 11. All Projects overview
  if (hasAny(q, ["project", "projects", "apps", "built", "portfolio"])) {
    return (
      `**Key Projects:**\n\n` +
      PROJECTS.map((p) => `- **${p.title}** (${p.stack}): ${p.desc} [Link](${p.link})`).join("\n")
    );
  }

  // 12. Education
  if (
    hasAny(q, [
      "education",
      "educational",
      "study",
      "studies",
      "college",
      "university",
      "degree",
      "degrees",
      "qualification",
      "qualifications",
      "academic",
      "thiagarajar",
      "st. joseph",
      "st joseph",
      "m.sc",
      "msc",
      "b.sc",
      "bsc",
      "school",
    ])
  ) {
    return (
      `**Academic Background:**\n\n` +
      formatEducationList() +
      `\n\nNo verified undergraduate percentage or postgraduate CGPA is currently published.`
    );
  }

  // 13. Technical Skills & Languages
  if (
    hasAny(q, [
      "skill",
      "skills",
      "competencies",
      "tech stack",
      "stack",
      "technology",
      "technologies",
      "programming",
      "languages spoken",
      "language",
      "languages",
      "python",
      "react",
      "typescript",
      "javascript",
      "postgresql",
      "postgres",
      "node",
      "nodejs",
      "node.js",
      "machine learning",
      "supabase",
      "express",
      "tools",
      "framework",
      "frameworks",
    ])
  ) {
    return (
      `**Technical Skills & Languages:**\n\n` +
      `- **Top Skills:** ${TOP_SKILLS.join(", ")}.\n` +
      `- **Programming:** Python, TypeScript, JavaScript, SQL, Dart.\n` +
      `- **Web, Mobile & Backend:** React, Next.js, Node.js, Express.js, PostgreSQL, Supabase, Flutter, SQLite, Tailwind CSS, Vite, Firebase, REST APIs.\n` +
      `- **AI & Data:** Machine Learning, Retrieval-Augmented Generation (RAG), Data Analytics, Data Wrangling, Prompt Engineering, Gemini API, Groq API, NVIDIA NIM.\n` +
      `- **Tools & SEO:** Git, GitHub, GitLab, GitHub Actions, Vercel, Firebase Hosting, Technical SEO, Keyword Research, Google PageSpeed Insights, Ubersuggest, Google Business Profile, Google Sheets.\n` +
      `- **Languages Spoken:** ${LANGUAGES.map((l) => `${l.language} (${l.proficiency})`).join(", ")}.`
    );
  }

  // 14. Contact, Resume & Links
  if (
    hasAny(q, [
      "contact",
      "email",
      "mail",
      "phone",
      "mobile",
      "number",
      "reach",
      "linkedin",
      "github",
      "gitlab",
      "resume",
      "cv",
      "location",
      "where is",
      "located",
    ])
  ) {
    return (
      `**Contact Sahaya Savari F:**\n\n` +
      `- **Email:** [${CONTACT_INFO.email}](mailto:${CONTACT_INFO.email})\n` +
      `- **Mobile Phone:** [${CONTACT_INFO.phone}](tel:${CONTACT_INFO.phoneRaw})\n` +
      `- **Location:** ${CONTACT_INFO.location}\n` +
      `- **LinkedIn:** [linkedin.com/in/sahaya-savari](${CONTACT_INFO.linkedin})\n` +
      `- **GitHub:** [github.com/sahaya-savari](${CONTACT_INFO.github})\n` +
      `- **GitLab:** [gitlab.com/sahaya-savari](${CONTACT_INFO.gitlab})\n` +
      `- **Website:** [${CONTACT_INFO.website}](${CONTACT_INFO.website})\n` +
      `- **Resume:** [View Resume](/resume)`
    );
  }

  // 15. Identity, Name, Study College, Location, Availability, Resume
  if (
    hasAny(q, [
      "where are you studying",
      "where do you study",
      "where is he studying",
      "which college",
      "current college",
      "what college",
      "what university",
      "which university",
      "studying now",
      "currently studying",
    ])
  ) {
    return (
      `**Current Studies:**\n\n` +
      `Sahaya Savari F is currently pursuing an **M.Sc. in Artificial Intelligence** (2025-2027) at **St. Joseph's College (Autonomous), Tiruchirappalli**, Tamil Nadu, India.\n\n` +
      `He previously completed his **B.Sc. in Data Science** (2022-2025) at **Thiagarajar College, Madurai**.`
    );
  }

  if (
    hasAny(q, [
      "where are you based",
      "where are you from",
      "where are you located",
      "where do you live",
      "where is he based",
      "where is he located",
      "hometown",
      "your location",
      "his location",
      "what city",
      "which city",
      "location",
    ])
  ) {
    return (
      `**Location:**\n\n` +
      `- **Current Study Location:** Tiruchirappalli, Tamil Nadu, India (St. Joseph's College)\n` +
      `- **Hometown:** Madurai, Tamil Nadu, India\n\n` +
      `No private street address is published. For opportunities, he is open to remote, hybrid, or relocation across India.`
    );
  }

  if (hasAny(q, ["resume", "cv", "download resume", "download cv"])) {
    return (
      `**Resume:**\n\n` +
      `You can view or download Sahaya Savari F's resume on the [Resume page](/resume). For recruiter-friendly summaries, visit [Recruiter Mode](/recruiter).`
    );
  }

  if (hasAny(q, ["availability", "available for", "open to work", "open to roles"])) {
    return (
      `**Availability:**\n\n` +
      `${CAREER_PROFILE.availability}.\n\n` +
      `Reach out via [${CONTACT_INFO.email}](mailto:${CONTACT_INFO.email}) or [LinkedIn](${CONTACT_INFO.linkedin}).`
    );
  }

  if (
    hasAny(q, [
      "who is sahaya",
      "about sahaya",
      "introduce sahaya",
      "tell me about sahaya",
      "who is he",
      "what is your name",
      "whats your name",
      "what's your name",
      "your name",
      "his name",
      "full name",
      "official name",
      "who is this",
    ])
  ) {
    return (
      `**Sahaya Savari F**\n\n` +
      `${CAREER_PROFILE.headline}.\n\n` +
      `He is pursuing an M.Sc. in Artificial Intelligence at St. Joseph's College (Autonomous), Tiruchirappalli (2025-2027), after completing a B.Sc. in Data Science at Thiagarajar College, Madurai (2022-2025). He is currently a remote Digital Marketing Intern at HodoLabs Technologies Pvt. Ltd. and builds web, cross-platform, and AI/ML applications.\n\n` +
      `**Availability:** ${CAREER_PROFILE.availability}.`
    );
  }

  // 16. Greetings
  if (
    hasAny(q, [
      "hi",
      "hello",
      "hey",
      "who are you",
      "what can you do",
      "help",
      "good morning",
      "good evening",
      "good afternoon",
    ])
  ) {
    return (
      `**Hello! I am Sahaya Savari F's portfolio assistant.**\n\n` +
      `I can answer questions about his education, internship, certifications, projects, hackathons, skills, and contact details.\n\n` +
      `Try asking:\n` +
      `- *"Who led NelSync AI and what was Sahaya's contribution?"*\n` +
      `- *"What are his responsibilities at HodoLabs?"*\n` +
      `- *"Show certifications"*\n` +
      `- *"What technologies were used in SLI Vault?"*\n` +
      `- *"What are his career interests?"*`
    );
  }

  // 17. Explicit uncertainty fallback
  return (
    `I do not have confirmed details for that question on this portfolio. Please contact [${CONTACT_INFO.email}](mailto:${CONTACT_INFO.email}) or visit [LinkedIn](${CONTACT_INFO.linkedin}).\n\n` +
    `You can ask me about:\n` +
    `- **Education & Marks:** *"What is his educational background?"*\n` +
    `- **Certifications:** *"Show certifications"* or *"What is Yuva AI for All?"*\n` +
    `- **Hackathons:** *"Who won the BOOTFEST quiz?"* or *"Who led NelSync AI?"*\n` +
    `- **Projects:** *"Tell me about PrepMind AI, Daily Spark, or SLI Vault."*\n` +
    `- **Experience:** *"What did he do at HodoLabs?"*\n` +
    `- **Contact:** *"How can I reach Sahaya?"*`
  );
}

export const SUGGESTIONS: [string, string][] = [
  ["NelSync AI", "Who led NelSync AI and what was Sahaya's contribution?"],
  ["HodoLabs", "What are his actual responsibilities at HodoLabs?"],
  ["Certifications", "Show certifications"],
  ["SLI Vault", "What technologies were used in SLI Vault?"],
  ["PrepMind AI", "Tell me about PrepMind AI architecture"],
  ["Contact", "How can I contact Sahaya?"],
];
