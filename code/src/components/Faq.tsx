import { faqs } from "@/lib/content";

const Faq = () => {
  return (
    <section className="container mx-auto text-white md:py-16 py-10">
      <h2 className="lg:text-[48px] md:text-[40px] sm:text-[30px] text-[24px] font-bold mb-10 leading-[1.1] text-center">
        Frequently asked questions
      </h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group bg-[#717171]/[0.08] rounded-[12px] border border-white/5 p-6"
          >
            <summary className="cursor-pointer list-none flex justify-between items-center gap-4 text-lg font-semibold">
              {faq.question}
              <span className="text-[#247CF8] text-2xl transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="text-white/70 mt-4">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
