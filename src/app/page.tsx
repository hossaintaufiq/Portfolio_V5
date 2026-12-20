import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import MoreProjects from "@/components/MoreProjects";
import Experience from "@/components/Experience";
import Research from "@/components/Research";
import Skills from "@/components/Skills";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyNav from "@/components/StickyNav";
import ChatGuide from "@/components/ChatGuide";
import CommandPalette from "@/components/CommandPalette";

const frame = "mx-auto max-w-[1120px] px-5 sm:px-8";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <StickyNav />
      <div className={frame}>
        <SiteHeader />
      </div>
      <main id="main">
        <div className={frame}>
          <Hero />
          <Work />
          <MoreProjects />
          <Experience />
          <Research />
          <Skills />
          <Background />
        </div>
        <Contact />
      </main>
      <div className={frame}>
        <Footer />
      </div>
      <ChatGuide />
      <CommandPalette />
    </>
  );
}
