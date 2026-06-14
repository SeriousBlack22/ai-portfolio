import { achievements } from "../../data";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Achievements() {
  const containerRef = useRef(null);
  gsap.registerPlugin(ScrollTrigger);

  useEffect(() => {
    const cards = document.querySelectorAll(".achievement-card");
    cards.forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: "top 80%",
        animation: gsap.fromTo(
          card,
          { opacity: 0, y: 50, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.1, ease: "back.out(1.7)" }
        ),
      });
    });
  }, []);

  return (
    <section id="achievements" ref={containerRef} className="my-20 sm:my-32">
      <div className="section-heading mb-10 md:mb-16">
        <h2 className="heading translate-y-full font-general text-title text-accent-400 opacity-0 glitch-text" data-text="Milestones">
          Milestones
        </h2>
      </div>

      <div className="relative border-l border-secondary-600 pl-8 ml-4 md:ml-10">
        {achievements.map((item, index) => (
          <div key={index} className="achievement-card relative mb-12 last:mb-0 group">
            {/* Timeline Node */}
            <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-2 border-neon-cyan bg-primary-200 group-hover:bg-neon-cyan group-hover:shadow-[0_0_15px_#00f0ff] transition-all duration-300"></div>
            
            <div className="holo-card rounded-2xl bg-primary-300/30 backdrop-blur-md border border-accent-100/20 p-6 md:p-8 hover:border-neon-purple transition-colors duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-accent-400 group-hover:text-neon-cyan transition-colors">{item.title}</h3>
                <span className="text-neon-purple font-mono mt-2 md:mt-0 bg-neon-purple/10 px-3 py-1 rounded-full text-sm w-fit">{item.date}</span>
              </div>
              <p className="relative z-10 text-body-2 text-accent-300">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
