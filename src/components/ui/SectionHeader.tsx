import React from "react";

interface SectionHeaderProps {
  title: React.ReactNode;
  theme?: "light" | "dark";
  size?: "md" | "lg";
}

export default function SectionHeader({ title, size = "lg" }: SectionHeaderProps) {
  const titleSizeClass =
    size === "lg" ? "text-5xl md:text-7xl mb-6" : "text-4xl md:text-6xl mb-6";

  return (
    <h2 className={`font-sans font-bold tracking-tight max-w-4xl text-balance ${titleSizeClass}`}>
      {title}
    </h2>
  );
}
