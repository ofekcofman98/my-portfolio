"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Download } from "lucide-react";
import { fadeInUp, staggerContainer, profile } from "@/src/data/portfolio";

export const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-surface-raised via-surface-base to-surface-raised"></div>
      <motion.div
        initial="initial"
        animate="animate"
        variants={staggerContainer}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <motion.div
          variants={fadeInUp}
          className="mb-8 flex justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-foreground via-muted to-foreground rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-line-strong shadow-2xl">
              <Image
                src="/assets/Profile.jpg"
                alt="Ofek Cofman"
                width={192}
                height={192}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </motion.div>
        </motion.div>
        <motion.h1
          variants={fadeInUp}
          className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted bg-clip-text text-transparent"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className="text-xl sm:text-2xl md:text-3xl text-muted mb-8"
        >
          {profile.title}
        </motion.p>
        <motion.p
          variants={fadeInUp}
          className="text-lg text-muted mb-12 max-w-2xl mx-auto"
        >
          {profile.tagline}
        </motion.p>
        <motion.div
          variants={fadeInUp}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="/assets/Ofek-Cofman-CV.pdf"
            download
            className="px-8 py-3 bg-foreground text-background rounded-lg font-semibold hover:opacity-90 transition-all duration-300 flex items-center gap-2 group"
          >
            <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            Download CV
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-line-subtle rounded-lg font-semibold hover:border-foreground hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Get In Touch
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

