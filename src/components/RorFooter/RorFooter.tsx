"use client"
import React from "react";
import { dataLinks } from "@/assets/dataLinks";
import { FaGithub, FaLinkedin, FaFileAlt, FaHackerrank } from "react-icons/fa";
import { useLanguage } from "@/i18n/LanguageContext";

const objIcons: any = {
  github: <FaGithub />,
  linkedin: <FaLinkedin />,
  cv: <FaFileAlt />,
  hackerrank: <FaHackerrank />,
};

const RorFooter = () => {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display text-white text-lg font-bold">Ramiro Ocampo</h3>
            <p className="text-sm text-zinc-500 mt-1">{t.footer.role}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {dataLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-400 hover:bg-white/5 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <div className="flex gap-2 items-center">
                  <span>{objIcons[item.icon]}</span>
                  <span>{item.name}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-zinc-500">
          © {year} Ramiro Ocampo — {t.footer.builtWith}
        </div>
      </div>
    </footer>
  );
};

export default RorFooter;


