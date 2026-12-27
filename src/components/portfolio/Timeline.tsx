"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/src/data/portfolio";

export interface TimelineItem {
  id?: string;
  heading: string;
  subheading: string;
  period: string;
  bullets: string[];
}

const icons = {
  briefcase: Briefcase,
  education: GraduationCap,
} as const;

interface TimelineProps {
  id: string;
  title: string;
  icon: keyof typeof icons;
  items: TimelineItem[];
  background?: boolean;
}

export const Timeline = ({ id, title, icon, items, background }: TimelineProps) => {
  const Icon = icons[icon];
  return (
    <section
      id={id}
      className={`py-20 px-4 sm:px-6 lg:px-8 ${background ? "bg-surface-raised" : ""}`}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl font-bold mb-12 text-center"
          >
            {title}
          </motion.h2>

          <div className="space-y-8">
            {items.map((item, index) => (
              // The link target is a static wrapper: the entrance animation shifts
              // the inner element, which would throw off the scroll position.
              <div key={index} id={item.id} className="scroll-mt-24">
                <motion.div
                  variants={fadeInUp}
                  className="relative pl-8 border-l-2 border-line-subtle"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-foreground rounded-full border-2 border-surface-raised"></div>
                  <div className="flex items-start gap-4 mb-2">
                    <Icon className="w-5 h-5 text-muted mt-1" />
                    <div>
                      <h3 className="text-xl font-bold">{item.heading}</h3>
                      <p className="text-muted">{item.subheading}</p>
                      <p className="text-sm text-muted">{item.period}</p>
                    </div>
                  </div>
                  <ul className="text-muted ml-9 mt-2 space-y-2 list-disc list-inside">
                    {item.bullets.map((bullet, bulletIndex) => (
                      <li key={bulletIndex}>{bullet}</li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
