import { useEffect, useState } from 'react';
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
  const [isDoneTyping, setIsDoneTyping] = useState(false);

  useEffect(() => {
    let currentLine = 0;
    let currentChar = 0;
    let typingInterval;
    let isMounted = true;

    // Reset text on mount to prevent double-render bugs in StrictMode
    setText('');

    const typeLine = () => {
      if (!isMounted) return;
      
      if (currentLine >= lines.length) {
        setIsDoneTyping(true);
        setText((prev) => prev + '\n\nAccess Granted.');
        
        setTimeout(() => {
          if (!isMounted) return;
          gsap.to('.boot-container', {
            opacity: 0,
            duration: 1,
            ease: 'power2.inOut',
            onComplete: () => {
              onComplete(null);
            }
          });
        }, 1200);
        return;
      }

      if (currentChar < lines[currentLine].length) {
        soundEngine.playKeystroke();
        const char = lines[currentLine][currentChar];
        setText((prev) => prev + char);
        currentChar++;
        typingInterval = setTimeout(typeLine, Math.random() * 50 + 20);
      } else {
        setText((prev) => prev + '\n');
        currentLine++;
        currentChar = 0;
        typingInterval = setTimeout(typeLine, 300);
      }
    };

    typingInterval = setTimeout(typeLine, 500);

    return () => {
      isMounted = false;
      clearTimeout(typingInterval);
    };
  }, []);

  return (
    <div className="boot-container fixed inset-0 z-[100] flex items-center justify-center bg-black font-mono text-neon-cyan">
      <div className="w-full max-w-3xl p-8">
        <pre className="whitespace-pre-wrap text-sm md:text-lg lg:text-xl">
          {text}
          {!isDoneTyping && <span className="animate-pulse">_</span>}
        </pre>
      </div>
    </div>
  );
};

export default BootSequence;
