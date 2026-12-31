import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import design1 from "@/images/Ellipse 2.svg";
import design2 from "@/images/new/Ellipse 6.png";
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
      <h3 className="text-lg font-semibold mb-3 text-[#247CF8]">{title}</h3>
      <ul className="space-y-2 text-white/80">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="text-[#30cba1]">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <div className="relative overflow-hidden">
      <JsonLd data={servicesJsonLd} />

      <section className="container mx-auto text-white md:pt-20 pt-10 pb-10 text-center">
        <p className="uppercase tracking-widest text-sm text-[#247CF8] mb-4">
          Services
        </p>
        <h1 className="lg:text-[56px] md:text-[40px] text-[28px] font-bold leading-[1.1] mb-6 max-w-4xl mx-auto">
          Simpler delivery platforms, less cognitive load
        </h1>
        <p className="text-white/70 text-lg max-w-3xl mx-auto">
          {company.description}
        </p>
        <nav className="flex flex-wrap justify-center gap-3 mt-10">
          {offerings.map((offering) => (
            <a
              key={offering.id}
              href={`#${offering.id}`}
              className="px-5 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
            >
              {offering.name}
            </a>
          ))}
        </nav>
      </section>

      <div className="container mx-auto text-white space-y-12 md:py-10 py-5">
        {offerings.map((offering, index) => (
          <section
            key={offering.id}
            id={offering.id}
            className="scroll-mt-32 bg-[#717171]/[0.08] rounded-[12px] border border-white/5 md:p-12 p-6"
          >
            <p className="text-[#247CF8] font-mono text-sm mb-2">
              0{index + 1}
            </p>
            <h2 className="lg:text-[40px] md:text-[32px] text-[24px] font-bold mb-4 leading-[1.1]">
              {offering.name}
            </h2>
            <p className="text-white/80 text-lg mb-6 max-w-4xl">
              {offering.description}
            </p>
            <p className="text-white/60 mb-10 max-w-4xl">
              <span className="font-semibold text-white">Who it&apos;s for: </span>
              {offering.forWho}
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <List title="What we do" items={offering.activities} />
              <List title="What you get" items={offering.deliverables} />
              <List title="Outcomes" items={offering.outcomes} />
            </div>
          </section>
        ))}
      </div>

      <section className="container mx-auto text-white text-center py-10">
        <h2 className="md:text-[32px] text-[22px] font-semibold mb-4">
          Tools we work with
        </h2>
        <p className="text-white/70 max-w-3xl mx-auto mb-8">
          {tools.join(" · ")}
        </p>
        <Link
          href="/contact-us"
          className="inline-flex px-6 py-3 rounded-[12px] bg-[#247CF8] hover:bg-[#1e6ad6] transition-colors text-white"
        >
          Book a Consultation
        </Link>
      </section>

      <Contact />

      <div className="absolute top-1 left-1/2 -translate-x-1/2 -z-10">
        <Image
          height={470}
          width={470}
          alt=""
          src={design1}
          className="md:w-[6310px] sm:w-[437px] xs:w-[350px] w-[310px] md:h-[681px] h-auto z-0 rotate-[43deg] blur-3xl md:scale-x-110 scale-x-100 scale-y-150"
        />
      </div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 -z-10">
        <Image
          height={470}
          width={470}
          alt=""
          src={design2}
          className="sm:w-[435px] xs:w-[400px] w-[310px] md:h-[456px] h-auto z-0 md:rotate-[44deg] blur-3xl scale-150"
        />
      </div>
    </div>
  );
}
