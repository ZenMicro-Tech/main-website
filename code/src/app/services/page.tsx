import Link from "next/link";
import { Metadata } from "next";
import { FiCheck } from "react-icons/fi";
import { pageMetadata } from "@/lib/metadata";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import Contact from "@/components/Contact";
import { SITE_URL, company, offerings, tools } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Services: Platform Assessment, CI/CD Acceleration & Kubernetes Platform",
  description:
    "ZenMicro offers platform assessments, CI/CD acceleration, and Kubernetes platform engineering to reduce developer cognitive load. We work with GitHub Actions, Argo CD, Flux, EKS, GKE, AKS, Terraform, Helm, and Kustomize.",
  path: "/services/",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": offerings.map((offering) => ({
    "@type": "Service",
    "@id": `${SITE_URL}/services/#${offering.id}`,
    name: offering.name,
    serviceType: "Platform engineering consulting",
    description: offering.description,
    provider: { "@id": `${SITE_URL}/#organization` },
    url: `${SITE_URL}/services/#${offering.id}`,
  })),
};

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-base">{title}</h3>
      <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <FiCheck className="mt-1 size-4 shrink-0 text-brand-light" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div>
      <JsonLd data={servicesJsonLd} />

      <section className="border-b border-line bg-gradient-to-b from-navy to-[#14265C]">
        <div className="container py-16 md:py-24">
          <p className="mb-4 font-medium text-brand-light">Services</p>
          <h1 className="page-title max-w-4xl">
            Simpler delivery platforms, less cognitive load
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
            {company.description}
          </p>
          <nav className="mt-8 flex flex-wrap gap-3" aria-label="Services">
            {offerings.map((offering) => (
              <a
                key={offering.id}
                href={`#${offering.id}`}
                className="btn btn-secondary"
              >
                {offering.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="container">
        {offerings.map((offering) => (
          <section
            key={offering.id}
            id={offering.id}
            className="scroll-mt-[71px] border-t border-line py-16 first:border-t-0 md:py-24"
          >
            <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
              <h2 className="section-title">{offering.name}</h2>
              <div>
                <p className="text-lg leading-relaxed">{offering.description}</p>
                <p className="mt-5 leading-relaxed text-muted">
                  <span className="font-medium text-white">Who it&apos;s for: </span>
                  {offering.forWho}
                </p>
              </div>
            </div>
            <Reveal className="card mt-10 grid gap-10 p-6 md:grid-cols-3 md:gap-8 md:p-8">
              <List title="What we do" items={offering.activities} />
              <List title="What you get" items={offering.deliverables} />
              <List title="Outcomes" items={offering.outcomes} />
            </Reveal>
          </section>
        ))}
      </div>

      <section className="border-t border-line">
        <div className="container flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-2xl md:text-3xl">Tools we work with</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">
              {tools.join(" · ")}
            </p>
          </div>
          <Link href="/contact-us" className="btn btn-primary">
            Book a Consultation
          </Link>
        </div>
      </section>

      <Contact />
    </div>
  );
}
