import { createFileRoute } from "@tanstack/react-router";
import RecruiterMode from "@/pages/RecruiterMode";
import { buildSeoHead, SITE_URL } from "@/seo";

export const Route = createFileRoute("/recruiter")({
  head: () =>
    buildSeoHead({
      title: "Recruiter Summary & Technical Profile | Sahaya Savari",
      description:
        "ATS-friendly recruiter summary for Sahaya Savari F, M.Sc. Artificial Intelligence student and AI/ML and Full-Stack Developer open to internships, graduate opportunities, and entry-level roles.",
      url: `${SITE_URL}/recruiter`,
    }),
  component: RecruiterMode,
});
