"use client"
import React, { FC } from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaCode } from "react-icons/fa";

interface BasicCardProps {
  dataCard: {
    title: string;
    shortDescription: string;
    description: string;
    url: string;
    imageURL: string;
    codeLink: string;
    backLink?: string;
  };
}

const BasicCard: FC<BasicCardProps> = ({ dataCard }) => {
  const { title, shortDescription, description, url, imageURL, codeLink, backLink } = dataCard;

  return (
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
        <p className="text-zinc-400 text-sm mb-3 line-clamp-2">{shortDescription}</p>
        {description && (
          <p className="text-zinc-500 text-xs leading-relaxed mb-4 flex-1 line-clamp-4">{description}</p>
        )}
        <div className="flex flex-wrap gap-3 mt-auto pt-3 border-t border-white/10">
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 text-sm font-medium"
            >
              <FaExternalLinkAlt size={12} /> Ver más
            </a>
          )}
          {codeLink && (
            <a
              href={codeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
            >
              <FaCode size={12} /> Código
            </a>
          )}
          {backLink && (
            <a
              href={backLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
            >
              <FaCode size={12} /> Backend
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default BasicCard;
