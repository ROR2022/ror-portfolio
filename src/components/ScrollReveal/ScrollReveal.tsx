"use client";
import React, { FC, ReactNode } from "react";
import { motion } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Wraps children with a fade-in + slide-up animation that triggers once
 * when the element enters the viewport. Used across Hero, Experience,
 * Projects, Certifications and Solution sections.
 */
const ScrollReveal: FC<ScrollRevealProps> = ({ children, delay = 0, className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
