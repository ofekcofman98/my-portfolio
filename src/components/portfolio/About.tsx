"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, profile } from "@/src/data/portfolio";

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold mb-8 text-center"
          >
            About Me
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="text-lg text-muted leading-relaxed space-y-4"
          >
            {profile.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

