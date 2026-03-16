import React, { useState } from "react";

interface RollingTextProps {
  text: string;
  className?: string;
  fontSize?: string;
  hoverColor?: string;
  textColor?: string;
}

export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = "",
  fontSize = "text-5xl",
  hoverColor = "text-red-400",
  textColor = "text-gray-900",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const createLetterSpans = (text: string, colorClass: string) => {
    // Ensure space is handled correctly
    const letters = text.split("");
    return letters.map((letter, index) => (
      <span
        key={index}
        className={`inline-block transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${colorClass}`}
        style={{
          transitionDelay: `${index * 15}ms`,
          transform: isHovered ? "translateY(-100%)" : "translateY(0)",
        }}
      >
        {letter.trim() === "" ? "\u00A0" : letter}
      </span>
    ));
  };

  return (
    <span
      className={`inline-flex font-serif leading-normal tracking-widest overflow-hidden relative whitespace-nowrap ${fontSize} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className="flex">{createLetterSpans(text, textColor)}</span>
      <span className="flex absolute top-full left-0">
        {createLetterSpans(text, hoverColor)}
      </span>
    </span>
  );
};
