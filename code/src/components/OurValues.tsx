import Reveal from "@/components/Reveal";

const values = [
  {
    name: "Passion",
    description:
      "We are passionate about what we do and a driving factor in why we will always strive to keep learning more and work toward mastery. We will evolve with the changing times so that we continue to serve you and your business.",
  },
  {
    name: "Honesty",
    description:
      "The truth is always the best policy regardless of the results. Presenting anything less than the truth is far worse than the consequences of telling the truth.",
  },
  {
    name: "Integrity",
    description:
      "We are committed to doing the right thing in all business endeavors. If the choice is between accelerating success and doing the right thing, we will choose to do the right thing every time.",
  },
  {
    name: "Trust",
    description:
      "We will prove to you that we are trustworthy. We understand this is earned over a long period of time and can be destroyed in an instant. Therefore, we will work hard to earn it and maintain it.",
  },
];

const OurValues = () => {
  return (
    <section className="container grid gap-10 py-20 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <h2 className="section-title">Our values</h2>
      <div>
        {values.map(({ name, description }) => (
          <Reveal
            key={name}
            className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[1fr_3fr] sm:gap-8"
          >
            <h3 className="text-xl">{name}</h3>
            <p className="leading-relaxed text-muted">{description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default OurValues;
