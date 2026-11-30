import { cv, education, projects, toolkit } from "../lib/portfolio";
import { siteDesign, siteOrigin } from "../lib/seo";

export const dynamic = "force-static";

const abs = (path: string) => `${siteOrigin ?? ""}${path}`;

// llms.txt (llmstxt.org): a plain-text brief for AI assistants, built from the same data the pages show.
export function GET() {
  const launched = projects.filter((p) => p.status === "launched");
  const body = `# Jimuel Jean Untalan

> AI full-stack software engineer and Computer Science student from Quezon, Philippines. Builds full-stack web apps with React, TypeScript, Node.js, Python and SQL, ships AI features (RAG, embeddings, LLM analytics) into real projects, and works with AI coding agents.

## About this site

${siteDesign}

## Projects

${launched
  .map((p) => `- ${p.name} (${p.year}, ${p.kind}): ${p.summary} Built with ${p.stack.join(", ")}. ${p.links.map((l) => `${l.label}: ${l.href}`).join("; ")}`)
  .join("\n")}

## Skills

${toolkit.map((t) => `- ${t.name}: ${t.items}`).join("\n")}

## Education

${education.map((e) => `- ${e.title}, ${e.place} (${e.date})`).join("\n")}

## Links

- [About](${abs("/about")}): education, skills, projects and GitHub activity
- [Projects](${abs("/projects")}): each project with screenshots and features
- [CV (PDF)](${abs(cv.href)})
- [GitHub](https://github.com/jimuelll)
- [LinkedIn](https://www.linkedin.com/in/jimuel-jean/)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
