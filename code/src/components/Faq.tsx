import { faqs } from "@/lib/content";

const Faq = () => {
  return (
    <section className="border-t border-line">
      <div className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <h2 className="section-title">Frequently asked questions</h2>
        <div className="border-b border-line">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium transition-colors hover:text-brand-light [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  className="text-2xl font-normal text-brand-light transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
