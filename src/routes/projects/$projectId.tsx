import { createFileRoute } from "@tanstack/react-router";
import ProjectDetails from "@/pages/ProjectDetails";
import { CASE_STUDIES } from "@/data/caseStudies";
import { buildSeoHead, SITE_URL } from "@/seo";

function toMetaDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s]+$/, "")}.`;
}

export const Route = createFileRoute("/projects/$projectId")({
  head: ({ params }) => {
    const project = CASE_STUDIES[params.projectId];
    if (!project) {
      return buildSeoHead({
        title: "404 Not Found | Sahaya Savari F Portfolio",
        description: "The page you are looking for does not exist.",
        url: `${SITE_URL}/404`,
        robots: "noindex, nofollow",
      });
    }
    return buildSeoHead({
      title: project.seoTitle || `${project.title} - ${project.tagline} | Sahaya Savari`,
      description: toMetaDescription(project.overview),
      url: `${SITE_URL}/projects/${project.id}`,
    });
  },
  component: ProjectDetails,
});
