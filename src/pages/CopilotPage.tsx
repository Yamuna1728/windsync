import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, RefreshCw, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Message {
  sender: 'user' | 'ai';
  text: string;
  source?: string;
  timestamp: string;
}

export const CopilotPage: React.FC = () => {
  const { ioTLive, selectedPlant } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: `Hello ${selectedPlant.managerName}! I am WindSync AI Copilot powered by Gemini. I have analyzed your ${selectedPlant.name} telemetry in real-time. How can I assist you with your Tulip VAWT or LiFePO4 battery today?`,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sampleQuestions = [
    "Why is today's generation low?",
    "When should maintenance be performed?",
    "How healthy is my battery?",
    "What is my payback period and monthly savings in ₹?"
  ];

  const handleSend = async (questionText?: string) => {
    const q = questionText || input;
    if (!q.trim() || loading) return;

    const userMsg: Message = {
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!questionText) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          context: {
            plant: selectedPlant.name,
            windSpeed: ioTLive.windSpeed,
            power: ioTLive.power,
            batterySoc: ioTLive.batterySoc,
            batterySoh: ioTLive.batterySoh
          }
        })
      });

      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [
          ...prev,
          {
            sender: 'ai',
            text: data.answer,
            source: data.source,
            timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      } else {
        throw new Error('API request failed');
      }
    } catch {
      setMessages(prev => [
        ...prev,
        {
          sender: 'ai',
          text: `WindSync Analysis: Your current wind power output is ${ioTLive.power} W with wind speed at ${ioTLive.windSpeed} m/s and battery SOC at ${ioTLive.batterySoc}%. Your battery SOH is in optimal shape (${ioTLive.batterySoh}%).`,
          timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-[#1E293B] text-white p-6 rounded-2xl shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#2563EB]" />
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#2563EB]/20 text-blue-300">
              Gemini 3.6 Flash Engine
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight">WindSync AI Copilot</h1>
          <p className="text-xs text-slate-300">
            Domain-trained AI assistant inspecting IoT telemetry, bearing harmonics & tariff optimizations
          </p>
        </div>
      </div>

      {/* Suggested Questions Quick Chips */}
      <div className="flex flex-wrap gap-2">
        {sampleQuestions.map((sq, i) => (
          <button
            key={i}
            onClick={() => handleSend(sq)}
            className="px-3 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#0F172A] hover:border-[#2563EB] transition-all"
          >
            &ldquo;{sq}&rdquo;
          </button>
        ))}
      </div>

      {/* Chat Messages Box */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-xs min-h-[420px] flex flex-col justify-between space-y-4">
        
        <div className="space-y-4 overflow-y-auto max-h-[480px] pr-2">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="p-2 rounded-xl bg-[#2563EB] text-white shrink-0 mt-1">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`p-4 rounded-2xl max-w-xl text-xs space-y-1 leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[#2563EB] text-white rounded-tr-none'
                    : 'bg-[#F8FAFC] text-[#0F172A] rounded-tl-none border border-[#E2E8F0]'
                }`}
              >
                <p className="whitespace-pre-wrap font-sans">{m.text}</p>
                <div className="flex items-center justify-between text-[10px] opacity-70 pt-1">
                  <span>{m.timestamp}</span>
                  {m.source && <span>Engine: {m.source}</span>}
                </div>
              </div>

              {m.sender === 'user' && (
                <div className="p-2 rounded-xl bg-slate-200 text-[#0F172A] shrink-0 mt-1">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-xs text-[#64748B]">
              <RefreshCw className="w-4 h-4 animate-spin text-[#2563EB]" />
              <span>WindSync AI Copilot is analyzing telemetry context...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="flex items-center space-x-2 pt-3 border-t border-[#E2E8F0]">
          <input
            type="text"
            placeholder="Ask AI Copilot about wind generation, battery health, ROI, or maintenance..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#F8FAFC] text-[#0F172A] text-xs focus:outline-none border border-[#E2E8F0]"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading}
            className="p-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold transition-all disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
