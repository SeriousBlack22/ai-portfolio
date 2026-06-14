import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { experienceData } from "../../data";
import LiveStats from "./LiveStats";

export default function About() {
  const aboutSection = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);
  const experienceRef = useRef([]);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: aboutSection.current,
      start: "top 400px",
      animation: gsap
        .timeline()
        .to(
          heading.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0
        )
        .to(
          body.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.2
        ),

      toggleActions: "play none none none",
    });

    experienceRef.current.forEach((el, index) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        animation: gsap.fromTo(el, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: "power3.out", delay: index * 0.1 }),
        toggleActions: "play none none reverse",
      });
    });

    ScrollTrigger.refresh();
  }, [aboutSection]);

  return (
    <section ref={aboutSection} aria-label="about me" className="relative z-10 text-accent-400">
      <Heading title="about me & experience" />
      <div className="mt-10 flex flex-col items-start gap-8 lg:flex-row lg:gap-10 ">
        
        <div className="w-full lg:w-1/2 space-y-4 2xl:space-y-10">
          <h3
            ref={heading}
            className="translate-y-10 text-heading-3 2xl:text-7xl font-semibold leading-tight opacity-0"
          >
            A Full-Stack AI Developer
          </h3>
          <p ref={body} className=" translate-y-10 text-body-1 2xl:text-4xl opacity-0 text-accent-200">
            I am an AI/ML Engineer with 2.5+ years of experience building and shipping production-grade ML and GenAI systems. 
            <br/><br/>
            I specialize in Python, FastAPI, LangChain, RAG, MCP, LangGraph, agent orchestration, and end-to-end deployment via Docker, Vercel, Render, AWS, and GCP.
            <br/><br/>
            I have a proven track record of reducing supply chain costs and shipping agentic AI apps with robust architectures. Check out my work on{" "}
            <a
              className="text-neon-cyan underline duration-300 ease-in-out hover:text-neon-purple hover:shadow-neon-cyan"
              href="https://github.com/SeriousBlack22"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>.
          </p>
          <LiveStats />
        </div>

        <div className="w-full lg:w-1/2 mt-10 lg:mt-0 flex flex-col space-y-8 border-l border-neon-cyan/30 pl-6 lg:pl-12">
           {experienceData.map((exp, index) => (
             <div 
                key={index} 
                ref={(el) => (experienceRef.current[index] = el)}
                className="relative group opacity-0"
             >
                <div className="absolute -left-[31px] lg:-left-[55px] top-2 w-3 h-3 bg-neon-cyan rounded-full shadow-[0_0_10px_#00f0ff] group-hover:scale-150 transition-transform"></div>
                <h4 className="text-xl md:text-2xl font-bold text-accent-400">{exp.role}</h4>
                <div className="flex justify-between items-center mt-1 mb-2 text-accent-300 text-sm md:text-base font-mono">
                  <span className="text-neon-cyan">{exp.company}</span>
                  <span>{exp.date}</span>
                </div>
                <p className="text-accent-200 text-sm md:text-base leading-relaxed">
                  {exp.desc}
                </p>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
