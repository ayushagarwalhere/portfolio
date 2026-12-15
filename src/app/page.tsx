import Cursor from "@/src/components/customCursor";
import Nav from "@/src/components/site/Nav";
import Hero from "@/src/components/site/Hero";
import FeaturedWork from "@/src/components/site/FeaturedWork";
import Archive from "@/src/components/site/Archive";
import Skills from "@/src/components/site/Skills";
import Wins from "@/src/components/site/Wins";
import About from "@/src/components/site/About";
import Reveals from "@/src/components/site/Reveals";
import ScrollFX from "@/src/components/site/ScrollFX";

export default function Page() {
  return (
    <>
      <a
        href="#work"
        className="sr-only z-[100] rounded bg-orange px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to work
      </a>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <FeaturedWork />
        <Archive />
        <Skills />
        <Wins />
      </main>
      <About />
      <Reveals />
      <ScrollFX />
    </>
  );
}
