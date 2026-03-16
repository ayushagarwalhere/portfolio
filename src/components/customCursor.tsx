"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const bigBall = useRef<HTMLDivElement>(null);
  const smallBall = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      if (!bigBall.current || !smallBall.current) return;

      gsap.to(bigBall.current, {
        duration: 0.4,
        x: e.pageX - 15,
        y: e.pageY - 15,
      });

      gsap.to(smallBall.current, {
        duration: 0.1,
        x: e.pageX - 5,
        y: e.pageY - 7,
      });
    };

    document.addEventListener("mousemove", moveCursor);

    return () => {
      document.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      {/* Big cursor */}
      <div
        ref={bigBall}
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-9999 w-8 h-8 rounded-full bg-white mix-blend-difference"
      />

      {/* Small cursor */}
      <div
        ref={smallBall}
        className="custom-cursor pointer-events-none fixed top-0 left-0 z-9999 w-2 h-2 rounded-full bg-white mix-blend-difference"
      />
    </>
  );
}
