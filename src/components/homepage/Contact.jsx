import { Icon } from "@iconify/react";
import { useEffect, useState, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";

export default function Contact() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  const heading = useRef(null)
  const body = useRef(null)
  const contactSection = useRef(null)

  useEffect(() => {
    ScrollTrigger.create({
      trigger: contactSection.current,
      start:"180px bottom",
      animation: gsap
        .timeline()
        .to(heading.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 }, 0)
        .to(body.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 }, 0.2),
      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [contactSection])

  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  });

  return (
    <section
      id="contact"
      className="my-[10%] overflow-hidden relative z-10 text-accent-400"
      aria-label="contact me"
    >
      <Heading title="Contact" />
      <div ref={contactSection} className="mt-10 flex flex-col gap-20 md:grid md:grid-cols-6 md:px-12">
        <div className="col-span-4">
          <h3 ref={heading} className="max-w-lg 2xl:max-w-3xl text-heading-3 2xl:text-7xl font-semibold leading-tight translate-y-10 opacity-0">
            Let&apos;s build the next generation of AI solutions.
          </h3>
          <p ref={body} className="mt-4 max-w-md 2xl:max-w-2xl text-body-2 2xl:text-4xl text-accent-200 translate-y-10 opacity-0">
            Open for opportunities, collaborations, and freelance work in AI, Machine Learning, and Agentic Orchestration.
          </p>
          <form
            name="contact"
            action="/contact"
            autoComplete="off"
            className="mt-10 font-mono"
            method="POST" 
          >
            <input type="hidden" name="form-name" value="contact"/>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              <div className="relative z-0">
                  <input
                    required
                    type="text"
                    id="name"
                    name="name"
                    className="peer block w-full appearance-none border-0 border-b border-accent-200 bg-transparent px-0 py-2.5 focus:outline-none focus:border-neon-cyan focus:ring-0 text-accent-400 transition-colors"
                    placeholder=" "
                  />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-accent-200 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-neon-cyan"
                >
                  Your name
                </label>
              </div>
              <div className="relative z-0">
                <input
                  required
                  type="text"
                  name="email"
                  id="email"
                  className="peer block w-full appearance-none border-0 border-b border-accent-200 bg-transparent px-0 py-2.5 focus:outline-none focus:border-neon-cyan focus:ring-0 text-accent-400 transition-colors"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-accent-200 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-neon-cyan"
                >
                  Your email
                </label>
              </div>
              <div className="relative z-0 sm:col-span-2">
                <textarea
                  required
                  id="message"
                  name="message"
                  rows="5"
                  className="peer block w-full appearance-none border-0 border-b border-accent-200 bg-transparent px-0 py-2.5 focus:outline-none focus:border-neon-cyan focus:ring-0 text-accent-400 transition-colors"
                  placeholder=" "
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 2xl:text-body-2 text-accent-200 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:text-neon-cyan"
                >
                  Your message
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="mt-10 px-8 py-3 bg-transparent border border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-secondary-100 hover:shadow-[0_0_15px_rgba(0,240,255,0.6)] transition-all duration-300 rounded-sm font-bold uppercase tracking-widest"
            >
              Initialize Contact
            </button>
          </form>
        </div>
        <div className="col-span-2 grid grid-cols-1 gap-x-4 gap-y-8 text-accent-300 sm:grid-cols-2 sm:gap-y-0 md:grid-cols-1">
          <div className="space-y-3 ">
            <h4 className="text-body-1 2xl:text-4xl font-semibold">Contact Details</h4>
            <div className="flex flex-col space-y-3 text-body-2 2xl:text-3xl font-mono text-accent-200">
              <a
                href="mailto:swarajrborse22@gmail.com"
                className="group relative w-fit cursor-pointer hover:text-neon-cyan transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                <span>swarajrborse22@gmail.com</span>
              </a>
              <a
                href="tel:+917499664465"
                className="group relative w-fit cursor-pointer hover:text-neon-cyan transition-colors"
                target="_blank"
                rel="noreferrer"
              >
                <span>+91 7499664465</span>
              </a>
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 2xl:text-4xl font-semibold">Digital Footprint</h4>
            <div className="space-y-3 text-body-2 2xl:text-3xl font-mono text-accent-200">
              <a
                href="https://github.com/SeriousBlack22"
                className="group flex items-center space-x-2 hover:text-neon-cyan transition-colors w-fit"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:github" className="group-hover:text-neon-cyan" />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/swaraj-rajendra-borse-99b24b236/"
                className="group flex items-center space-x-2 hover:text-neon-cyan transition-colors w-fit"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:linkedin" className="group-hover:text-neon-cyan" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 font-semibold 2xl:text-4xl">System Location</h4>
            <div className="space-y-2 text-body-2 2xl:text-3xl font-mono text-accent-200">
              <p>
                Mumbai, Maharashtra, India <br></br>
                <span className="text-neon-purple">{time}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
