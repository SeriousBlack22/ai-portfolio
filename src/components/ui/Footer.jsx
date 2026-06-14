import { useState } from 'react';
import MatrixRain from './MatrixRain';

export default function Footer() {
  const [rainActive, setRainActive] = useState(false);
  const [input, setInput] = useState('');

  function toTop() {
    window.scrollTo(0, 0)
  }

  const handleRun = (e) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (cmd === 'rain') {
      setRainActive(true);
      setInput('');
    } else if (cmd === 'stop') {
      setRainActive(false);
      setInput('');
    }
  };

  return (
    <>
      <MatrixRain isActive={rainActive} onClose={() => setRainActive(false)} />
      
      <footer className="mt-14 flex flex-col md:flex-row items-center justify-between px-5 py-6 border-t border-neon-cyan/20 bg-primary-200/50 backdrop-blur-sm text-accent-200 text-body-4 md:text-body-3 font-mono relative z-10 gap-6 md:gap-0">
        
        {/* Left Side Info */}
        <div className="flex flex-col text-center md:text-left gap-2">
          <div className="flex items-center justify-center md:justify-start space-x-2" >
            <span className="text-neon-cyan">&copy;</span>
            <span>{new Date().getFullYear()}</span>
            <span className="font-extrabold uppercase 2xl:text-body-1 text-accent-300">Swaraj R Borse</span>
          </div>
          <div>
            <span className="text-body-4 2xl:text-body-1">Engineered for the AI era ⚡</span>
          </div>
        </div>

        {/* Center: Easter Egg Terminal */}
        <div className="flex flex-col items-center justify-center">
          <span className="text-[10px] text-accent-300/50 mb-1">write rain and press run</span>
          <form onSubmit={handleRun} className="flex border border-neon-cyan/30 rounded overflow-hidden shadow-[0_0_10px_rgba(0,240,255,0.1)] focus-within:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-shadow">
            <span className="bg-black/50 text-neon-cyan px-2 py-1 border-r border-neon-cyan/30 flex items-center">&gt;</span>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="bg-black/50 text-neon-cyan px-2 py-1 outline-none w-24 placeholder:text-neon-cyan/30"
              placeholder="cmd..."
            />
            <button type="submit" className="bg-neon-cyan/20 hover:bg-neon-cyan hover:text-black text-neon-cyan px-3 py-1 font-bold transition-colors">
              RUN
            </button>
          </form>
        </div>

        {/* Right Side Button */}
        <button onClick={toTop} className="flex items-center space-x-2 w-fit group 2xl:text-body-1 hover:text-neon-cyan transition-colors">
          <span className="font-bold uppercase group-hover:font-black duration-200 tracking-widest text-xs md:text-sm">INITIALIZE UPLINK</span>
          <span className="group-hover:-translate-y-2 duration-300 ease-in-out text-neon-cyan">
            <svg className="rotate-180" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </span>
        </button>

      </footer>
    </>
  );
}
