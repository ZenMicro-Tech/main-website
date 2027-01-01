"use client";
import Link from "next/link";
import { trackButtonClick } from "@/lib/analytics";

const terminalLines = [
  { text: "$ git push origin main", className: "text-white" },
  { text: "✓ tests passed", className: "text-[#30cba1]" },
  { text: "✓ image built, scanned & signed", className: "text-[#30cba1]" },
  { text: "✓ synced to staging via GitOps", className: "text-[#30cba1]" },
  { text: "→ promote to production when ready", className: "text-brand-light" },
];

const HeroHome = () => {
  return (
    <section className="border-b border-line bg-gradient-to-b from-navy to-[#14265C]">
      <div className="container grid items-center gap-14 py-16 md:py-28 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <p className="mb-4 font-medium text-brand-light">
            Platform engineering consultancy
          </p>
          <h1 className="page-title">Less to think about. More time to ship.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            ZenMicro makes CI/CD pipelines and Kubernetes platforms faster,
            more reliable, and simpler to use. We lower the cognitive load on
            your developers, so they can focus on the product instead of the
            plumbing.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/contact-us"
              className="btn btn-primary"
              onClick={() => trackButtonClick("Book a Consultation", "home_hero")}
            >
              Book a Consultation
            </Link>
            <Link
              href="/services"
              className="btn btn-secondary"
              onClick={() => trackButtonClick("Our Services", "home_hero")}
            >
              Our Services
            </Link>
          </div>
        </div>

        <div className="min-w-0">
          <div className="overflow-hidden rounded-lg border border-white/20 bg-navy-deep">
            <p className="border-b border-line px-5 py-3 font-mono text-xs text-muted">
              what your developers need to know
            </p>
            <div className="space-y-3 p-5 font-mono text-[13px] sm:p-6 sm:text-[15px]">
              {terminalLines.map((line, index) => (
                <p
                  key={line.text}
                  className={`motion-safe:animate-line-in ${line.className}`}
                  style={{ animationDelay: `${0.4 + index * 0.45}s` }}
                >
                  {line.text}
                </p>
              ))}
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            The pipeline, the cluster, and the YAML are still there. Your
            developers just don&apos;t have to carry them around.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroHome;
