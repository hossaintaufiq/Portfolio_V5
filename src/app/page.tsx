import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Work from "@/components/Work";
import Archive from "@/components/Archive";
import Experience from "@/components/Experience";
import Capabilities from "@/components/Capabilities";
import Research from "@/components/Research";
import Background from "@/components/Background";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Effects from "@/components/Effects";
import ChatGuide from "@/components/ChatGuide";
import CommandPalette from "@/components/CommandPalette";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Manifesto />
        <Work />
        <Archive />
        <Experience />
        <Capabilities />
        <Research />
        <Background />
        <Contact />
      </main>
      <Footer />
      <Effects />
      <ChatGuide />
      <CommandPalette />
    </>
  );
}
