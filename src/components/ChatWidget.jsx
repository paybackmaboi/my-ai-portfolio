import { useState, useEffect, useRef } from 'react';
import React from 'react';
const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm Roy's AI assistant. Ask me about his Firebase skills or SpotLite! ✨" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Listen for custom event to open chat from Hero button
  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('openChatWidget', handleOpenChat);
    return () => window.removeEventListener('openChatWidget', handleOpenChat);
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, loading]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    
    // Add user message
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY; 
        
        // Check if API key is set
        if (!apiKey) {
            throw new Error("Missing API Key");
        }

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                contents: [{parts: [{text: userMsg}]}],
                systemInstruction: {parts: [{text: "You are Roy's AI Portfolio Assistant. Roy is a developer skilled in React, Firebase, and AI. Keep answers witty, professional, and max 3 sentences. Highlight key tech in bold."}]}
            })
        });

        if (!response.ok) throw new Error("API Request Failed");

        const data = await response.json();
        const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm having a bit of trouble thinking right now.";
        
        // Simple markdown bold formatting to HTML bold
        const formattedText = rawText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

        setMessages(prev => [...prev, { role: 'assistant', text: formattedText }]);
    } catch (error) {
        console.error("Chat Error:", error);
        let errorMsg = "I seem to be offline right now. Try again later!";
        if (error.message === "Missing API Key") {
            errorMsg = "API Key is missing. Please check your .env file.";
        }
        setMessages(prev => [...prev, { role: 'assistant', text: errorMsg }]);
    } finally {
        setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)} 
        className={`fixed bottom-8 right-8 z-50 bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-full font-bold shadow-2xl transition-all hover:scale-105 group items-center gap-3 ${isOpen ? 'hidden' : 'flex'}`}
      >
         <span className="hidden md:block">Chat with AI</span>
         <span className="material-symbols-outlined group-hover:rotate-12 transition-transform">chat_bubble</span>
         
         {/* Ping animation */}
         <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
        </span>
      </button>

      <div className={`fixed bottom-8 right-8 z-50 w-[90vw] md:w-[400px] h-[550px] bg-surface-dark border border-border-dark rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 transform origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
          
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-blue-600 p-5 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center gap-3">
                <span className="material-symbols-outlined bg-white/20 p-1.5 rounded-lg">smart_toy</span>
                <div className="leading-none">
                    <h3 className="font-bold text-sm">Assistant</h3>
                    <p className="text-[10px] opacity-80 uppercase tracking-widest pt-1">Roy AI</p>
                </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1.5 rounded-full transition">
                <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-background-dark/50">
             {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                    <div 
                        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            msg.role === 'user' 
                            ? 'bg-primary text-white rounded-tr-none' 
                            : 'bg-surface-dark border border-border-dark text-gray-300 rounded-tl-none ai-message'
                        }`}
                        dangerouslySetInnerHTML={{ __html: msg.text }} // Safe for simple bold tags
                    >
                    </div>
                </div>
             ))}
             
             {loading && (
                 <div className="flex justify-start animate-in fade-in duration-300">
                    <div className="bg-surface-dark p-3 rounded-2xl rounded-tl-none flex gap-1 border border-border-dark">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></div>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></div>
                        <div className="w-1.5 h-1.5 bg-primary rounded-full typing-dot"></div>
                    </div>
                </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-surface-dark border-t border-border-dark">
            <div className="flex items-center gap-2 rounded-2xl px-4 py-3 bg-background-dark/50 border border-border-dark focus-within:border-primary transition-all shadow-inner">
                <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about Firebase or Projects..." 
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-gray-600 text-white"
                />
                <button 
                    onClick={handleSend}
                    disabled={!input.trim() || loading}
                    className="text-primary hover:text-white transition disabled:opacity-50"
                >
                    <span className="material-symbols-outlined">send</span>
                </button>
            </div>
          </div>
      </div>
    </>
  );
};

export default ChatWidget;