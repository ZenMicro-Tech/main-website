"use client";

import Link from "next/link";
import { FiSearch, FiZap, FiLayers, FiArrowRight } from "react-icons/fi";
import {
  SiGithubactions,
  SiArgo,
  SiFlux,
  SiKubernetes,
  SiTerraform,
  SiHelm,
} from "react-icons/si";
import Reveal from "@/components/Reveal";
import { trackServiceInquiry } from "@/lib/analytics";
import { approach, offerings, painPoints, tools } from "@/lib/content";

const offeringIcons: Record<string, React.ReactNode> = {
  "platform-assessment": <FiSearch className="size-6" aria-hidden />,
  "cicd-acceleration": <FiZap className="size-6" aria-hidden />,
  "kubernetes-platform": <FiLayers className="size-6" aria-hidden />,
};

const toolIcons = [
  { icon: SiGithubactions, label: "GitHub Actions" },
  { icon: SiArgo, label: "Argo CD" },
  { icon: SiFlux, label: "Flux" },
  { icon: SiKubernetes, label: "EKS · GKE · AKS" },
  { icon: SiTerraform, label: "Terraform" },
  { icon: SiHelm, label: "Helm & Kustomize" },
];

const Services = () => {
  return (
    <>
      {/* The problem */}
      <section className="container grid gap-12 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 className="section-title">The hidden tax on your developers</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Most teams don&apos;t have a tooling problem. They have a complexity
            problem. Every extra thing a developer has to know to ship a change
            is attention taken away from the product.
          </p>
        </div>
        <div>
          {painPoints.map((point) => (
            <Reveal
              key={point.title}
              className="border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0"
            >
              <h3 className="text-xl">{point.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {point.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Offerings */}
      <section className="border-y border-line bg-navy-deep">
        <div className="container py-20 md:py-28">
          <h2 className="section-title">How we help</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Three focused engagements that take complexity out of the path from
            commit to production.
          </p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {offerings.map((offering, index) => (
              <Reveal
                key={offering.id}
                delay={index * 0.1}
                className="card flex flex-col p-6 transition-colors hover:border-white/30 md:p-8"
              >
                <div className="text-brand-light">{offeringIcons[offering.id]}</div>
                <h3 className="mt-5 text-xl">{offering.name}</h3>
                <p className="mb-6 mt-3 leading-relaxed text-muted">
                  {offering.short}
                </p>
                <Link
                  href={`/services#${offering.id}`}
                  className="group mt-auto inline-flex items-center gap-2 self-start font-medium text-brand-light transition-colors hover:text-white"
                  onClick={() => trackServiceInquiry(offering.name)}
                >
                  Learn more
                  <span className="sr-only"> about {offering.name}</span>
                  <FiArrowRight
                    className="transition-transform motion-safe:group-hover:translate-x-1"
                    aria-hidden
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="container py-20 md:py-28">
        <h2 className="section-title">Our approach</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {approach.map((step, index) => (
            <Reveal
              as="li"
              key={step.title}
              delay={index * 0.1}
              className="border-t border-white/25 pt-5"
            >
              <span className="text-brand-light">{index + 1}</span>
              <h3 className="mt-3 text-xl">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Tooling */}
      <section className="border-t border-line">
        <div className="container grid gap-10 py-16 md:py-20 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <h2 className="text-2xl md:text-3xl">Built on open, proven tooling</h2>
            <p className="mt-4 leading-relaxed text-muted">
              No proprietary lock-in. We work in your repositories with the
              tools your team already knows, or should.
            </p>
          </div>
          <ul
            className="grid grid-cols-2 content-center gap-x-6 gap-y-8 sm:grid-cols-3"
            aria-label={tools.join(", ")}
          >
            {toolIcons.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon className="size-6 shrink-0" aria-hidden />
                <span className="text-[15px]">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
};

export default Services;
