
import React, { useState, useRef, useEffect } from 'react';
import type { Message } from '../types';
import { getAIResponse } from '../services/geminiService';

interface NubraBrainProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const BrainIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const CloseIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const NubraBrain: React.FC<NubraBrainProps> = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getAIResponse(input);
      const modelMessage: Message = { role: 'model', content: response };
      setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
      const errorMessage: Message = { role: 'model', content: "Sorry, I couldn't get a response." };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleQuickQuestion = async (question: string) => {
    if (isLoading) return;
    const userMessage: Message = { role: 'user', content: question };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    
    try {
        const response = await getAIResponse(question);
        const modelMessage: Message = { role: 'model', content: response };
        setMessages((prev) => [...prev, modelMessage]);
    } catch (error) {
       const errorMessage: Message = { role: 'model', content: "Sorry, I couldn't get a response." };
       setMessages((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 bg-brand-primary h-16 w-16 rounded-full flex items-center justify-center shadow-lg hover:bg-brand-secondary transition-colors duration-300 z-50"
      >
        <BrainIcon />
      </button>

      {isOpen && (
        <div className="fixed bottom-28 right-8 w-96 h-[500px] bg-brand-surface border border-brand-border rounded-lg shadow-2xl flex flex-col z-50 transition-all duration-300">
          <header className="flex items-center justify-between p-4 border-b border-brand-border">
            <h2 className="font-bold text-lg text-brand-text-primary">Nubra Brain</h2>
            <button onClick={() => setIsOpen(false)} className="text-brand-text-secondary hover:text-brand-text-primary"><CloseIcon /></button>
          </header>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
                 <div className="text-center text-brand-text-secondary p-4">
                    <p className="font-semibold">Ask me about Nubra's strategy!</p>
                    <div className="mt-4 space-y-2">
                        <button onClick={() => handleQuickQuestion("Summarize Phase 1 of the roadmap.")} className="w-full text-sm bg-brand-border p-2 rounded-md hover:bg-brand-secondary/50 transition">Summarize Phase 1</button>
                        <button onClick={() => handleQuickQuestion("Who is Nubra's target audience?")} className="w-full text-sm bg-brand-border p-2 rounded-md hover:bg-brand-secondary/50 transition">Who is the target audience?</button>
                        <button onClick={() => handleQuickQuestion("What is the 'Strategy Studio'?")} className="w-full text-sm bg-brand-border p-2 rounded-md hover:bg-brand-secondary/50 transition">What is the 'Strategy Studio'?</button>
                    </div>
                </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.role === 'user' ? 'bg-brand-primary text-white' : 'bg-brand-border text-brand-text-primary'
                  }`}
                >
                  <div className="prose prose-sm prose-invert" dangerouslySetInnerHTML={{ __html: msg.content.replace(/\n/g, '<br />') }} />
                </div>
              </div>
            ))}
             {isLoading && (
              <div className="flex justify-start">
                  <div className="max-w-xs px-4 py-2 rounded-lg bg-brand-border text-brand-text-primary">
                      <div className="flex items-center space-x-1">
                          <div className="w-2 h-2 bg-brand-text-secondary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
	                        <div className="w-2 h-2 bg-brand-text-secondary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
	                        <div className="w-2 h-2 bg-brand-text-secondary rounded-full animate-bounce"></div>
                      </div>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="p-4 border-t border-brand-border">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a question..."
              className="w-full bg-brand-border px-4 py-2 rounded-md text-brand-text-primary focus:outline-none focus:ring-2 focus:ring-brand-primary"
              disabled={isLoading}
            />
          </form>
        </div>
      )}
    </>
  );
};
