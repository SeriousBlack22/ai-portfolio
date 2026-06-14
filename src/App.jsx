import NavBar from "./components/ui/NavBar";
import Hero from "./components/homepage/Hero";
import Role from "./components/homepage/Role";
import About from "./components/homepage/About";
import Services from "./components/homepage/Services";
import Works from "./components/homepage/Works";
import Achievements from "./components/homepage/Achievements";
import Contact from "./components/homepage/Contact";
import Footer from "./components/ui/Footer";
import WebGLBackground from "./components/ui/WebGLBackground";
import BootSequence from "./components/ui/BootSequence";
import AiChatInterface from "./components/ui/AiChatInterface";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { soundEngine } from "./utils/SoundEngine";

const App = () => {
  const [booting, setBooting] = useState(true);
  const [targetRole, setTargetRole] = useState(null); // 'all', 'cv', 'nlp'
  
  gsap.registerPlugin(ScrollTrigger);
  const sectionRefs = useRef([]); 

  useEffect(() => {
    // Global sound listener
    const handleInteraction = () => {
      soundEngine.init();
    };
    
    const handleMouseOver = (e) => {
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('.holo-card')) {
        soundEngine.playHover();
      }
    };

    window.addEventListener('click', handleInteraction, { once: true });
    window.addEventListener('keydown', handleInteraction, { once: true });
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  useEffect(() => {
    if (booting) return; // Don't animate sections until boot is done

    const sectionHeadings = document.querySelectorAll(".section-heading");
    sectionHeadings.forEach((heading) => {
      const headings = heading.querySelectorAll(".heading");
      headings.forEach((individualHeading) => {
        ScrollTrigger.create({
          trigger: heading,
          start: "top 550px",
          end: "bottom 550px",
          animation: gsap.to(individualHeading, {
            opacity: 1,
            y: 0,
            ease: "power4.out",
            duration: 1,
          }),
          toggleActions: "play none none none",
        });
        ScrollTrigger.refresh()
      });
    });
  }, [booting]);

  return (
    <>
      {booting && <BootSequence onComplete={(role) => {
        setBooting(false);
        if (role) setTargetRole(role);
      }} />}
      
      <div className={`bg-transparent text-accent-400 relative z-10 transition-opacity duration-1000 ${booting ? 'opacity-0' : 'opacity-100'}`}>
        <WebGLBackground />
        <NavBar sectionRefs={sectionRefs.current} />
        <Hero />
        <main className="px-5 md:px-10 xl:px-20 2xl:px-28">
          <Role forwardedRef={(el) => (sectionRefs.current[0] = el)} />
          <About />
          <Achievements />
          <Services />
          <Works forwardedRef={(el) => (sectionRefs.current[1] = el)} targetRole={targetRole} />
          <Contact />
        </main>
        <Footer />
        <AiChatInterface />
      </div>
    </>
  );
};

export default App;
