import LandingPage from "./landingPage/page";
import Home from "./home/page";
import AboutPage from "./about/page";
import Achievements from "./achievements/page";
import Link from "next/link";

const page = () => {
  return (
    <div>
      <LandingPage />
      <Home />
      <AboutPage/>
      <Achievements />
    </div>
  );
};

export default page;
