import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Trash2, User, MapPin, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { AQIBadge } from './AQIBadge';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const DEFAULT_SUGGESTED_PROMPTS = [
  'Is it safe to run outdoors today?',
  'Explain today’s AQI & main pollutant',
  'What is the difference between PM2.5 and PM10?',
  'How can I improve indoor air quality?',
  'Give me a practical clean-air action for today',
];

export const ChatDrawer: React.FC = () => {
  const { chatDrawerOpen, setChatDrawerOpen, airData, selectedCity } = useApp();
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I am **AirAware Assistant**, your environmental & personal action AI.\n\nI have the latest air quality data for **${selectedCity}**. Ask me about outdoor workout timing, indoor protection, mask recommendations, or what causes today’s pollution.`,
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>(DEFAULT_SUGGESTED_PROMPTS);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Close on Escape key press
  useEffect(() => {
    if (!chatDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setChatDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [chatDrawerOpen, setChatDrawerOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (chatDrawerOpen) {
      scrollToBottom();
    }
  }, [messages, chatDrawerOpen]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || input).trim();
    if (!text || isTyping) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const history = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await api.chatWithAssistant(history, airData || undefined);

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: res.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);
      if (res.suggestedFollowUps && res.suggestedFollowUps.length > 0) {
        setSuggestedPrompts(res.suggestedFollowUps);
      }
    } catch (err) {
      console.warn('Chat assistant request failed:', err);
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          "I'm temporarily having trouble connecting to the AI service. In the meantime, remember to check current AQI before strenuous outdoor workouts and wear an N95 mask if air is Poor or Severe.",
        timestamp: 'Just now',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: 'reset',
        role: 'assistant',
        content: `Chat cleared. Ask me anything about air quality in **${selectedCity}**!`,
        timestamp: 'Just now',
      },
    ]);
    setSuggestedPrompts(DEFAULT_SUGGESTED_PROMPTS);
  };

  if (!chatDrawerOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-2xs animate-in fade-in duration-200"
      onClick={() => setChatDrawerOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="AI Assistant Chat Drawer"
    >
      <div
        className="w-full sm:w-[460px] h-full bg-white shadow-2xl flex flex-col border-l border-[#E4E5E9] animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with flower logo */}
        <div className="p-4 sm:p-5 border-b border-[#E4E5E9] bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="AirAware Flower" className="w-8 h-8 object-contain" />
            <div>
              <div className="font-semibold text-sm text-[#17191C] flex items-center gap-1.5">
                <span>AirAware Assistant</span>
                <span className="text-[10px] bg-[#C7B5D9]/25 text-[#536C8A] font-medium px-1.5 py-0.5 rounded-full border border-[#C7B5D9]/50">
                  AI
                </span>
              </div>
              <div className="text-[11px] text-[#6F7782] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#536C8A]" />
                <span>Context: {selectedCity}</span>
                {airData && (
                  <span className="ml-1 font-medium text-[#17191C]">
                    (AQI {airData.aqi})
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleClear}
              aria-label="Clear conversation"
              title="Clear conversation"
              className="p-1.5 text-[#6F7782] hover:text-[#17191C] rounded-lg hover:bg-[#F9F9FB] transition-colors focus-visible:ring-2 focus-visible:ring-[#536C8A]"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChatDrawerOpen(false)}
              aria-label="Close chat drawer"
              className="p-1.5 text-[#6F7782] hover:text-[#17191C] rounded-lg hover:bg-[#F9F9FB] transition-colors focus-visible:ring-2 focus-visible:ring-[#536C8A]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Live Context Strip */}
        {airData && (
          <div className="px-4 py-2 bg-[#F9F9FB] border-b border-[#E4E5E9] flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <AQIBadge aqi={airData.aqi} category={airData.category} size="sm" />
              <span className="text-[#6F7782]">
                {airData.mainPollutant}: {airData.pollutants.pm25} µg/m³
              </span>
            </div>
            <span className="text-[#6F7782]">
              {airData.weather.temperature}°C, {airData.weather.weatherDescription}
            </span>
          </div>
        )}

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#F9F9FB]/40">
          {messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <div
                key={m.id}
                className={`flex gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-7 h-7 rounded-full bg-white border border-[#E4E5E9] flex items-center justify-center shrink-0 mt-0.5 overflow-hidden shadow-2xs">
                    <img src="/logo.png" alt="AI" className="w-4 h-4 object-contain" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    isUser
                      ? 'bg-[#536C8A] text-white rounded-tr-xs'
                      : 'bg-white text-[#17191C] border border-[#E4E5E9] rounded-tl-xs shadow-2xs'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-normal">{m.content}</div>
                  <div
                    className={`text-[10px] mt-1 ${
                      isUser ? 'text-[#C7B5D9] text-right' : 'text-[#6F7782]'
                    }`}
                  >
                    {m.timestamp}
                  </div>
                </div>
                {isUser && (
                  <div className="w-7 h-7 rounded-full bg-[#A8B9D0]/30 text-[#536C8A] flex items-center justify-center shrink-0 mt-0.5 text-xs font-medium">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-[#6F7782] text-xs py-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#536C8A]" />
              <span>AirAware Assistant is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="p-3 border-t border-[#E4E5E9] bg-white">
          <div className="text-[10px] uppercase font-medium text-[#6F7782] mb-1.5 tracking-wider">
            Suggested Prompts
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(p)}
                className="shrink-0 px-3 py-1 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[#17191C] hover:border-[#536C8A]/40 text-xs transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <div className="p-3 sm:p-4 border-t border-[#E4E5E9] bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask about ${selectedCity}'s air or advice...`}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E4E5E9] focus:outline-hidden focus:ring-2 focus:ring-[#536C8A]/30 focus:border-[#536C8A] text-sm bg-white"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-xl bg-[#536C8A] text-white hover:bg-[#435770] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
