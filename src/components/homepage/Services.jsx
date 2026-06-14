import Heading from "../ui/Heading";
import { skillsData } from "../../data";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

export default function Services() {
  const container = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: container.current,
      start: "top 70%",
      animation: gsap.fromTo(
        itemsRef.current,
        { opacity: 0, scale: 0.5, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: "back.out(1.7)",
        }
      ),
      toggleActions: "play none none reverse",
    });
  }, []);

  return (
    <section id="services" className="my-[10%] relative z-10" aria-label="skills">
      <Heading title="technical skills" />
      <div ref={container} className="mt-10 flex flex-wrap gap-4 justify-center md:justify-start">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
            className="px-6 py-3 border border-accent-100/20 bg-primary-200/50 backdrop-blur-md rounded-full text-accent-300 font-mono text-sm md:text-base hover:border-neon-cyan hover:text-neon-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all duration-300 cursor-crosshair opacity-0"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
