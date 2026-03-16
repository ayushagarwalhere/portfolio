"use client";

import { useEffect } from "react";

export default function DotBackground() {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      className="
      bg-black/20
      fixed inset-0 -z-10
      bg-[radial-gradient(#999_1px,transparent_1px)]
      bg-size-[25px_25px]
      animation: moveDots 20s linear infinite;
      "
    />
  );
}