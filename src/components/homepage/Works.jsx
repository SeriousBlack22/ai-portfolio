import Heading from "../ui/Heading";
import projectsData from "../../data";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";

export default function Works({ forwardedRef, targetRole }) {
  const projectRefs = useRef([]);
  const [sortedProjects, setSortedProjects] = useState(projectsData);

  useEffect(() => {
    if (!targetRole) return;
    const role = targetRole.toLowerCase();
    
    const sorted = [...projectsData].sort((a, b) => {
      const aDesc = a.description.toLowerCase() + a.title.toLowerCase();
      const bDesc = b.description.toLowerCase() + b.title.toLowerCase();
      
      let aScore = 0;
      let bScore = 0;
      
      if (role.includes('nlp') || role.includes('language') || role.includes('llm')) {
        if (aDesc.includes('nlp') || aDesc.includes('rag') || aDesc.includes('langchain')) aScore++;
        if (bDesc.includes('nlp') || bDesc.includes('rag') || bDesc.includes('langchain')) bScore++;
      } else if (role.includes('cv') || role.includes('vision') || role.includes('image')) {
        if (aDesc.includes('image') || aDesc.includes('vision') || aDesc.includes('design')) aScore++;
        if (bDesc.includes('image') || bDesc.includes('vision') || bDesc.includes('design')) bScore++;
      }
      
      return bScore - aScore;
    });
    setSortedProjects(sorted);
  }, [targetRole]);

  useEffect(() => {
    projectRefs.current.forEach((el, index) => {
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        animation: gsap.fromTo(el, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }),
        toggleActions: "play none none reverse",
      });
    });
    ScrollTrigger.refresh();
  }, [sortedProjects]);

  return (
    <section
      ref={forwardedRef}
      id="works"
      className="nav-change overflow-hidden my-[10%] relative z-10"
    >
     <Heading title="AI/ML Projects" />
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {sortedProjects.map((project, index) => (
          <a
            key={index}
            ref={(el) => (projectRefs.current[index] = el)}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="group block relative p-8 rounded-2xl bg-primary-300/30 backdrop-blur-md border border-accent-100/20 hover:border-neon-cyan transition-all duration-500 overflow-hidden holo-card"
          >
            {/* Hover Gradient Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-accent-400 group-hover:text-neon-cyan transition-colors duration-300 mb-4">
                {project.title}
              </h3>
              <p className="text-body-2 text-accent-200">
                {project.description}
              </p>
              
              <div className="mt-6 flex items-center text-neon-purple font-mono text-sm tracking-widest uppercase opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                View Project 
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
