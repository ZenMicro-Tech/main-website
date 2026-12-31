"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { trackButtonClick } from "@/lib/analytics";

const terminalLines = [
  { text: "$ git push origin main", className: "text-white" },
  { text: "✓ tests passed", className: "text-[#30cba1]" },
  { text: "✓ image built, scanned & signed", className: "text-[#30cba1]" },
  { text: "✓ synced to staging via GitOps", className: "text-[#30cba1]" },
  { text: "→ promote to production when ready", className: "text-[#247CF8]" },
];

const HeroHome = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.4,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const lineVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="">
      <div className="md:py-20 pt-10 pb-20 text-white overflow-hidden relative container mx-auto">
        <div className="flex flex-col md:grid md:grid-cols-2 grid-cols-1 gap-10 items-center justify-center md:flex-row">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p
              className="uppercase tracking-widest text-sm text-[#247CF8] mt-10 mb-4"
              variants={childVariants}
            >
              Platform engineering consultancy
            </motion.p>
            <motion.h1
              className="lg:text-[64px] md:text-[40px] sm:text-[30px] text-[28px] mb-6 homehero-title leading-[1.1]"
              variants={childVariants}
            >
              Less to think about. More time to ship.
            </motion.h1>
            <motion.p variants={childVariants} className="text-white/80 text-lg">
              ZenMicro makes CI/CD pipelines and Kubernetes platforms faster,
              more reliable, and simpler to use. We lower the cognitive load on
              your developers, so they can focus on the product instead of the
              plumbing.
            </motion.p>
            <motion.div
              className="flex flex-wrap items-center gap-[16px] mt-10"
              variants={childVariants}
            >
              <Link
                href="/contact-us"
                className="flex sm:px-6 px-4 sm:py-3 py-2 rounded-[12px] bg-[#247CF8] hover:bg-[#1e6ad6] transition-colors font-normal text-white items-center w-max"
                onClick={() => trackButtonClick("Book a Consultation", "home_hero")}
              >
                Book a Consultation
              </Link>
              <Link
                href="/services"
                className="flex sm:px-6 px-4 sm:py-3 py-2 rounded-[12px] bg-transparent font-normal text-white items-center border w-max hover:bg-white/5 transition-colors"
                onClick={() => trackButtonClick("Our Services", "home_hero")}
              >
                Our Services
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="w-full"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="rounded-2xl border border-white/10 bg-black/40 shadow-2xl backdrop-blur overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                <span className="size-3 rounded-full bg-[#fe6688]" />
                <span className="size-3 rounded-full bg-[#f5c451]" />
                <span className="size-3 rounded-full bg-[#30cba1]" />
                <span className="ml-3 text-xs text-white/50 font-mono">
                  what your developers need to know
                </span>
              </div>
              <motion.div
                className="p-6 font-mono text-sm sm:text-base space-y-3"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.5, delayChildren: 0.9 },
                  },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {terminalLines.map((line) => (
                  <motion.p
                    key={line.text}
                    className={line.className}
                    variants={lineVariants}
                  >
                    {line.text}
                  </motion.p>
                ))}
              </motion.div>
            </div>
            <p className="text-white/50 text-sm mt-4 text-center">
              The pipeline, the cluster, and the YAML are still there. Your
              developers just don&apos;t have to carry them around.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroHome;
