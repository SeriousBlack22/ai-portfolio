import { useState, useEffect, useRef } from 'react';

export default function AiChatInterface() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'user', text: 'Initialize system check.' },
    { sender: 'ai', text: 'Systems operational. Neural link established. How can I assist, User?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    
    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'ai', 
        text: 'Processing inquiry... As an AI language model representing Swaraj, I am programmed to assist you.' 
      }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[100] h-14 w-14 rounded-[0_50%_50%_50%] bg-[#00f0ff] mix-blend-difference shadow-[inset_2px_2px_4px_rgba(255,255,255,0.8),inset_-2px_-2px_4px_rgba(0,0,0,0.3)] flex items-center justify-center transition-transform hover:scale-110"
        aria-label="Toggle AI Chat"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isOpen ? "rotate-180 transition-transform" : "transition-transform"}>
          {isOpen ? <path d="M18 6 6 18M6 6l12 12"/> : <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>}
        </svg>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-[100] w-[90vw] sm:w-[400px] h-[500px] max-h-[80vh] flex flex-col bg-[#0a0a10]/80 backdrop-blur-xl border border-[#00f0ff] rounded-sm overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.2)] animate-in slide-in-from-bottom-5 fade-in duration-300 font-mono">
          
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-[#00f0ff]/30 bg-[#131319]/90">
            <div className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
              <span className="text-[#00f0ff] text-xs font-bold tracking-widest">Swaraj_Borse.exe</span>
            </div>
            <div className="flex gap-3 text-[10px] text-[#7000ff]">
              <span>CPU: 12%</span>
              <span>MEM: 48%</span>
              <span className="animate-pulse text-[#00ff66]">ONLINE</span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-[#00f0ff]/20 scrollbar-track-transparent">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 text-sm border ${
                  msg.sender === 'user' 
                    ? 'border-[#00f0ff]/50 bg-[#00f0ff]/5 text-[#00f0ff] shadow-[0_0_10px_rgba(112,0,255,0.1)] rounded-tl-xl rounded-bl-xl rounded-tr-xl' 
                    : 'border-[#7000ff]/30 bg-[#0a0a10] text-[#00f0ff] rounded-tr-xl rounded-br-xl rounded-tl-xl'
                }`}>
                  <span className="text-[10px] opacity-50 block mb-1">
                    {msg.sender === 'user' ? 'USER_INPUT' : 'AI_RESPONSE'}
                  </span>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-3 border-t border-[#00f0ff]/30 bg-[#131319]/90">
            <form onSubmit={handleSend} className="flex gap-2">
              <span className="text-[#00f0ff] flex items-center justify-center pl-1">&gt;</span>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter command..." 
                className="flex-1 bg-transparent border-none outline-none text-[#e4e1ea] text-sm placeholder:text-[#849495] placeholder:opacity-50"
              />
              <button 
                type="submit"
                disabled={!input.trim()}
                className="px-3 py-1 bg-[#7000ff] text-black text-xs font-bold rounded-sm hover:bg-[#00f0ff] hover:shadow-[0_0_10px_rgba(0,240,255,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                EXECUTE
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
