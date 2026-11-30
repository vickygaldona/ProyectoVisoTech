"use client";

import * as React from "react";
import { motion, type Variants } from "framer-motion";

const groupContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const groupItem: Variants = {
  hidden: { opacity: 1, filter: "blur(8px)", y: 12 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { type: "spring" as const, bounce: 0.25, duration: 0.9 },
  },
};

export const AnimatedGroup: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={groupContainer}
    className={className}
  >
    {React.Children.map(children, (child, index) => (
      <motion.div key={index} variants={groupItem}>
        {child}
      </motion.div>
    ))}
  </motion.div>
);
