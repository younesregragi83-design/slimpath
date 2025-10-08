import React, { useState, useRef, useEffect } from 'react';
import { getAIHealthAdvice } from '../services/geminiService';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

const AIHealthAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: "Welcome to SlimPath! As your AI assistant, I'm here to help with any general health and wellness questions you may have." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const newUserMessage: Message = { sender: 'user', text: userInput };
    setMessages(prev => [...prev, newUserMessage]);
    setUserInput('');
    setIsLoading(true);

    try {
      const aiResponse = await getAIHealthAdvice(userInput);
      const newAiMessage: Message = { sender: 'ai', text: aiResponse };
      setMessages(prev => [...prev, newAiMessage]);
    } catch (error) {
      const errorMessage: Message = { sender: 'ai', text: "Sorry, I encountered an error. Please try again." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const disclaimerRegex = /Disclaimer: I am an AI assistant[\s\S]*/;

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-emerald-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transform hover:scale-110 transition-transform duration-300 z-50"
        aria-label="Toggle AI Health Assistant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
          <path d="M15 7v2a2 2 0 012 2v5a2 2 0 01-2 2h-1v-2l-3 3v-3h-3a2 2 0 01-2-2V9a2 2 0 012-2h4z" />
        </svg>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 transform transition-all duration-300 origin-bottom-right animate-fade-in-up">
          <header className="bg-emerald-500 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <h3 className="font-bold text-lg">AI Health Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="text-white">&times;</button>
          </header>

          <div className="flex-1 p-4 overflow-y-auto bg-slate-50">
            {messages.map((msg, index) => (
              <div key={index} className={`flex mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`rounded-xl p-3 max-w-xs ${msg.sender === 'user' ? 'bg-slate-800 text-white' : 'bg-white shadow'}`}>
                  {msg.sender === 'ai' ? 
                    msg.text.split(disclaimerRegex)[0]
                    .split('\n').map((line, i) => <p key={i}>{line}</p>) : 
                    <p>{msg.text}</p>}
                  
                  {msg.sender === 'ai' && disclaimerRegex.test(msg.text) && (
                    <p className="text-xs text-slate-500 italic mt-2 pt-2 border-t border-slate-200">
                        {msg.text.match(disclaimerRegex)?.[0]}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start mb-4">
                <div className="rounded-xl p-3 max-w-xs bg-white shadow flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-75"></span>
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-150"></span>
                    <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse delay-300"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Ask a health question..."
                className="flex-1 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                disabled={isLoading}
              />
              <button type="submit" className="bg-emerald-500 text-white p-3 rounded-lg disabled:bg-slate-400 hover:bg-emerald-600 transition-colors" disabled={isLoading}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
              </button>
            </div>
          </form>
        </div>
      )}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default AIHealthAssistant;