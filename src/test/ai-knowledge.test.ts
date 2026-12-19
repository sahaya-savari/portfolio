import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { answerQuestion, SUGGESTIONS } from "../lib/sahayaKnowledge";

describe("AI Knowledge Engine & Intent Routing Regression Suite", () => {
  // 1. Previously failing independent-review cases
  it("routes BOOTFEST quiz question to BOOTFEST, not PrepMind", () => {
    const res = answerQuestion("Who won the BOOTFEST quiz?");
    expect(res).toContain("BOOTFEST");
    expect(res).toContain("First Prize");
    expect(res).toContain("Quiz");
    expect(res).not.toContain("PrepMind AI");
  });

  it("routes Yuva AI for All question to the NIELIT certification, not VibeCraft", () => {
    const res = answerQuestion("What is Yuva AI for All?");
    expect(res).toContain("Yuva AI for All");
    expect(res).toContain("NIELIT");
    expect(res).toContain("16 March 2026");
    expect(res).not.toMatch(/20\d{14}/);
    expect(res).not.toContain("NeuraGenZers");
  });

  it("routes Quiz prize question to BOOTFEST, not NelSync AI", () => {
    const res = answerQuestion("What prize did you win in Quiz?");
    expect(res).toContain("BOOTFEST");
    expect(res).toContain("Quiz");
    expect(res).not.toContain("AIxcelerate");
  });

  it("routes 'Show certifications' to the full certifications list", () => {
    const res = answerQuestion("Show certifications");
    expect(res).toContain("IBM Data Analyst Professional Certificate");
    expect(res).toContain("Introduction to Machine Learning (Tamil)");
    expect(res).toContain("Yuva AI for All (Tamil)");
    expect(res).toContain("Web Development and Software Engineering");
    expect(res).not.toMatch(/20\d{14}/);
  });

  it("states no verified CGPA or UG percentage is published when asked", () => {
    const cgpa = answerQuestion("What is your CGPA?");
    expect(cgpa).not.toMatch(/65\.06|65\.03|63\.83/);
    expect(cgpa).toMatch(/not currently published|no verified|pending/i);

    const bscPct = answerQuestion("What is your B.Sc. percentage?");
    expect(bscPct).not.toMatch(/65\.06|65\.03|63\.83/);
    expect(bscPct).toMatch(/not currently published|no verified|pending/i);

    const grades = answerQuestion("Tell me his academic marks and GPA");
    expect(grades).not.toMatch(/65\.06|65\.03|63\.83/);
    expect(grades).toContain("78.33%");
    expect(grades).toContain("85.00%");
  });

  // 2. Certification routing (singular, plural, uppercase, specific issuers)
  it("answers IBM certification questions with Professional Certificate details", () => {
    const res = answerQuestion("When did he complete the IBM certification?");
    expect(res).toContain("IBM Data Analyst Professional Certificate");
    expect(res).toContain("28 August 2024");
    expect(res).toContain("DDWFE1NB25DZ");
    expect(res).not.toContain("Specialization");
  });

  it("answers IBM verification link queries", () => {
    const res = answerQuestion("ibm coursera verify url");
    expect(res).toContain("https://coursera.org/verify/professional-cert/DDWFE1NB25DZ");
  });

  it("answers NPTEL certification questions", () => {
    const res = answerQuestion("Tell me about his NPTEL IIT Madras course");
    expect(res).toContain("Introduction to Machine Learning (Tamil)");
    expect(res).toContain("March 2026");
  });

  it("answers NIELIT Yuva completion date without leaking certificate number", () => {
    const res = answerQuestion("When did he complete Yuva AI for All?");
    expect(res).toContain("16 March 2026");
    expect(res).toContain("4 Hours 30 Minutes");
    expect(res).not.toMatch(/20\d{14}/);
  });

  it("answers singular 'certificate' and plural 'CERTIFICATES' queries", () => {
    expect(answerQuestion("certificate")).toContain("IBM Data Analyst Professional Certificate");
    expect(answerQuestion("CERTIFICATES")).toContain("Introduction to Machine Learning (Tamil)");
    expect(answerQuestion("list his credentials")).toContain("Yuva AI for All (Tamil)");
  });

  // 3. BOOTFEST, Quiz, CTF, Achievers Day
  it("answers Capture the Flag (CTF) questions accurately", () => {
    const res = answerQuestion("Did he win anything in Capture the Flag?");
    expect(res).toContain("BOOTFEST");
    expect(res).toContain("Second Prize");
  });

  it("answers BOOTFEST overall trophy without exaggerating individual claim", () => {
    const res = answerQuestion("BOOTFEST 2K26 results");
    expect(res).toContain("Overall Runner-up Trophy");
    expect(res).toContain("Bishop Heber College");
  });

  it("answers lowercase and phrasing variations for quiz", () => {
    const res = answerQuestion("quiz winner?");
    expect(res).toContain("BOOTFEST");
    expect(res).toContain("First Prize");
  });

  // 4. NelSync AI & AIxcelerate 2026
  it("answers NelSync AI leadership accurately", () => {
    const res = answerQuestion("Who led NelSync AI?");
    expect(res).toContain("Jeeva Loganathan");
    expect(res).toContain("DIT-029");
  });

  it("answers NelSync AI individual contribution accurately", () => {
    const res = answerQuestion("What was his contribution to NelSync AI?");
    expect(res).toContain("pitch deck");
    expect(res).toContain("presentation");
  });

  it("answers NelSync AI prize money accurately (INR 8,000, not 15,000)", () => {
    const res = answerQuestion("How much prize money did his team receive?");
    expect(res).toContain("INR 8,000");
    expect(res).not.toContain("15,000");
  });

  it("answers AIxcelerate 2026 championship query", () => {
    const res = answerQuestion("Tell me about AIxcelerate 2026 hackathon");
    expect(res).toContain("Overall Champion");
    expect(res).toContain("66");
  });

  it("answers broad hackathon inquiries", () => {
    const res = answerQuestion("What hackathons has he won?");
    expect(res).toContain("AIxcelerate 2026");
    expect(res).toContain("VibeCraft");
  });

  // 5. VibeCraft & YUVA 2026 collision check
  it("answers VibeCraft date and placement without 24-hour claim", () => {
    const res = answerQuestion("When did VibeCraft take place?");
    expect(res).toContain("September 2026");
    expect(res).toContain("5th Place");
    expect(res).not.toContain("24-hour");
    expect(res).not.toContain("24H");
  });

  it("answers what was built in VibeCraft with dual app breakdown", () => {
    const res = answerQuestion("What did you build in VibeCraft?");
    expect(res).toContain("NeuraGenZers");
    expect(res).toContain("Attendance Predictor");
    expect(res).toContain("Free Class Locator");
  });

  it("distinguishes YUVA 2026 festival from Yuva AI for All certificate", () => {
    const res = answerQuestion("Tell me about YUVA 2026 at SRM");
    expect(res).toContain("VibeCraft");
    expect(res).not.toContain("NIELIT");
  });

  // 6. Projects
  it("answers PrepMind AI architecture accurately", () => {
    const res = answerQuestion("Tell me about PrepMind AI");
    expect(res).toContain("RAG");
    expect(res).toContain("Gemini");
    expect(res).toContain("Supabase");
  });

  it("answers SLI Vault technology stack strictly as Flutter/Dart/SQLite", () => {
    const res = answerQuestion("What technologies were used in SLI Vault?");
    expect(res).toContain("Flutter");
    expect(res).toContain("Dart");
    expect(res).not.toContain("React");
    expect(res).not.toContain("Python");
  });

  it("answers Daily Spark project query", () => {
    const res = answerQuestion("What is Daily Spark?");
    expect(res).toContain("Daily Spark");
    expect(res).toContain("Capacitor");
    expect(res).toContain("Tauri");
  });

  it("answers portfolio tech stack query", () => {
    const res = answerQuestion("How was this portfolio website built?");
    expect(res).toContain("React");
    expect(res).toContain("TypeScript");
    expect(res).toContain("sahayasavari.dev");
  });

  it("lists all projects on broad project queries", () => {
    const res = answerQuestion("Show me your projects");
    expect(res).toContain("PrepMind AI");
    expect(res).toContain("SLI Vault");
    expect(res).toContain("Daily Spark");
  });

  // 7. Experience, Internship, Training, Leadership
  it("answers HodoLabs internship responsibilities accurately", () => {
    const res = answerQuestion("What are his actual internship responsibilities at HodoLabs?");
    expect(res).toContain("Digital Marketing Intern");
    expect(res).toContain("5 client websites");
    expect(res).toContain("Technical SEO");
    expect(res).not.toContain("intended");
  });

  it("separates HodoLabs Web Development training from internship", () => {
    const res = answerQuestion("Tell me about his Web Development training");
    expect(res).toContain("May 2026");
    expect(res).toContain("June 2026");
  });

  it("answers AION 2K26 event in-charge query", () => {
    const res = answerQuestion("What was his role in AION 2K26?");
    expect(res).toContain("Treasure Titans");
    expect(res).toContain("Event In-Charge");
  });

  it("answers Class Representative leadership query", () => {
    const res = answerQuestion("Was he a Class Representative?");
    expect(res).toContain("Thiagarajar College");
    expect(res).toContain("June 2022");
    expect(res).toContain("July 2023");
  });

  // 8. Education & School Marks
  it("answers education background across all verified academic levels", () => {
    const res = answerQuestion("Tell me about your education background");
    expect(res).toContain("St. Joseph's College");
    expect(res).toContain("Thiagarajar College");
    expect(res).toContain("St. Mary's Higher Secondary School");
    expect(res).not.toMatch(/65\.06|65\.03|63\.83/);
  });

  it("answers Class XII marks accurately", () => {
    const res = answerQuestion("What were his Class XII marks?");
    expect(res).toContain("470/600");
    expect(res).toContain("78.33%");
  });

  it("answers Class X marks accurately", () => {
    const res = answerQuestion("What were his 10th marks?");
    expect(res).toContain("425/500");
    expect(res).toContain("85.00%");
  });

  // 9. Career, Hiring, Skills, Contact, Identity, Greetings
  it("answers career interests without restricting only to Summer 2027", () => {
    const res = answerQuestion("What are his career interests?");
    expect(res).toContain("Artificial Intelligence");
    expect(res).toContain("Full-Stack");
    expect(res).toContain("entry-level");
  });

  it("answers recruiter why-hire inquiries", () => {
    const res = answerQuestion("Why should we hire Sahaya?");
    expect(res).toContain("Sahaya Savari F");
    expect(res).toContain("AIxcelerate 2026");
  });

  it("answers technical skills queries", () => {
    const res = answerQuestion("What are your technical skills?");
    expect(res).toContain("Python");
    expect(res).toContain("React");
    expect(res).toContain("PostgreSQL");
  });

  it("answers contact requests with verified email, phone, and LinkedIn", () => {
    const res = answerQuestion("How can I contact Sahaya?");
    expect(res).toContain("contact@sahayasavari.dev");
    expect(res).not.toContain("sahayasavari.info@gmail.com");
    expect(res).toContain("6385648514");
    expect(res).toContain("linkedin.com/in/sahaya-savari");
  });

  it("answers identity query 'Who is Sahaya Savari F?'", () => {
    const res = answerQuestion("Who is Sahaya Savari F?");
    expect(res).toContain("Sahaya Savari F");
    expect(res).toContain("M.Sc. Artificial Intelligence");
  });

  it("answers 'What is your name?' and natural variations", () => {
    expect(answerQuestion("What is your name?")).toContain("Sahaya Savari F");
    expect(answerQuestion("your name")).toContain("Sahaya Savari F");
    expect(answerQuestion("what's your full name?")).toContain("Sahaya Savari F");
  });

  it("answers 'Where are you studying?' with current college and previous degree", () => {
    const res = answerQuestion("Where are you studying?");
    expect(res).toContain("St. Joseph's College");
    expect(res).toContain("Tiruchirappalli");
    expect(res).toContain("M.Sc.");
  });

  it("answers 'Where are you based?' distinguishing study city from hometown", () => {
    const res = answerQuestion("Where are you based?");
    expect(res).toContain("Tiruchirappalli");
    expect(res).toContain("Madurai");
    expect(res).toMatch(/hometown/i);
    expect(res).toMatch(/no private street address/i);
  });

  it("answers availability and resume inquiries", () => {
    expect(answerQuestion("What is your availability?")).toContain("internships");
    expect(answerQuestion("Are you available for internships?")).toContain("internships");
    expect(answerQuestion("Where can I download your resume?")).toContain("/resume");
    expect(answerQuestion("Can I download your resume?")).toContain("/resume");
  });

  it("answers internship duration and combined 10th/12th marks queries", () => {
    const intern = answerQuestion("What is your internship duration?");
    expect(intern).toContain("HodoLabs");
    expect(intern).toContain("June 2026");

    const marks = answerQuestion("What are your 10th and 12th marks?");
    expect(marks).toContain("470/600");
    expect(marks).toContain("425/500");
    expect(marks).not.toMatch(/65\.06|65\.03|63\.83/);
  });

  it("answers greetings with assistant introduction", () => {
    const res = answerQuestion("Hello!");
    expect(res).toContain("Sahaya Savari F");
    expect(res).toContain("NelSync AI");
  });

  // 10. Negative, ambiguous, empty, and typo/casing cases
  it("handles completely unknown or out-of-scope questions honestly", () => {
    const res = answerQuestion("What is his favorite movie or home street address?");
    expect(res).toMatch(
      /do not have confirmed|don't have|not available|unable to confirm|cannot verify|outside/i,
    );
    expect(res).not.toContain("real-time verified");
  });

  it("handles empty or whitespace-only queries gracefully", () => {
    const res = answerQuestion("   ");
    expect(res.length).toBeGreaterThan(20);
  });

  it("handles negative/trick questions without hallucinating", () => {
    const res = answerQuestion("Did Sahaya work at Google or Microsoft?");
    expect(res).not.toContain("Software Engineer at Google");
    expect(res).not.toContain("Intern at Microsoft");
  });

  it("handles typo/casing variation for certifications", () => {
    const res = answerQuestion("SHOW ME HIS CERTIFICATONS");
    expect(res).toContain("IBM Data Analyst Professional Certificate");
  });

  it("handles typo/casing variation for NelSync", () => {
    const res = answerQuestion("nelsync prize");
    expect(res).toContain("INR 8,000");
  });

  it("provides non-empty suggestions list", () => {
    expect(SUGGESTIONS.length).toBeGreaterThanOrEqual(4);
  });

  it("verifies public/llms.txt and public/llms-full.txt match core verified facts", () => {
    const llms = fs.readFileSync(path.resolve(process.cwd(), "public/llms.txt"), "utf-8");
    const llmsFull = fs.readFileSync(path.resolve(process.cwd(), "public/llms-full.txt"), "utf-8");

    expect(llms).not.toContain("Web Development Trainee");
    expect(llmsFull).not.toContain("Web Development Trainee");
    expect(llms).toContain("Digital Marketing Intern");
    expect(llms).toContain("contact@sahayasavari.dev");
    expect(llms).toContain("IBM Data Analyst Professional Certificate");
    expect(llms).not.toContain("65.06");
    expect(llms).not.toMatch(/20\d{14}/);
    expect(llmsFull).toContain("Digital Marketing Intern");
    expect(llmsFull).toContain("contact@sahayasavari.dev");
    expect(llmsFull).toContain("IBM Data Analyst Professional Certificate");
    expect(llmsFull).not.toContain("65.06");
    expect(llmsFull).not.toMatch(/20\d{14}/);
  });
});
