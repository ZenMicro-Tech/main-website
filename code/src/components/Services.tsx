"use client";

import Image from "next/image";
import Link from "next/link";
import design from "@/images/new/Ellipse 5.png";
import design3 from "@/images/Ellipse 3 (1).png";
import design4 from "@/images/Ellipse 4.svg";
import { motion } from "framer-motion";
import { FiSearch, FiZap, FiLayers, FiArrowRight } from "react-icons/fi";
import {
  SiGithubactions,
  SiArgo,
  SiFlux,
  SiKubernetes,
  SiTerraform,
  SiHelm,
} from "react-icons/si";
import { trackServiceInquiry } from "@/lib/analytics";
import { approach, offerings, painPoints, tools } from "@/lib/content";

const offeringIcons: Record<string, React.ReactNode> = {
  "platform-assessment": <FiSearch className="size-7" />,
  "cicd-acceleration": <FiZap className="size-7" />,
  "kubernetes-platform": <FiLayers className="size-7" />,
};

const toolIcons = [
  { icon: SiGithubactions, label: "GitHub Actions" },
  { icon: SiArgo, label: "Argo CD" },
  { icon: SiFlux, label: "Flux" },
  { icon: SiKubernetes, label: "EKS · GKE · AKS" },
  { icon: SiTerraform, label: "Terraform" },
  { icon: SiHelm, label: "Helm & Kustomize" },
];

const Services = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="relative">
      <div className="overflow-hidden relative md:py-10 pt-5 pb-8 container mx-auto text-white space-y-24">
        {/* The problem */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="lg:text-[48px] md:text-[40px] sm:text-[30px] text-[24px] font-bold mb-4 leading-[1.1] text-center"
            variants={childVariants}
          >
            The hidden tax on your developers
          </motion.h2>
          <motion.p
            className="text-white/70 text-center max-w-3xl mx-auto mb-12"
            variants={childVariants}
          >
            Most teams don&apos;t have a tooling problem. They have a complexity
            problem. Every extra thing a developer has to know to ship a change
            is attention taken away from the product.
          </motion.p>
          <div className="grid md:grid-cols-2 gap-6">
            {painPoints.map((point) => (
              <motion.div
                key={point.title}
                className="bg-[#717171]/[0.08] rounded-[12px] p-6 border border-white/5"
                variants={childVariants}
              >
                <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                <p className="text-white/70">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Offerings */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="lg:text-[48px] md:text-[40px] sm:text-[30px] text-[24px] font-bold mb-4 leading-[1.1] text-center"
            variants={childVariants}
          >
            How we help
          </motion.h2>
          <motion.p
            className="text-white/70 text-center max-w-3xl mx-auto mb-12"
            variants={childVariants}
          >
            Three focused engagements that take complexity out of the path from
            commit to production.
          </motion.p>
          <div className="grid lg:grid-cols-3 gap-6">
            {offerings.map((offering) => (
              <motion.div
                key={offering.id}
                className="bg-[#717171]/[0.08] rounded-[12px] p-8 border border-white/5 flex flex-col"
                variants={childVariants}
              >
                <div className="size-14 rounded-full border flex items-center justify-center mb-6 text-[#247CF8]">
                  {offeringIcons[offering.id]}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{offering.name}</h3>
                <p className="text-white/70 mb-6 flex-1">{offering.short}</p>
                <Link
                  href={`/services#${offering.id}`}
                  className="flex items-center gap-2 text-[#247CF8] hover:underline"
                  onClick={() => trackServiceInquiry(offering.name)}
                >
                  Learn more <FiArrowRight />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Approach */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            className="lg:text-[48px] md:text-[40px] sm:text-[30px] text-[24px] font-bold mb-12 leading-[1.1] text-center"
            variants={childVariants}
          >
            Our approach
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {approach.map((step, index) => (
              <motion.div
                key={step.title}
                className="rounded-[12px] p-6 border border-white/10"
                variants={childVariants}
              >
                <p className="text-[#247CF8] font-mono text-sm mb-2">
                  0{index + 1}
                </p>
                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-white/70">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Tooling */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="text-center"
        >
          <motion.h2
            className="md:text-[32px] text-[22px] font-semibold mb-3"
            variants={childVariants}
          >
            Built on open, proven tooling
          </motion.h2>
          <motion.p
            className="text-white/70 max-w-2xl mx-auto mb-10"
            variants={childVariants}
          >
            No proprietary lock-in. We work in your repositories with the
            tools your team already knows, or should.
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-8"
            variants={childVariants}
            aria-label={tools.join(", ")}
          >
            {toolIcons.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-3 w-[120px]"
              >
                <div className="p-5 rounded-full border bg-[#717171]/[0.08]">
                  <Icon className="size-8" aria-hidden />
                </div>
                <span className="text-sm text-white/80">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.section>
      </div>

      <motion.div
        className="absolute top-0 md:left-40 left-0 -z-10"
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <Image
          height={470}
          width={470}
          alt=""
          src={design3}
          className="sm:w-[435px] xs:w-[400px] w-[310px] md:h-[469px] h-auto z-0 md:rotate-[15deg] blur-3xl sm:scale-150 scale-y-150"
        />
      </motion.div>
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 md:right-32 right-0 scale-y-150 -z-10"
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <Image
          height={470}
          width={470}
          alt=""
          src={design4}
          className="sm:w-[435px] xs:w-[400px] w-[310px] md:h-[469px] h-auto z-0 md:rotate-[15deg] blur-3xl"
        />
      </motion.div>
      <motion.div
        className="absolute sm:-bottom-80 -bottom-20 md:left-[10%] left-0 -z-10"
        variants={childVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <Image
          height={470}
          width={470}
          alt=""
          src={design}
          className="sm:w-[435px] xs:w-[400px] w-[310px] md:h-[469px] h-auto z-0 md:rotate-[44deg] blur-3xl scale-y-150"
        />
      </motion.div>
    </div>
  );
};

export default Services;
