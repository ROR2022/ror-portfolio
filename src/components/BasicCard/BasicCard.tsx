"use client"
import React, { FC, useState } from "react";
import Image from "next/image";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { FaExternalLinkAlt, FaCode, FaTimes } from "react-icons/fa";
import { useLanguage } from "@/i18n/LanguageContext";

interface BasicCardProps {
  dataCard: {
    title: string;
    shortDescription: string;
    description: string;
    shortDescription_en?: string;
    description_en?: string;
    url: string;
    imageURL: string;
    codeLink: string;
    backLink?: string;
  };
}

const CardActions: FC<{ url: string; codeLink: string; backLink?: string; labels: { viewMore: string; code: string; backend: string } }> = ({
  url,
  codeLink,
  backLink,
  labels,
}) => (
  <>
    {url && (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-sm font-medium"
      >
        <FaExternalLinkAlt size={12} /> {labels.viewMore}
      </a>
    )}
    {codeLink && (
      <a
        href={codeLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
      >
        <FaCode size={12} /> {labels.code}
      </a>
    )}
    {backLink && (
      <a
        href={backLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
      >
        <FaCode size={12} /> {labels.backend}
      </a>
    )}
  </>
);

const BasicCard: FC<BasicCardProps> = ({ dataCard }) => {
  const { title, shortDescription, description, shortDescription_en, description_en, url, imageURL, codeLink, backLink } = dataCard;
  const [isOpen, setIsOpen] = useState(false);
  const { language, t } = useLanguage();

  const displayShortDescription = language === "en" && shortDescription_en ? shortDescription_en : shortDescription;
  const displayDescription = language === "en" && description_en ? description_en : description;

  return (
    <>
      <div className="glass-card w-full h-full flex flex-col overflow-hidden">
        {imageURL && (
          <div className="aspect-video bg-white/5 relative">
            <Image
              src={imageURL}
              alt={title}
              fill
              className="object-contain p-4"
            />
          </div>
        )}
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-display font-bold text-lg text-white mb-2 line-clamp-2">{title}</h3>
          <p className="text-zinc-400 text-sm mb-3 line-clamp-2">{displayShortDescription}</p>
          {displayDescription && (
            <>
              <p className="text-zinc-500 text-xs leading-relaxed mb-2 flex-1 line-clamp-4">{displayDescription}</p>
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="self-start text-cyan-400 hover:text-cyan-300 text-xs font-medium underline-offset-2 hover:underline mb-2"
              >
                {t.card.readMore}
              </button>
            </>
          )}
          <div className="flex flex-wrap gap-3 mt-auto pt-3 border-t border-white/10">
            <CardActions url={url} codeLink={codeLink} backLink={backLink} labels={t.card} />
          </div>
        </div>
      </div>

      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="glass-card w-full max-w-lg max-h-[85vh] overflow-y-auto p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <DialogTitle className="font-display font-bold text-xl gradient-text">
                {title}
              </DialogTitle>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.card.close}
                className="text-zinc-400 hover:text-white shrink-0"
              >
                <FaTimes size={18} />
              </button>
            </div>
            <p className="text-zinc-400 text-sm mb-4">{displayShortDescription}</p>
            <p className="text-zinc-300 text-sm leading-relaxed whitespace-pre-line mb-6">
              {displayDescription}
            </p>
            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
              <CardActions url={url} codeLink={codeLink} backLink={backLink} labels={t.card} />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default BasicCard;
