"use client";
import { useState, useEffect } from "react";
import { RollingText } from "./rollingText";
import Link from "next/link";

const links = ["Home", "Projects", "Achievements", "About"];
const RESUME_LINK =
  "https://drive.google.com/file/d/1CzL5WySaT6ejFVQ3YNIsSqnYe4XV4OrE/view?usp=drivesdk";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/70 backdrop-blur-md border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-white inline-block" />
            <span className="font-bold text-white text-sm tracking-widest uppercase">
              Portfolio
            </span>
          </a>

          <div className="flex items-center gap-5">

            {/* Burger */}
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex flex-col justify-center gap-1.25 w-8 h-8 bg-transparent border-none cursor-pointer p-0"
            >
              <span
                className={`block h-px bg-white origin-center transition-all duration-300 ${
                  open ? "w-5.5 translate-y-1.5 rotate-45" : "w-6"
                }`}
              />
              <span
                className={`block h-px bg-white transition-all duration-200 ${
                  open ? "opacity-0 scale-x-0 w-4" : "opacity-100 w-4"
                }`}
              />
              <span
                className={`block h-px bg-white origin-center transition-all duration-300 ${
                  open ? "w-5.5 translate-y-1.5 -rotate-45" : "w-5"
                }`}
              />
            </button>
            <Link
              href={RESUME_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 hover:text-white text-xs tracking-widest uppercase transition-colors duration-200"
            >
              Resume
            </Link>
          </div>
        </div>
      </nav>

      {/* Overlay menu */}
      <div
        className={`fixed top-16 right-0 h-[calc(100vh-4rem)] bg-black z-40 flex flex-col justify-center px-10 border-l border-white/10
  transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]
  w-full md:w-1/3
  ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="list-none m-0 p-0 w-full max-w-2xl mx-auto">
          {links.map((l, i) => (
            <li key={l} className="border-b border-white/6">
              <Link
                href={`/${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-6 text-white/40 hover:text-white transition-colors duration-200 group"
              >
                <span className="flex items-center gap-5">
                  <span className="text-white/40 text-[11px] tracking-widest font-mono">
                    0{i + 1}
                  </span>
                  <RollingText
                    text={l}
                    fontSize="text-3xl sm:text-4xl"
                    textColor="text-gray/100"
                  />
                </span>

                <span className="text-sm font-mono opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
