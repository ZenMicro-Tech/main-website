// Builds /llms.txt and /llms-full.txt following the llmstxt.org proposal:
// an H1 title, a blockquote summary, then H2 sections of annotated links.

import { getAllPosts, getPostBySlug } from "@/lib/blog";
import {
  SITE_URL,
  approach,
  company,
  faqs,
  offerings,
  painPoints,
  principles,
  tools,
} from "@/lib/content";

const url = (path: string) => `${SITE_URL}${path}`;

export function buildLlmsTxt(): string {
  const posts = getAllPosts();

  const lines = [
    `# ${company.name}`,
    "",
    `> ${company.summary}`,
    "",
    company.description,
    "",
    `Core focus: reducing developer cognitive load by improving the efficiency of CI/CD pipelines and Kubernetes platforms. Tools we work with: ${tools.join(", ")}.`,
    "",
    "## Services",
    "",
    ...offerings.map(
      (o) => `- [${o.name}](${url(`/services/#${o.id}`)}): ${o.short}`,
    ),
    "",
    "## Company",
    "",
    `- [Home](${url("/")}): Overview of ZenMicro, the problems we solve, our approach, and FAQs`,
    `- [Services](${url("/services/")}): Detailed scope, deliverables, and outcomes for each engagement`,
    `- [About Us](${url("/about-us/")}): Who we are, our values, and how we think about platforms`,
    `- [Contact Us](${url("/contact-us/")}): Start a conversation about your CI/CD or Kubernetes platform`,
    `- [Full content for LLMs](${url("/llms-full.txt")}): All site content in a single plain-text file`,
  ];

  if (posts.length > 0) {
    lines.push(
      "",
      "## Blog",
      "",
      ...posts.map(
        (p) =>
          `- [${p.title}](${url(`/blog/${p.slug}/`)})${p.excerpt ? `: ${p.excerpt}` : ""}`,
      ),
    );
  }

  return lines.join("\n") + "\n";
}

export function buildLlmsFullTxt(): string {
  const sections: string[] = [
    `# ${company.name}`,
    "",
    `> ${company.summary}`,
    "",
    company.description,
    "",
    `Website: ${SITE_URL}`,
    `Contact: ${url("/contact-us/")}`,
    "",
    "## The problem we solve",
    "",
    ...painPoints.flatMap((p) => [`### ${p.title}`, "", p.description, ""]),
    "## Services",
    "",
  ];

  for (const o of offerings) {
    sections.push(
      `### ${o.name}`,
      "",
      `URL: ${url(`/services/#${o.id}`)}`,
      "",
      o.description,
      "",
      `Who it's for: ${o.forWho}`,
      "",
      "What we do:",
      ...o.activities.map((a) => `- ${a}`),
      "",
      "What you get:",
      ...o.deliverables.map((d) => `- ${d}`),
      "",
      "Outcomes:",
      ...o.outcomes.map((x) => `- ${x}`),
      "",
    );
  }

  sections.push(
    "## Our approach",
    "",
    ...approach.map((s, i) => `${i + 1}. ${s.title}: ${s.description}`),
    "",
    "## Principles",
    "",
    ...principles.map((p) => `- ${p.title}: ${p.description}`),
    "",
    "## Tools and platforms",
    "",
    ...tools.map((t) => `- ${t}`),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.question}`, "", f.answer, ""]),
  );

  const posts = getAllPosts();
  if (posts.length > 0) {
    sections.push("## Blog posts", "");
    for (const meta of posts) {
      const post = getPostBySlug(meta.slug);
      if (!post) continue;
      sections.push(
        `### ${post.title}`,
        "",
        `URL: ${url(`/blog/${post.slug}/`)}`,
        `Published: ${post.date}`,
        "",
        post.content.trim(),
        "",
      );
    }
  }

  return sections.join("\n") + "\n";
}
