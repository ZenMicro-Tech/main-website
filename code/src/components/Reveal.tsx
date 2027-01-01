"use client";

import { MotionConfig, motion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li";
};

const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
  const Component = motion[as];

  return (
    <MotionConfig reducedMotion="user">
      <Component
        className={className}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.5, delay, ease: "easeOut" }}
      >
        {children}
      </Component>
    </MotionConfig>
  );
};

export default Reveal;
