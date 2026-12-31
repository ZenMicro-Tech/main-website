// Single source of truth for site copy. Used by the pages, the JSON-LD
// structured data, and the generated /llms.txt and /llms-full.txt files.

export const SITE_URL = "https://zenmicro.tech";

export const company = {
  name: "ZenMicro",
  tagline: "Platform engineering consultancy for CI/CD and Kubernetes",
  summary:
    "ZenMicro is a platform engineering consultancy that makes CI/CD pipelines and Kubernetes platforms faster, more reliable, and simpler to use, so developers spend less mental energy on infrastructure and more on shipping product.",
  description:
    "We help engineering organizations reduce developer cognitive load. Most teams don't have a tooling problem; they have a complexity problem. Pipelines grow slow and fragile, Kubernetes configuration sprawls across repositories, and every developer is expected to understand YAML, Helm, Terraform, and cloud IAM just to ship a change. We assess where that complexity comes from, then design and build paved paths that hide it behind simple, well-documented defaults.",
};

export const tools = [
  "GitHub Actions",
  "Argo CD",
  "Flux",
  "Amazon EKS",
  "Google GKE",
  "Azure AKS",
  "Terraform",
  "Helm",
  "Kustomize",
];

export const painPoints = [
  {
    title: "Too much to know just to ship",
    description:
      "Developers are expected to understand pipelines, Dockerfiles, Helm charts, Terraform modules, and cloud permissions before their first deploy. Every one of those is context they hold in their head instead of the problem they were hired to solve.",
  },
  {
    title: "Slow, flaky pipelines",
    description:
      "Long feedback loops break concentration. When builds are slow or fail for reasons unrelated to the change, developers context-switch, re-run, and lose trust in the system.",
  },
  {
    title: "Kubernetes sprawl",
    description:
      "Copy-pasted manifests, drifting environments, and one-off cluster configurations mean every service is a little different, and every incident starts with archaeology.",
  },
  {
    title: "Platform teams stuck on tickets",
    description:
      "Without self-service, the platform team becomes a queue. Developers wait, platform engineers firefight, and nobody has time to improve the foundation.",
  },
];

export type Offering = {
  id: string;
  name: string;
  short: string;
  description: string;
  forWho: string;
  activities: string[];
  deliverables: string[];
  outcomes: string[];
};

export const offerings: Offering[] = [
  {
    id: "platform-assessment",
    name: "Platform Assessment",
    short:
      "A focused, fixed-scope review of your CI/CD and Kubernetes setup that maps where developer time and attention are being lost, and produces a prioritized roadmap to fix it.",
    description:
      "We start by understanding how work actually flows from a developer's laptop to production. We interview engineers, review pipelines, repositories, cluster configuration, and infrastructure-as-code, and measure where time and attention are being spent. The result is a clear, prioritized picture of what to change first and why.",
    forWho:
      "Teams that know their delivery platform is slowing them down but aren't sure where to start, or leaders who want an independent view before investing in a platform initiative.",
    activities: [
      "Developer interviews and journey mapping from commit to production",
      "Review of CI/CD pipelines, build times, failure rates, and flaky tests",
      "Review of Kubernetes clusters, manifests, Helm charts, and GitOps setup",
      "Review of Terraform structure, environments, and promotion flow",
      "Baseline delivery metrics such as lead time, deploy frequency, and change failure rate",
    ],
    deliverables: [
      "Written assessment of current state and key sources of cognitive load",
      "Prioritized roadmap of quick wins and longer-term improvements",
      "Target-state reference architecture for your delivery platform",
      "Read-out session with engineering leadership and the platform team",
    ],
    outcomes: [
      "Shared understanding of where developer time is being lost",
      "A concrete plan your team can execute, with or without us",
      "Baseline metrics to measure improvement against",
    ],
  },
  {
    id: "cicd-acceleration",
    name: "CI/CD Acceleration",
    short:
      "Faster, more reliable pipelines built from reusable templates, so developers get quick feedback and never have to think about how their code gets built and released.",
    description:
      "We make your pipelines fast, predictable, and boring in the best way. That means reducing build and test times, eliminating flaky failures, and replacing copy-pasted pipeline definitions with shared, versioned templates that teams adopt by default instead of maintaining themselves.",
    forWho:
      "Teams on GitHub Actions (or migrating to it) whose builds are slow, unreliable, or duplicated across dozens of repositories.",
    activities: [
      "Build and test performance tuning: caching, parallelism, and test splitting",
      "Identifying and fixing flaky tests and non-deterministic builds",
      "Reusable GitHub Actions workflows and composite actions for common service types",
      "Secure supply chain defaults: image scanning, signing, and least-privilege credentials (OIDC)",
      "Automated, progressive release and promotion between environments",
    ],
    deliverables: [
      "Shared, versioned pipeline templates adopted by your services",
      "Optimized runner and caching strategy",
      "Documentation and migration guides for development teams",
      "Pipeline health metrics and dashboards",
    ],
    outcomes: [
      "Shorter feedback loops and fewer interrupted developers",
      "Pipelines teams trust, with failures that mean something",
      "One place to improve CI/CD for every service at once",
    ],
  },
  {
    id: "kubernetes-platform",
    name: "Kubernetes Platform",
    short:
      "A standardized, GitOps-driven Kubernetes platform with golden paths, so developers deploy services without needing to become Kubernetes experts.",
    description:
      "We design and build a Kubernetes platform that is consistent across environments and simple to consume. Clusters are defined in Terraform, applications are delivered through GitOps with Argo CD or Flux, and developers get opinionated, well-documented templates instead of a blank page of YAML.",
    forWho:
      "Teams running workloads on EKS, GKE, or AKS that are struggling with configuration sprawl, environment drift, or a steep learning curve for developers.",
    activities: [
      "Cluster standardization and infrastructure-as-code with Terraform",
      "GitOps delivery with Argo CD or Flux, including environment promotion",
      "Golden-path service templates using Helm or Kustomize",
      "Sensible defaults for resources, autoscaling, networking, and security policies",
      "Right-sizing workloads and clusters to reduce waste",
    ],
    deliverables: [
      "Reproducible, version-controlled cluster and platform configuration",
      "GitOps repository structure and promotion workflow",
      "Service templates and onboarding documentation for developers",
      "Runbooks and handover to your platform team",
    ],
    outcomes: [
      "Developers ship services without hand-writing Kubernetes manifests",
      "Consistent environments that are easy to reason about and debug",
      "A platform your team can own and evolve confidently",
    ],
  },
];

