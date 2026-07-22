'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaPaperPlane, FaUserAlt, FaQuestionCircle, FaRedoAlt } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import { askAICoach, AICoachContext } from '@/services/openai';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

interface Message {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  timestamp: string;
}

export default function AICoach() {
  const { profile, user } = useApp();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Suggestions tags based on goals
  const suggestions = [
    "Give me a 3-day routine for shoulder growth",
    "What supplements should I take to improve recovery?",
    "How much protein do I need to gain muscle?",
    "My knee aches during barbell squats, what do I do?",
  ];

  // Initial welcome greeting
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const name = profile?.fullName || user?.displayName || 'Athlete';
      const goal = profile?.goal || 'General Health';
      const weight = profile?.weight || 70;
      
      const welcomeMsg: Message = {
        id: 'welcome',
        sender: 'coach',
        text: `Hey **${name}**! 👋 I am your specialized FitVerse AI Coach. 

I see your primary goal is **${goal}** (current weight: **${weight}kg**). I have access to your active metrics and trackers logs.

How can I help you today? You can ask me about custom workouts, daily macro targets, injury rest tips, or supplement schedules!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([welcomeMsg]);
    }
  }, [profile, user]);

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      id: 'msg_' + Math.random().toString(36).substr(2, 9),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Context preparation
    const context: AICoachContext = {
      fullName: profile?.fullName || user?.displayName,
      age: profile?.age,
      weight: profile?.weight,
      height: profile?.height,
      goal: profile?.goal,
      experience: profile?.workoutExperience,
      dietPreference: profile?.dietPreference,
      medicalConditions: profile?.medicalConditions
    };

    try {
      const coachReply = await askAICoach(textToSend, context);
      
      const coachMsg: Message = {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        sender: 'coach',
        text: coachReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, coachMsg]);
    } catch (e) {
      const errorMsg: Message = {
        id: 'msg_' + Math.random().toString(36).substr(2, 9),
        sender: 'coach',
        text: "Apologies, I encountered an issue parsing your query. Please verify connection and try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  // Convert markdown bold to JSX bold
  const renderMessageText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="font-extrabold text-white">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] md:h-[calc(100vh-80px)] select-none">
      {/* Header Info */}
      <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4 shrink-0">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">AI Fitness Coach</h1>
          <p className="text-slate-455 text-xs mt-1.5 font-medium flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" /> Online • Specialized Personal Training Coach</p>
        </div>
      </div>

      {/* Main Messaging Container Grid */}
      <div className="flex-1 min-h-0 grid lg:grid-cols-4 gap-6 items-stretch">
        
        {/* Chat Logs Window (Left 3 columns) */}
        <div className="lg:col-span-3 flex flex-col justify-between bg-slate-900/40 border border-white/5 rounded-2xl p-4 overflow-hidden relative backdrop-blur-md shadow-inner">
          
          {/* Scrollable logs */}
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mb-4 flex flex-col gap-4">
            {messages.map((msg) => {
              const isCoach = msg.sender === 'coach';
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isCoach ? "self-start" : "self-end flex-row-reverse"}`}>
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                    isCoach 
                      ? "bg-green-500 text-slate-950 shadow-[0_0_10px_rgba(0,230,118,0.2)]" 
                      : "bg-slate-800 text-white"
                  }`}>
                    {isCoach ? <FaRobot /> : <FaUserAlt size={11} />}
                  </div>

                  {/* Body Text */}
                  <div>
                    <div className={`rounded-2xl px-4 py-3 text-xs leading-relaxed border ${
                      isCoach 
                        ? "bg-slate-950/70 border-white/5 text-slate-300" 
                        : "bg-gradient-to-br from-green-500 to-emerald-400 text-slate-950 font-medium border-transparent shadow-md"
                    }`}>
                      <p className="whitespace-pre-wrap">{renderMessageText(msg.text)}</p>
                    </div>
                    <span className="block text-[8px] text-slate-500 font-bold uppercase mt-1 pl-2">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {/* Typing Loader bubble */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex gap-3 max-w-[80%] self-start"
                >
                  <div className="w-8 h-8 rounded-full bg-green-500 text-slate-950 flex items-center justify-center text-xs shadow-inner">
                    <FaRobot />
                  </div>
                  <div className="bg-slate-950/70 border border-white/5 rounded-2xl px-4 py-3 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={chatEndRef} />
          </div>

          {/* Form Input Actions */}
          <form onSubmit={handleFormSubmit} className="flex gap-2 shrink-0 border-t border-white/5 pt-4">
            <input
              type="text"
              placeholder="Ask coach about macro target calculations, form adjustments..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
              className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 text-xs text-white focus:outline-none focus:border-green-400 disabled:opacity-50"
            />
            <Button type="submit" disabled={isTyping || !inputValue.trim()} className="py-2.5 px-4 flex items-center gap-1.5">
              <FaPaperPlane size={11} /> <span>Send</span>
            </Button>
          </form>
        </div>

        {/* Suggestions Panel (Right 1 column) */}
        <div className="hidden lg:flex flex-col gap-4 lg:col-span-1">
          <Card className="p-5 border-white/5 h-full flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1"><FaQuestionCircle className="text-green-400" /> Suggestion Chips</h4>
            <p className="text-[10px] text-slate-500 leading-normal">
              Click any sample prompt card below to query the coach immediately:
            </p>
            
            <div className="flex flex-col gap-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(s)}
                  disabled={isTyping}
                  className="p-3 text-left bg-slate-950 hover:bg-white/5 border border-white/5 hover:border-green-500/30 rounded-xl text-[10px] font-bold text-slate-350 hover:text-green-400 transition cursor-pointer leading-normal disabled:opacity-50"
                >
                  "{s}"
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
