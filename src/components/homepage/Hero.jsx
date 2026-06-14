import { gsap } from "gsap";
import { useRef, useEffect } from "react";

export default function Hero() {
  const titles = useRef([]);
  const subtitle = useRef(null);
  const scrollLine = useRef(null);
  const scroll = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1 });
    tl.fromTo(scrollLine.current, {
      y: -40,
    }, {
      y: 40,
      duration: 1.5,
      ease: "power4.inOut",
    });
  }, []);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to(titles.current, { y: 0, opacity: 1, duration: 1.5, ease: "power4.out", stagger: 0.2 }, "+=0.5")
      .from(subtitle.current, { opacity: 0, y: 20, duration: 1, ease: "power3.out" }, "-=0.5")
      .from(scroll.current, { opacity: 0, duration: 1, ease: "out" }, "-=0.5")
  }, []);

  return (
    <section id="hero" className="hero relative flex w-full h-screen select-none items-center justify-center" aria-label="hero">
      <div className="z-10 flex flex-col w-full items-center text-center font-bold uppercase text-accent-400 mix-blend-difference pointer-events-none">
        
        <div className="overflow-hidden mb-2">
          <h2 ref={subtitle} className="text-neon-cyan text-body-1 tracking-widest font-mono lowercase">
             &gt; agentic_ai_orchestration.exe
          </h2>
        </div>

        <div className="title 2xl:py-4">
          <h1 ref={(el) => (titles.current[0] = el)} className="translate-y-full opacity-0 text-title 2xl:text-[8vw] leading-none glitch-text" data-text="Swaraj">
            Swaraj
          </h1>
        </div>
        <div className="title 2xl:py-4">
          <h1 ref={(el) => (titles.current[1] = el)} className="translate-y-full opacity-0 font-outline-3 md:font-outline-4 text-transparent text-title 2xl:text-[8vw] leading-none glitch-text" data-text="R Borse">
            R Borse
          </h1>
        </div>
        <div className="title 2xl:py-4">
          <h1 ref={(el) => (titles.current[2] = el)} className="translate-y-full opacity-0 text-title 2xl:text-[8vw] leading-none text-neon-purple glitch-text" data-text="AI/ML Engineer">
            AI/ML Engineer
          </h1>
        </div>
      </div>
      
      <div ref={scroll} className="absolute bottom-12 right-12 flex flex-col items-center justify-center space-y-8 z-20">
        <span className="text-body-4 font-mono tracking-widest text-accent-400 rotate-90 origin-right translate-y-10">SCROLL</span>
        <div className="relative h-20 w-[1px] overflow-hidden bg-accent-100/30">
          <span
            ref={scrollLine}
            className="absolute h-10 w-[2px] -translate-x-[0.5px] bg-neon-cyan shadow-[0_0_10px_#00f0ff]"
          ></span>
        </div>
      </div>
    </section>
  );
}
