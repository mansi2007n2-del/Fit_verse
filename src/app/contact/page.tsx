'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaHeadphones, FaCheckCircle, FaPen } from 'react-icons/fa';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Support');
  const [message, setMessage] = useState('');
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    
    setIsLoading(true);
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-slate-950 min-h-screen text-white select-none">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white tracking-wide">Contact FitVerse Support</h1>
          <p className="text-slate-455 text-xs mt-2 font-medium">Reach out for custom coaching queries, billing issues, or feature suggestions.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start mt-8">
          {/* Form wrapper (2 columns wide) */}
          <div className="md:col-span-2">
            <Card className="p-8 border-white/5 bg-slate-900/50" glow>
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <FaCheckCircle className="text-green-400 text-5xl mx-auto mb-4 animate-bounce" />
                  <h3 className="text-lg font-bold text-white mb-2">Message Dispatched</h3>
                  <p className="text-slate-450 text-xs leading-relaxed max-w-sm mx-auto mb-6">
                    Thank you for reaching out, <span className="text-white font-bold">{name}</span>. A member of our support team will respond to <span className="text-white font-bold">{email}</span> within 24 hours.
                  </p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline">
                    Send another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Inquiry Topic</label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400 cursor-pointer appearance-none"
                      >
                        <option value="Support">Technical Support</option>
                        <option value="Billing">Billing & Plans</option>
                        <option value="Coaching">Coaching Advice</option>
                        <option value="Feedback">App Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Your Message</label>
                    <textarea
                      placeholder="Write your query details..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-green-400 resize-none h-28"
                    />
                  </div>

                  <Button type="submit" isLoading={isLoading} className="w-full py-3 mt-4 flex items-center justify-center gap-1.5">
                    <FaPen size={10} /> Send Support Ticket
                  </Button>
                </form>
              )}
            </Card>
          </div>

          {/* Right column: Coordinates info */}
          <div className="flex flex-col gap-6">
            <Card className="p-6 border-white/5 flex flex-col gap-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-455">Support Center</h3>

              <div className="flex gap-3.5 text-xs">
                <FaHeadphones className="text-green-400 shrink-0 text-base mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">Client SLA Response</h4>
                  <p className="text-slate-450 mt-0.5 leading-relaxed">24/7 client ticket queue. Response SLA under 12 hours.</p>
                </div>
              </div>

              <div className="flex gap-3.5 text-xs">
                <FaEnvelope className="text-green-400 shrink-0 text-base mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">Direct Email</h4>
                  <p className="text-slate-450 mt-0.5 font-mono">support@fitverse.com</p>
                </div>
              </div>

              <div className="flex gap-3.5 text-xs">
                <FaMapMarkerAlt className="text-green-400 shrink-0 text-base mt-0.5" />
                <div>
                  <h4 className="font-bold text-white">Headquarters</h4>
                  <p className="text-slate-450 mt-0.5 leading-relaxed">100 Peak Performance Way, San Francisco, CA</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
