import { useEffect, useState, useRef } from 'react';
import { gsap } from 'gsap';
import { soundEngine } from '../../utils/SoundEngine';

const lines = [
  'Initializing AI Core...',
  'Loading Neural Weights...',
  'Establishing uplink to Matrix...',
  'Bypassing mainframe security protocols...',
  'Booting Swaraj_Borse.exe...'
];

const BootSequence = ({ onComplete }) => {
  const [text, setText] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    let typingInterval;

    const typeLine = () => {
      soundEngine.playKeystroke();
      if (currentLine >= lines.length) {
        setShowInput(true);
        return;
      }

      if (currentChar < lines[currentLine].length) {
        setText((prev) => prev + lines[currentLine][currentChar]);
        currentChar++;
        typingInterval = setTimeout(typeLine, Math.random() * 50 + 20); // Random typing speed
      } else {
        setText((prev) => prev + '\n');
        currentLine++;
        currentChar = 0;
        typingInterval = setTimeout(typeLine, 300); // Pause between lines
      }
    };

    typingInterval = setTimeout(typeLine, 500); // Initial delay

    return () => clearTimeout(typingInterval);
  }, []);

  useEffect(() => {
    if (showInput && inputRef.current) {
      inputRef.current.focus();
    }
  }, [showInput]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const role = inputValue.trim().toLowerCase();
    
    // Simulate processing
    setText(prev => prev + '\n> ' + inputValue + '\n\nConfiguring matrix for: ' + (role || 'General') + ' Engineer...\nAccess Granted.');
    setShowInput(false);
    
    setTimeout(() => {
      gsap.to('.boot-container', {
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          onComplete(role); // Pass role up
        }
      });
    }, 1500);
  };

  return (
    <div className="boot-container fixed inset-0 z-[100] flex items-center justify-center bg-black font-mono text-neon-cyan">
      <div className="w-full max-w-3xl p-8">
        <pre className="whitespace-pre-wrap text-sm md:text-lg lg:text-xl">
          {text}
          {!showInput && <span className="animate-pulse">_</span>}
        </pre>
        {showInput && (
          <form onSubmit={handleSubmit} className="mt-4 flex items-center text-sm md:text-lg lg:text-xl">
            <span className="text-neon-cyan mr-2">Target Role (e.g., CV, NLP, AI) &gt;</span>
            <input 
              ref={inputRef}
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bg-transparent border-none outline-none text-neon-cyan flex-1 animate-pulse focus:animate-none"
            />
          </form>
        )}
      </div>
    </div>
  );
};

export default BootSequence;
