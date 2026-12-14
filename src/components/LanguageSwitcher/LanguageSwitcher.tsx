"use client";
import React, { FC } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

const LanguageSwitcher: FC = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Cambiar idioma / Switch language"
      className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-xs font-mono font-medium text-zinc-300 hover:border-white/20 hover:text-white transition-colors"
    >
      <span className={language === "es" ? "text-white" : "text-zinc-500"}>ES</span>
      <span className="text-zinc-600">|</span>
      <span className={language === "en" ? "text-white" : "text-zinc-500"}>EN</span>
    </button>
  );
};

export default LanguageSwitcher;
