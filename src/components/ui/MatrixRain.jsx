import { useEffect, useRef } from 'react';

export default function MatrixRain({ isActive, onClose }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+{}[]|:;"<>,.?/~'.split('');
    const fontSize = 16;
    const columns = Math.floor(width / fontSize);
    const drops = [];

    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100; // Start at random heights above screen
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00f0ff';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        // Add a glow effect occasionally
        if (Math.random() > 0.9) {
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#00f0ff';
            ctx.fillStyle = '#fff';
        } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#00f0ff';
        }

        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-[200] pointer-events-none animate-in fade-in duration-1000 mix-blend-screen">
      <canvas ref={canvasRef} className="block w-full h-full opacity-60" />
      
      {/* Exit Button */}
      <button 
        onClick={onClose}
        className="fixed top-10 right-10 z-[201] pointer-events-auto px-6 py-2 border border-neon-cyan text-neon-cyan font-mono bg-black/50 backdrop-blur-md rounded hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_20px_#00f0ff] transition-all animate-pulse"
      >
        TERMINATE RAIN_PROTOCOL
      </button>
    </div>
  );
}
