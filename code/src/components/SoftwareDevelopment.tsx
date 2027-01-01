import { principles } from "@/lib/content";

const SoftwareDevelopment = () => {
  return (
    <section className="border-t border-line">
      <div className="container py-20 md:py-28">
        <h2 className="section-title">How we think about platforms</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {principles.map(({ title, description }) => (
            <div key={title} className="card p-6 md:p-8">
              <h3 className="text-xl leading-snug">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftwareDevelopment;
