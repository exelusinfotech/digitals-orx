import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { ChatMessage, ChatOption } from '../types';

const INITIAL_OPTIONS: ChatOption[] = [
  { id: '1', label: 'What services do you offer?', response: 'We offer Social Media Marketing, Google & Meta Ads, Digital & Offline Advertising, and SEO.' },
  { id: '2', label: 'How can I contact you?', response: 'You can reach us at "orx.digitals@gmail.com" or contact us on "+91 7013092021" or fill out the form in the Book Consultation section.' },
  { id: '3', label: 'Do you offer free consultations?', response: 'Yes! We offer a free 30-minute discovery call. Use the "Book a Free Consultation" button.' },
];

export const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'init', text: 'Hi! Welcome to Orx. How can I help you grow your business today?', sender: 'bot', timestamp: new Date() }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleOptionClick = (option: ChatOption) => {
    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text: option.label,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate bot delay
    setTimeout(() => {
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: option.response,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 md:w-96 bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col h-[500px]">
          {/* Header */}
          <div className="bg-black p-4 border-b border-gray-800 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orx-blue1 rounded-full flex items-center justify-center">
                 <img src="/Profile pic2.jpg" alt="Orx Logo" className="w-6 h-6 rounded-full" />
              </div>
              <span className="font-bold text-white text-sm">Orx Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-900">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    msg.sender === 'user' 
                      ? 'bg-orx-blue1 text-white rounded-br-none' 
                      : 'bg-gray-800 text-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-800 p-3 rounded-2xl rounded-bl-none flex space-x-1">
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Options/Input */}
          <div className="p-4 bg-black border-t border-gray-800">
            <p className="text-xs text-gray-500 mb-3 uppercase tracking-wider">Suggested Questions</p>
            <div className="flex flex-col space-y-2">
              {INITIAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleOptionClick(opt)}
                  className="text-left text-sm text-orx-blue4 hover:text-white hover:bg-gray-800 p-2 rounded-lg transition-colors border border-gray-800 hover:border-gray-700"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-orx-blue1 hover:bg-orx-blue2 text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,114,229,0.4)] transition-all transform hover:scale-105"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};