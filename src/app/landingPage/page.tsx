import React from "react";
import MagneticGrid from "../../components/background";
import DotBackground from "../../components/dotBackground";
import Cursor from "../../components/customCursor";
import Navbar from "../../components/navbar";

const page = () => {
  return (
    <div className="w-screen bg-black overflow-x-hidden cursor-none">
      <Cursor />

      {/* ── First screen ── */}
      <div className="relative min-h-screen w-screen overflow-hidden">
        <div className="landing-grid absolute top-1/5 h-5/7 w-screen hidden md:block">
          <MagneticGrid />
        </div>
        <div className="md:hidden">
          <DotBackground />
        </div>
        <Navbar />

        <div className="landing-hero flex h-screen flex-col items-center justify-center">
          <img
            src="/images/img1.png"
            alt="image_of_mine"
            className="landing-portrait absolute left-10 top-[26rem] sm:top-[32rem] md:top-80 scale-110 sm:scale-125 md:scale-180 grayscale"
          />

          <h1 className="landing-title text-6xl absolute top-20 font-playfair text-gray-200 mix-blend-difference">
            Hey, I&apos;m Ayush Agarwal{" "}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default page;
