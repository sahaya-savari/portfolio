import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
  CAREER_PROFILE,
  CONTACT_INFO,
  EDUCATION_HISTORY,
  EXPERIENCES,
  FEATURED_CREDENTIALS,
  HONORS_AND_AWARDS,
  LEADERSHIP_AND_ACTIVITIES,
  PROJECTS,
} from "../../data";
import { getPortfolioSystemPrompt } from "../aiContext";
import { answerQuestion } from "../sahayaKnowledge";

const BANNED_PUBLIC_STRINGS = [
  "65.06",
  "65.03",
  "63.83",
  "IBM Data Analyst Specialization",
  "IBM Specialization",
  "nielit-ai-cert.jpg",
  "hodolabs-training-cert.webp",
  "accomplishments/specialization/DDWFE1NB25DZ",
  "daily-spark-app-da74b.web.app",
  "sahayasavari.info@gmail.com",
  "Source Code Verified",
  "Verified execution",
  "real-time verified",
  "Top Verified Skills",
  "Runtime integrations not separately tested",
  "intended six-month",
  "intended 6-month",
];

describe("Portfolio Factual Consistency & Privacy Guardrails", () => {
  it("uses the standardized official identity and headline", () => {
    expect(CONTACT_INFO.name).toBe("Sahaya Savari F");
    expect(CONTACT_INFO.headline).toBe(
      "M.Sc. Artificial Intelligence Student | Aspiring AI/ML Engineer and Full-Stack Developer | Python, React and TypeScript",
    );
    expect(CAREER_PROFILE.headline).toBe(CONTACT_INFO.headline);
    expect(CONTACT_INFO.website).toBe("https://sahayasavari.dev");
  });

  it("keeps all four certifications accurate with IBM Professional Certificate and NIELIT ID redacted", () => {
    expect(FEATURED_CREDENTIALS).toHaveLength(4);

    const ibm = FEATURED_CREDENTIALS.find(
      (c) => c.title === "IBM Data Analyst Professional Certificate",
    );
    expect(ibm).toBeDefined();
    expect(ibm?.issueDate).toBe("28 August 2024");
    expect(ibm?.credentialId).toBe("DDWFE1NB25DZ");
    expect(ibm?.verifyUrl).toBe("https://coursera.org/verify/professional-cert/DDWFE1NB25DZ");

    const nptel = FEATURED_CREDENTIALS.find(
      (c) => c.title === "Introduction to Machine Learning (Tamil)",
    );
    expect(nptel?.issueDate).toBe("March 2026");
    expect(nptel?.credentialId).toBe("NPTEL26CS73S470101904");
    expect(nptel?.verifyUrl).toBe(
      "https://nptel.ac.in/noc/E_Certificate/NOC26CS73S47010190403177914",
    );

    const yuva = FEATURED_CREDENTIALS.find((c) => c.title === "Yuva AI for All (Tamil)");
    expect(yuva).toBeDefined();
    expect(yuva?.issueDate).toBe("16 March 2026");
    expect(yuva?.credentialId).toBeUndefined();
    expect(yuva?.verifyUrl).toBeUndefined();
    expect(yuva?.image).toMatch(/^\/certificates\/nielit-ai-cert-redacted-[a-f0-9]+\.jpg$/);

    const hodo = FEATURED_CREDENTIALS.find(
      (c) => c.title === "Web Development and Software Engineering",
    );
    expect(hodo?.issueDate).toBe("18 June 2026");
    expect(hodo?.credentialId).toBe("HL/TRN/SJCT/2026/822");
    expect(hodo?.verifyUrl).toBeUndefined();
    expect(hodo?.image).toMatch(
      /^\/certificates\/hodolabs-training-cert-redacted-[a-f0-9]+\.webp$/,
    );
  });

  it("keeps HodoLabs internship facts accurate and separate from training", () => {
    const intern = EXPERIENCES.find((e) => e.role === "Digital Marketing Intern");
    expect(intern?.company).toBe("HodoLabs Technologies Pvt. Ltd.");
    expect(intern?.location).toBe("Remote");
    expect(intern?.period).toBe("June 2026 - Present");
    expect(intern?.highlights.join(" ")).toContain("5 client websites");
    expect(intern?.skills).not.toContain("PostgreSQL");
    expect(intern?.skills).not.toContain("React.js");

    const training = EXPERIENCES.find((e) => e.type === "Training");
    expect(training?.period).toBe("15 May 2026 - 14 June 2026");
  });

  it("enforces AIxcelerate 2026, VibeCraft 2026, BOOTFEST, and Leadership facts", () => {
    const aix = HONORS_AND_AWARDS.find((a) => a.event.includes("AIxcelerate"));
    expect(aix?.date).toBe("September 2026");
    expect(aix?.desc).toContain("Jeeva Loganathan");
    expect(aix?.desc).toContain("INR 8,000");
    expect(aix?.desc).not.toMatch(/sole presenter|team leader and sole|15,?000/i);

    const vibe = HONORS_AND_AWARDS.find((a) => a.event.includes("VibeCraft"));
    expect(vibe?.date).toBe("September 2026");
    expect(vibe?.badge).toBe("5th Place");
    expect(vibe?.desc).not.toMatch(/24-hour|24H/i);
    expect(vibe?.tags).not.toContain("24H Hackathon");

    const boot = HONORS_AND_AWARDS.find((a) => a.event.includes("BOOTFEST"));
    expect(boot?.date).toBe("March 12, 2026");
    expect(boot?.desc).not.toMatch(/Led St\. Joseph/i);

    const cr = LEADERSHIP_AND_ACTIVITIES.find((l) => l.role.includes("Class Representative"));
    expect(cr?.period).toBe("June 2022 - July 2023");
  });

  it("keeps B.Sc. percentage unpublished, avoids missing-grade rendering defects, and preserves school marks", () => {
    const bsc = EDUCATION_HISTORY.find((e) => e.degree.includes("B.Sc. Data Science"));
    expect(bsc?.grade).toBeUndefined();

    const msc = EDUCATION_HISTORY.find((e) => e.degree.includes("M.Sc. Artificial Intelligence"));
    expect(msc?.grade).toBe("Pursuing");

    const ctx = getPortfolioSystemPrompt();
    expect(ctx).not.toContain("[undefined]");
    expect(ctx).not.toContain("[]");
    expect(ctx).not.toContain("()");
    expect(ctx).not.toContain("65.06");

    const sli = PROJECTS.find((p) => p.id === "sli-vault");
    expect(sli?.techStack).toContain("Flutter");
    expect(sli?.techStack).toContain("Dart");
    expect(sli?.techStack).not.toContain("React");
    expect(sli?.techStack).not.toContain("Python");

    const xii = EDUCATION_HISTORY.find((e) => e.degree.includes("Class XII"));
    expect(xii?.grade).toBe("470/600 (78.33%)");
    const x = EDUCATION_HISTORY.find((e) => e.degree.includes("Class X ("));
    expect(x?.grade).toBe("425/500 (85.00%)");
    expect(x?.institution).toBe("St. Mary's Higher Secondary School, Madurai");
    expect(x?.period).toBe("2020");
  });

  it("blocks banned strings, sensitive NIELIT IDs, unverified percentages, and em dashes across public files", () => {
    const filesToCheck = [
      "src/data.ts",
      "src/data/caseStudies.ts",
      "src/lib/sahayaKnowledge.ts",
      "src/lib/aiContext.ts",
      "src/pages/RecruiterMode.tsx",
      "src/pages/ResumePage.tsx",
      "src/components/DevDashboard.tsx",
      "src/components/SkillsMatrix.tsx",
      "src/sections/AboutSection.tsx",
      "src/sections/CertificationsSection.tsx",
      "worker/index.ts",
      "public/llms.txt",
      "public/llms-full.txt",
    ];

    for (const relPath of filesToCheck) {
      const content = fs.readFileSync(path.resolve(process.cwd(), relPath), "utf-8");
      for (const banned of BANNED_PUBLIC_STRINGS) {
        expect(content, `${relPath} must not contain "${banned}"`).not.toContain(banned);
      }
      expect(content, `${relPath} must not contain a NIELIT certificate/enrolment ID`).not.toMatch(
        /20\d{14}-\d{6}/,
      );
    }

    const llms = fs.readFileSync(path.resolve(process.cwd(), "public/llms.txt"), "utf-8");
    const llmsFull = fs.readFileSync(path.resolve(process.cwd(), "public/llms-full.txt"), "utf-8");
    expect(llms).toContain("IBM Data Analyst Professional Certificate");
    expect(llmsFull).toContain("IBM Data Analyst Professional Certificate");
    expect(llms).toContain("SLI Vault");
    expect(llmsFull).toContain("SLI Vault");
    expect(llms).not.toContain("—");
    expect(llmsFull).not.toContain("—");

    // Sanity check chatbot does not leak banned values
    const cgpaAns = answerQuestion("What is your CGPA?");
    expect(cgpaAns).not.toContain("65.06");
    expect(cgpaAns).not.toContain("65.03");
    expect(cgpaAns).not.toContain("63.83");
  });

  it("removes defunct Mux URLs and HLS claims from public source files", () => {
    const contactSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/sections/ContactSection.tsx"),
      "utf-8",
    );
    const statsSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/sections/StatsSection.tsx"),
      "utf-8",
    );
    const dataSrc = fs.readFileSync(path.resolve(process.cwd(), "src/data.ts"), "utf-8");
    const caseStudiesSrc = fs.readFileSync(
      path.resolve(process.cwd(), "src/data/caseStudies.ts"),
      "utf-8",
    );
    expect(contactSrc).not.toContain("mux.com");
    expect(statsSrc).not.toContain("mux.com");
    expect(dataSrc).not.toMatch(/HLS video streaming/i);
    expect(caseStudiesSrc).not.toMatch(/HLS is used/i);

    const vibe = PROJECTS.find((p) => p.id === "vibecraft-2026");
    expect(vibe?.techStack).toContain("Next.js 16");
    const sli = PROJECTS.find((p) => p.id === "sli-vault");
    expect(sli?.desc).toContain("Android");
    expect(sli?.desc).toContain("Windows");
    expect(sli?.desc).toContain("Linux");
  });
});
