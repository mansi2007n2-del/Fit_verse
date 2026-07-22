'use client';

import React, { useState } from 'react';
import Link from 'next/navigation';
import { motion } from 'framer-motion';
import { FaTrophy, FaCalendarCheck, FaUserCheck, FaChevronRight, FaPlus, FaCheck } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Challenges() {
  const { challenges, activeChallengeIds, joinChallenge } = useApp();

  const handleJoin = (id: string) => {
    joinChallenge(id);
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      {/* Gamification sub-navigation */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">Arena Challenges</h1>
          <p className="text-slate-455 text-xs mt-1.5 font-medium">Join community challenges, hit milestones, and earn XP and achievements.</p>
        </div>
        
        {/* Sub-tabs to navigate around achievements/leaderboards */}
        <div className="flex gap-2 bg-slate-900/40 border border-white/5 p-1 rounded-xl">
          <Link href="/challenges" className="bg-green-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Challenges
          </Link>
          <a href="/achievements" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Achievements
          </a>
          <a href="/leaderboard" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Leaderboard
          </a>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Side columns: Active Challenges & Available */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Section: Active Challenges */}
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" /> Active Board
            </h3>
            
            <div className="flex flex-col gap-4">
              {challenges.filter(c => activeChallengeIds.includes(c.id)).map((ch) => {
                // Simulate arbitrary completion rate for demonstration (e.g. 45% or based on logs)
                const completionRate = ch.id === 'ch-1' ? 65 : ch.id === 'ch-4' ? 40 : 10;
                
                return (
                  <Card key={ch.id} className="p-6 border-white/5" glow>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-base font-bold text-white leading-tight">{ch.title}</h4>
                        <p className="text-xs text-slate-450 mt-1">{ch.description}</p>
                      </div>
                      <span className={`text-[8px] font-extrabold px-2 py-0.5 rounded uppercase ${
                        ch.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        ch.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {ch.difficulty}
                      </span>
                    </div>

                    {/* Progress details */}
                    <div className="w-full">
                      <div className="flex justify-between text-xs font-semibold mb-2">
                        <span className="text-slate-400">Challenge Completion</span>
                        <span className="text-white font-bold">{completionRate}% ({Math.round(ch.targetValue * (completionRate / 100))} / {ch.targetValue} {ch.unit})</span>
                      </div>
                      <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full" style={{ width: `${completionRate}%` }} />
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-5 pt-4 border-t border-white/5 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                      <span>🎁 Reward: {ch.badgeReward} Badge</span>
                      <span className="text-yellow-400">+{ch.xpReward} XP</span>
                    </div>
                  </Card>
                );
              })}

              {activeChallengeIds.length === 0 && (
                <Card className="p-8 border-dashed border-white/10 text-center text-slate-500 text-xs">
                  You are not currently enrolled in any active challenges. Enroll in one below!
                </Card>
              )}
            </div>
          </div>

          <hr className="border-white/5 my-2" />

          {/* Section: Available Arena Challenges */}
          <div>
            <h3 className="text-base font-bold text-white mb-4">Available for Enrollment</h3>
            
            <div className="grid sm:grid-cols-2 gap-4">
              {challenges.filter(c => !activeChallengeIds.includes(c.id)).map((ch) => (
                <Card key={ch.id} className="p-5 border-white/5 flex flex-col justify-between" hoverEffect>
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                        ch.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        ch.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {ch.difficulty}
                      </span>
                      <span className="text-[10px] text-yellow-400 font-extrabold font-mono">+{ch.xpReward} XP</span>
                    </div>
                    
                    <h4 className="text-sm font-bold text-white leading-tight">{ch.title}</h4>
                    <p className="text-[10px] text-slate-450 mt-1 h-12 leading-relaxed overflow-hidden">{ch.description}</p>
                    
                    <div className="bg-slate-950 p-2.5 border border-white/5 rounded-xl text-[10px] text-slate-400 font-semibold mt-3">
                      <span>🎯 Target: {ch.targetValue} {ch.unit}</span>
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleJoin(ch.id)} 
                    variant="outline" 
                    className="w-full mt-5 text-[10px] font-bold py-2 flex items-center justify-center gap-1 border-white/10 hover:border-green-400 hover:text-green-400"
                  >
                    <FaPlus size={8} /> Join Challenge
                  </Button>
                </Card>
              ))}
            </div>
          </div>

        </div>

        {/* Right Side Column: Stats breakdown info */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FaTrophy className="text-green-400" /> Reward Mechanics
            </h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Completing challenges unlocks dynamic badges in your profile achievements showcase. Additionally, rewards points (XP) count towards increasing your global Athlete ranking!
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