export const approach = [
  {
    title: "Understand",
    description:
      "We start with your developers, not your tools. We map how work actually moves to production and where it gets stuck.",
  },
  {
    title: "Simplify",
    description:
      "We remove unnecessary choices and steps, and agree on sensible defaults. The goal is less to know, not more features.",
  },
  {
    title: "Build",
    description:
      "We implement alongside your team in your repositories, using open, widely adopted tooling rather than proprietary lock-in.",
  },
  {
    title: "Hand over",
    description:
      "Everything is documented and owned by your team. We measure the results and make sure you can run and evolve it without us.",
  },
];

export const principles = [
  {
    title: "Cognitive load is the metric",
    description:
      "Every platform decision is judged by one question: does this make it easier or harder for a developer to ship a change safely?",
  },
  {
    title: "Paved paths, not gates",
    description:
      "We make the right way the easiest way. Good defaults and self-service beat review queues and tribal knowledge.",
  },
  {
    title: "Leave you independent",
    description:
      "We build with open standards, in your repositories, and document everything. Success means you don't need us to keep it running.",
  },
];

export const faqs = [
  {
    question: "What does ZenMicro do?",
    answer:
      "ZenMicro is a platform engineering consultancy. We improve the efficiency of CI/CD pipelines and Kubernetes platforms with a focus on lowering cognitive load for developers, so they can ship faster without needing to be infrastructure experts.",
  },
  {
    question: "What is developer cognitive load and why does it matter?",
    answer:
      "Cognitive load is the amount of information a developer must hold in their head to get work done. When shipping a change requires deep knowledge of pipelines, Kubernetes, Helm, Terraform, and cloud permissions, that knowledge competes with the actual product work. Reducing it leads to faster delivery, fewer mistakes, and happier engineers.",
  },
  {
    question: "Which tools and platforms do you work with?",
    answer:
      "We primarily work with GitHub Actions for CI/CD, Argo CD and Flux for GitOps, Amazon EKS, Google GKE, and Azure AKS for Kubernetes, Terraform for infrastructure-as-code, and Helm and Kustomize for application packaging.",
  },
  {
    question: "How does an engagement usually start?",
    answer:
      "Most engagements start with a Platform Assessment: a focused, fixed-scope review that produces a prioritized roadmap. From there we can help implement the roadmap through CI/CD Acceleration or Kubernetes Platform work, or your team can execute it independently.",
  },
  {
    question: "Do you replace our platform team?",
    answer:
      "No. We work alongside your engineers, build in your repositories, and hand everything over with documentation. The goal is to leave your team with a simpler platform they fully own.",
  },
];

export const contactCta = {
  title: "Let's make shipping simple again",
  description:
    "Tell us a little about your team and your delivery platform. We'll get back to you to set up a short conversation about where developer time is going and what could change.",
};
