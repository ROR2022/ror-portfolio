import React, { FC } from "react";

interface TechBadgeProps {
  label: string;
}

/**
 * Small pill used to display a technology/stack name in mono font.
 * Reused in Hero, Experience and Projects sections.
 */
const TechBadge: FC<TechBadgeProps> = ({ label }) => {
  return (
    <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
      {label}
    </span>
  );
};

export default TechBadge;
