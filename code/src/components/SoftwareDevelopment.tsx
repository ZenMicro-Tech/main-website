import Reveal from "@/components/Reveal";
import { principles } from "@/lib/content";

const SoftwareDevelopment = () => {
  return (
    <section className="border-t border-line">
      <div className="container py-20 md:py-28">
        <h2 className="section-title">How we think about platforms</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {principles.map(({ title, description }, index) => (
            <Reveal key={title} delay={index * 0.1} className="card p-6 md:p-8">
              <h3 className="text-xl leading-snug">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftwareDevelopment;
