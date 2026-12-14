"use client";
import React, { FC } from "react";
import ScrollReveal from "@/components/ScrollReveal/ScrollReveal";
import TechBadge from "@/components/TechBadge/TechBadge";
import { dataExperience } from "@/assets/dataExperience";
import { useLanguage } from "@/i18n/LanguageContext";

const Experience: FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="experience" className="container mx-auto px-4 py-16 w-full md:w-3/4">
      <ScrollReveal>
        <h2 className="font-display text-center text-3xl md:text-4xl font-bold gradient-text mb-2">
          {t.experience.title}
        </h2>
        <p className="text-center text-zinc-400 text-sm max-w-2xl mx-auto mb-12">
          {t.experience.subtitle}
        </p>
      </ScrollReveal>

      <div className="relative border-l border-white/10 ml-3 md:ml-6">
        {dataExperience.map((item, index) => (
          <ScrollReveal key={item.id} delay={index * 0.1} className="relative pl-8 md:pl-10 pb-10 last:pb-0">
            <span
              className={`absolute -left-[7px] top-1 h-3.5 w-3.5 rounded-full ${
                item.current
                  ? "bg-gradient-to-r from-indigo-500 to-cyan-500"
                  : "bg-zinc-600"
              }`}
            />
            <div className="glass-card p-5 md:p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-3">
                <h3 className="font-display text-lg md:text-xl font-semibold text-white">
                  {item.role[language]} · {item.company}
                </h3>
                <span className="font-mono text-xs text-cyan-300 whitespace-nowrap">
                  {item.period[language]}
                </span>
              </div>
              <p className="text-xs text-zinc-500 mb-3">{item.location[language]}</p>
              <ul className="list-disc list-inside space-y-1.5 text-sm text-zinc-300 mb-4">
                {item.achievements[language].map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
};

export default Experience;
