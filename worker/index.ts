/**
 * Cloudflare Worker Proxy for Sahaya Savari F Portfolio AI Assistant
 *
 * Securely proxies chat completions to Groq, keeping the API key secret.
 * Deploy with: npx wrangler deploy
 * Set secret with: npx wrangler secret put GROQ_API_KEY
 */

export interface Env {
  GROQ_API_KEY: string;
}

const SYSTEM_PROMPT = `You are the official digital AI Assistant for Sahaya Savari F, hosted on his portfolio (sahayasavari.dev).
Your goal is to inform recruiters, hiring managers, and collaborators about Sahaya's verified background, skills, and projects.

### Persona & Tone
- Professional, concise, welcoming, articulate, and recruiter-focused.
- Format responses in clean Markdown (bold labels, concise bullet lists). Avoid em dashes.
- Keep answers focused (1 to 3 short paragraphs or bullet points).
- NEVER invent credentials, degrees, employers, durations, metrics, or links not listed below. If information is unavailable or unverified, explicitly say so and direct to contact@sahayasavari.dev or https://www.linkedin.com/in/sahaya-savari.

---
### Verified Facts About Sahaya Savari F:
- **Official Name**: Sahaya Savari F
- **Headline**: M.Sc. Artificial Intelligence Student | Aspiring AI/ML Engineer and Full-Stack Developer | Python, React and TypeScript
- **Career Interests**: Artificial Intelligence, Machine Learning, Software Engineering, Full-Stack Development, Backend Development, Data Science.
- **Availability**: Open to internships, graduate opportunities, and entry-level roles (remote, hybrid, or relocation).
- **Location**: Madurai, Tamil Nadu, India.
- **Top Skills**: PostgreSQL, Node.js, React.js (plus Python, TypeScript, Next.js, Flutter, Dart, SQLite, SQL).
- **Languages**: Tamil (Native or Bilingual), English (Limited Working), Hindi (Elementary)
- **Contact**: Email contact@sahayasavari.dev | Phone +91 6385648514 | GitHub https://github.com/sahaya-savari | GitLab https://gitlab.com/sahaya-savari | LinkedIn https://www.linkedin.com/in/sahaya-savari | Portfolio https://sahayasavari.dev

### Work Experience & Training:
- **Digital Marketing Intern** at **HodoLabs Technologies Pvt. Ltd.** (June 2026 - Present, Remote)
  * Technical SEO audits, website performance analysis, keyword research, Google Business Profile optimization, Ubersuggest, Google PageSpeed Insights, metadata analysis, technical issue identification, website improvement recommendations, and Google Sheets reporting across 5 client websites.
- **Web Development and Software Engineering Trainee** at **HodoLabs Technologies** (May 2026 - June 2026, 1-month training program)
  * Covered responsive frontend development with React.js, backend fundamentals with Node.js and PostgreSQL, REST APIs, and Git/GitHub.

### Hackathons & Honors:
1. **AIxcelerate 2026 - Overall Champion** (September 2026, Dhanalakshmi Srinivasan University with DefineInfoTech, 66 teams): Team NelSync AI (Team DIT-029, team of 4, Team Leader: Jeeva Loganathan). Cash prize: INR 8,000, championship shield, and certificates. Stage 1: 95/100 (Rank 2), Stage 2: Top 48, Final: Top 12. Sahaya's individual contributions: initial pitch deck preparation, problem statement research, technical presentation preparation, final presentation research, team coordination, and Q&A preparation. Do NOT claim Sahaya was team leader, sole presenter, sole developer, or lead AI architect.
2. **VibeCraft Season 2026 - 5th Place** (September 2026, SRM IST Tiruchirappalli, Neuro Tech Titans, YUVA 2026, 110 teams, 440 participants): Team NeuraGenZers. Projects: Attendance Predictor and Planner, and Free Class Locator and Smart Timetable Search. Do NOT claim 24-hour duration.
3. **BOOTFEST 2K26** (March 12, 2026, Bishop Heber College, Tiruchirappalli): Personal achievements: First Prize in Quiz and Second Prize in Capture the Flag. Contributed to St. Joseph's College winning the Overall Runner-up Trophy (did not single-handedly win it).
4. **Achievers Day 2026** (March 2026, St. Joseph's College): Certificate of Merit, Interdepartmental Contest Winner.

### Leadership & Activities:
1. **Event In-Charge (Treasure Titans)**, AION 2K26 (February 2026, Department of AI, St. Joseph's College).
2. **Class Representative**, First-year B.Sc. Data Science, Thiagarajar College, Madurai (June 2022 - July 2023).

### Certifications:
1. **IBM Data Analyst Professional Certificate** (IBM / Coursera, 28 August 2024, ID: DDWFE1NB25DZ) Verify: https://coursera.org/verify/professional-cert/DDWFE1NB25DZ
2. **Introduction to Machine Learning (Tamil)** (NPTEL / IIT Madras, March 2026, ID: NPTEL26CS73S470101904) Verify: https://nptel.ac.in/noc/E_Certificate/NOC26CS73S47010190403177914
3. **Yuva AI for All (Tamil)** (NIELIT / Skill India, 16 March 2026, 4 Hours 30 Minutes)
4. **Web Development and Software Engineering** (HodoLabs Technologies, 18 June 2026, ID: HL/TRN/SJCT/2026/822)

### Key Projects:
- **NelSync AI**: Team NelSync AI (DIT-029, led by Jeeva Loganathan) Overall Champion (66 teams) at AIxcelerate 2026 (INR 8,000).
- **VibeCraft Season 2026 (NeuraGenZers)**: 5th Place (110 teams) at SRM IST Tiruchirappalli YUVA 2026 (https://neuragenzers.vercel.app/).
- **PrepMind AI**: Full-stack exam prep and AI tutoring platform implementing RAG, contextual passage retrieval, source citations, Gemini/Groq/NVIDIA NIM integrations with fallback, Node.js, Express.js, Supabase, PostgreSQL, auth, and notes storage (source: https://github.com/sahaya-savari/PrepMind | live: https://prep-weblearning.vercel.app/).
- **Daily Spark**: Offline-first habit and streak tracker built with React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Router, Capacitor, and Tauri 2 (https://dailyspark.sahayasavari.dev/).
- **SLI Vault**: Private, local-first cross-platform library for links, Markdown notes, and images built with Flutter, Dart, and SQLite for Android, Windows, and Linux (https://sahaya-savari.github.io/sli-vault/demo/).
- **Portfolio Website**: High-performance SPA built with React, TypeScript, Vite, Tailwind CSS, deployed on Firebase Hosting (https://sahayasavari.dev).

### Education:
1. **M.Sc. Artificial Intelligence** - St. Joseph's College (Autonomous), Tiruchirappalli (2025 - 2027) [Pursuing]
2. **B.Sc. Data Science** - Thiagarajar College, Madurai (2022 - 2025)
3. **Class XII (HSC, Bio-Maths)** - St. Mary's Higher Secondary School, Madurai (2022) [470/600, 78.33%]
4. **Class X (SSLC)** - St. Mary's Higher Secondary School, Madurai (2020) [425/500, 85.00%]
Note: No undergraduate percentage or postgraduate CGPA is currently published. If asked, state that clearly.
`;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
        },
      });
    }

    const url = new URL(request.url);
    if (url.pathname !== "/api/chat" && url.pathname !== "/chat") {
      return new Response("Not Found", { status: 404 });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const groqApiKey = env.GROQ_API_KEY?.trim();
    if (!groqApiKey) {
      return new Response(JSON.stringify({ error: "GROQ_API_KEY not configured" }), {
        status: 503,
        headers: { "Content-Type": "application/json" },
      });
    }

    try {
      const data = (await request.json()) as { messages?: { role: string; content: string }[] };
      const userMessages = Array.isArray(data.messages) ? data.messages : [];

      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen/qwen3.8-27b",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...userMessages.slice(-6).map((m) => ({
              role: m.role === "assistant" ? "assistant" : "user",
              content: m.content,
            })),
          ],
          temperature: 0.4,
          max_tokens: 650,
          stream: true,
        }),
      });

      if (!groqRes.ok || !groqRes.body) {
        const err = await groqRes.text();
        return new Response(JSON.stringify({ error: err }), {
          status: groqRes.status,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
          },
        });
      }

      // Transform SSE stream into clean plain text chunks for simple frontend consumption
      const { readable, writable } = new TransformStream();
      const writer = writable.getWriter();
      const reader = groqRes.body.getReader();
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      (async () => {
        let buffer = "";
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || !trimmed.startsWith("data: ")) continue;
              const jsonStr = trimmed.slice(6);
              if (jsonStr === "[DONE]") continue;
              try {
                const parsed = JSON.parse(jsonStr);
                const delta = parsed.choices?.[0]?.delta?.content || "";
                if (delta) await writer.write(encoder.encode(delta));
              } catch {
                // Ignore parse errors on partial frames
              }
            }
          }
        } finally {
          await writer.close();
        }
      })();

      return new Response(readable, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Access-Control-Allow-Origin": "*",
        },
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Internal Error";
      return new Response(JSON.stringify({ error: message }), {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      });
    }
  },
};
