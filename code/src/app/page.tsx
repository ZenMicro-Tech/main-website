import Contact from "../components/Contact";
import HeroHome from "../components/HeroHome";
import Services from "../components/Services";
import Faq from "../components/Faq";
import JsonLd from "../components/JsonLd";
import { Metadata } from "next";
import { company, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: "ZenMicro | CI/CD & Kubernetes Platform Engineering Consultancy",
  },
  description: company.summary,
  alternates: { canonical: "/" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Home() {
  return (
    <div className="relative">
      <JsonLd data={faqJsonLd} />
      <HeroHome />
      <Services />
      <Faq />
      <Contact />
    </div>
  );
}
