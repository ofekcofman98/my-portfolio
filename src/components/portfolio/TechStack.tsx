"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { techStackByCategory, fadeInUp, staggerContainer } from "@/src/data/portfolio";
import { getTechUsage } from "@/src/data/techEvidence";
import { Search } from "./Search";
import { TechDialog } from "./TechDialog";
import { TechLogo } from "./TechLogo";

export const TechStack = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface-raised">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold mb-3 text-center"
          >
            Tech Stack
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted text-center mb-6">
            Pick a technology to see where I used it, or search my work.
          </motion.p>
          <motion.div variants={fadeInUp} className="relative z-20 mb-12 flex justify-center">
            <Search />
          </motion.div>
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {Object.entries(techStackByCategory).map(([category, techs]) => (
              <motion.div
                key={category}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-surface-card p-6 rounded-lg border border-line-subtle hover:border-line-strong transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-4 text-muted border-b border-line-subtle pb-3">
                  {category}
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {techs.map((tech) => {
                    const content = (
                      <>
                        <span className="mb-2 flex items-center justify-center h-8">
                          <TechLogo name={tech.icon} />
                        </span>
                        <span className="text-xs font-medium text-center text-muted group-hover:text-foreground transition-colors">
                          {tech.name}
                        </span>
                      </>
                    );
                    const tile =
                      "flex flex-col items-center justify-center p-3 rounded-lg bg-surface-raised border border-transparent";

                    return getTechUsage(tech.name).length > 0 ? (
                      <button
                        key={tech.name}
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => setSelected(tech.name)}
                        className={`${tile} group hover:border-line-strong transition-colors`}
                      >
                        {content}
                      </button>
                    ) : (
                      <div key={tech.name} className={tile}>
                        {content}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      <TechDialog name={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

