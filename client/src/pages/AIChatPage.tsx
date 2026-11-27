import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  User,
  Trash2,
  MapPin,
  Loader2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import { AQIBadge } from '../components/AQIBadge';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const SUGGESTED_QUESTIONS = [
  'Is it safe for children to play outside today?',
  'Explain why PM2.5 is more dangerous than PM10',
  'What indoor air purifier filter should I buy?',
  'How do seasonal crop fires and weather cause smog?',
  'Give me 3 small daily habits to reduce my city footprint',
  'Can I go for an evening walk today?',
];

export const AIChatPage: React.FC = () => {
  const { airData, selectedCity } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Welcome to **AirAware Assistant**! 🌸\n\nI have real-time atmospheric data loaded for **${selectedCity}**:\n- **AQI:** ${airData?.aqi || 'N/A'} (${airData?.category || 'Monitoring'})\n- **Main Pollutant:** ${airData?.mainPollutant || 'PM2.5'} (${airData?.pollutants.pm25 || 'N/A'} µg/m³)\n- **Weather:** ${airData?.weather.temperature || 24}°C, ${airData?.weather.weatherDescription || 'Fair'}\n\nAsk me anything about daily precautions, workout safety, scientific breakdowns of pollutants, or indoor air filtration.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>(SUGGESTED_QUESTIONS);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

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
      if (res.suggestedFollowUps?.length) {
        setSuggestedPrompts(res.suggestedFollowUps);
      }
    } catch (err) {
      const errorMsg: Message = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content:
          "I'm experiencing temporary network latency. While I reconnect, please check your city's current AQI card on the dashboard for immediate safety recommendations.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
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
        content: `Conversation reset. How can I assist you with air quality and personal protection in **${selectedCity}**?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setSuggestedPrompts(SUGGESTED_QUESTIONS);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-white rounded-3xl border border-[#E4E5E9] shadow-xs overflow-hidden">
      {/* Header Context Strip with Flower Logo */}
      <div className="p-4 sm:p-5 border-b border-[#E4E5E9] bg-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <img src="/logo.png" alt="AirAware" className="w-9 h-9 object-contain" />
          <div>
            <div className="font-semibold text-base text-[#17191C] flex items-center gap-2">
              <span>AirAware Assistant</span>
              <span className="text-[10px] bg-[#C7B5D9]/25 text-[#536C8A] font-medium px-2 py-0.5 rounded-full border border-[#C7B5D9]/40">
                Gemini AI
              </span>
            </div>
            <div className="text-xs text-[#6F7782] flex items-center gap-1.5 mt-0.5 font-normal">
              <MapPin className="w-3.5 h-3.5 text-[#536C8A]" />
              <span>Location: <strong>{selectedCity}</strong></span>
              {airData && (
                <>
                  <span>•</span>
                  <span>AQI {airData.aqi} ({airData.category})</span>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          onClick={handleClear}
          className="p-2 text-[#6F7782] hover:text-[#17191C] rounded-xl hover:bg-[#F9F9FB] transition-colors"
          title="Clear Conversation"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Live Environment Bar */}
      {airData && (
        <div className="px-5 py-2.5 bg-[#F9F9FB] border-b border-[#E4E5E9] flex flex-wrap items-center justify-between text-xs text-[#6F7782] shrink-0 font-normal">
          <div className="flex items-center gap-3">
            <AQIBadge aqi={airData.aqi} category={airData.category} size="sm" />
            <span>Main Pollutant: <strong className="text-[#17191C]">{airData.mainPollutant}</strong> ({airData.pollutants.pm25} µg/m³)</span>
          </div>
          <div>
            Weather: <strong className="text-[#17191C]">{airData.weather.temperature}°C</strong>, {airData.weather.weatherDescription} (Wind: {airData.weather.windSpeed} km/h)
          </div>
        </div>
      )}

      {/* Chat Messages Log */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#F9F9FB]/40">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div
              key={m.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full bg-white border border-[#E4E5E9] flex items-center justify-center shrink-0 mt-1 shadow-2xs overflow-hidden">
                  <img src="/logo.png" alt="AI" className="w-4 h-4 object-contain" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                  isUser
                    ? 'bg-[#536C8A] text-white rounded-tr-xs font-normal'
                    : 'bg-white text-[#17191C] border border-[#E4E5E9] rounded-tl-xs shadow-2xs font-normal'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.content}</div>
                <div
                  className={`text-[10px] mt-1.5 ${
                    isUser ? 'text-[#C7B5D9] text-right' : 'text-[#6F7782]'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
              {isUser && (
                <div className="w-8 h-8 rounded-full bg-[#A8B9D0]/30 text-[#536C8A] flex items-center justify-center shrink-0 mt-1 shadow-2xs text-xs font-medium">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2.5 text-[#6F7782] text-xs py-2 px-2">
            <Loader2 className="w-4 h-4 animate-spin text-[#536C8A]" />
            <span>AirAware Assistant is researching environmental guidelines...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      <div className="p-3 sm:px-6 border-t border-[#E4E5E9] bg-white shrink-0">
        <div className="text-[10px] uppercase font-medium text-[#6F7782] mb-1.5 tracking-wider">
          Suggested Prompts
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {suggestedPrompts.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="shrink-0 px-3 py-1.5 rounded-full bg-[#F9F9FB] border border-[#E4E5E9] text-[#17191C] hover:border-[#536C8A]/40 text-xs font-normal transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Field */}
      <div className="p-3 sm:p-4 border-t border-[#E4E5E9] bg-white shrink-0">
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
            placeholder={`Ask anything about air quality in ${selectedCity}...`}
            className="flex-1 px-4 py-2.5 rounded-2xl border border-[#E4E5E9] focus:outline-hidden focus:ring-2 focus:ring-[#536C8A]/30 focus:border-[#536C8A] text-sm font-normal bg-white"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="p-2.5 rounded-2xl bg-[#536C8A] text-white hover:bg-[#435770] disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
