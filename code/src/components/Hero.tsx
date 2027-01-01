"use client";
import Link from "next/link";
import { trackButtonClick } from '@/lib/analytics';

const Hero = () => {
  return (
    <section className="border-b border-line bg-gradient-to-b from-navy to-[#14265C]">
      <div className="container py-16 md:py-28">
        <h1 className="page-title">Our Business</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
          ZenMicro is a small team of platform engineers on a mission to make
          software delivery feel simple again. We help organizations improve
          the efficiency of their CI/CD pipelines and Kubernetes platforms,
          and we measure success by one thing: how much less your developers
          have to think about infrastructure to ship great software.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={"/contact-us"}
            className="btn btn-primary"
            onClick={() => trackButtonClick('Book a Consultation', 'hero_section')}
          >
            Book a Consultation
          </Link>
          <Link
            href={"/services"}
            className="btn btn-secondary"
            onClick={() => trackButtonClick('Our Services', 'hero_section')}
          >
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
