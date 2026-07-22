'use client';

import React from 'react';
import Link from 'next/navigation';
import { 
  FaTrophy, 
  FaUserCheck, 
  FaTint, 
  FaDumbbell, 
  FaRobot, 
  FaShareAlt, 
  FaCheckCircle, 
  FaLock 
} from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';

export default function Achievements() {
  const { xp, level, achievements } = useApp();

  // Icon routing mapper
  const getIcon = (iconName: string, isUnlocked: boolean) => {
    const props = { className: isUnlocked ? "text-green-400" : "text-slate-600", size: 24 };
    switch (iconName) {
      case 'FaUserCheck': return <FaUserCheck {...props} />;
      case 'FaTint': return <FaTint {...props} />;
      case 'FaDumbbell': return <FaDumbbell {...props} />;
      case 'FaTrophy': return <FaTrophy {...props} />;
      case 'FaRobot': return <FaRobot {...props} />;
      case 'FaShareAlt': return <FaShareAlt {...props} />;
      default: return <FaTrophy {...props} />;
    }
  };

  // Next level calculations: level = floor(sqrt(xp / 100)) + 1
  // XP limit for CURRENT level: (level - 1)^2 * 100
  // XP limit for NEXT level: level^2 * 100
  const currentLevelMinXp = Math.pow(level - 1, 2) * 100;
  const nextLevelMinXp = Math.pow(level, 2) * 100;
  const xpInCurrentLevel = xp - currentLevelMinXp;
  const xpNeededForLevelRange = nextLevelMinXp - currentLevelMinXp;
  const levelPercent = Math.min((xpInCurrentLevel / xpNeededForLevelRange) * 100, 100);

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      {/* Gamification Navigation Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">Athlete Achievements</h1>
          <p className="text-slate-455 text-xs mt-1.5 font-medium">Unlock badges, accumulate experience points (XP), and rank up.</p>
        </div>
        
        <div className="flex gap-2 bg-slate-900/40 border border-white/5 p-1 rounded-xl">
          <a href="/challenges" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Challenges
          </a>
          <a href="/achievements" className="bg-green-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Achievements
          </a>
          <a href="/leaderboard" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Leaderboard
          </a>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Columns: Badges catalog */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {achievements.map((ach) => {
              const isUnlocked = !!ach.unlockedAt;
              return (
                <Card 
                  key={ach.id} 
                  className={`p-5 border-white/5 flex gap-4 items-start ${
                    isUnlocked ? "bg-slate-900/50" : "opacity-60 bg-slate-950/20"
                  }`} 
                  hoverEffect={isUnlocked}
                >
                  <div className={`w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center border transition ${
                    isUnlocked 
                      ? "bg-green-500/10 border-green-500/20 shadow-lg shadow-green-500/5" 
                      : "bg-slate-950 border-white/5"
                  }`}>
                    {getIcon(ach.iconName, isUnlocked)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="text-sm font-bold text-white truncate leading-none">{ach.title}</h4>
                      {isUnlocked ? (
                        <FaCheckCircle className="text-green-400 shrink-0" size={12} />
                      ) : (
                        <FaLock className="text-slate-600 shrink-0" size={10} />
                      )}
                    </div>
                    <p className="text-[10px] text-slate-450 mt-1 leading-normal">{ach.description}</p>
                    
                    <div className="flex justify-between items-center mt-3 text-[9px] font-bold uppercase tracking-wider">
                      {isUnlocked ? (
                        <span className="text-green-400">Unlocked: {ach.unlockedAt}</span>
                      ) : (
                        <span className="text-slate-600">Locked</span>
                      )}
                      <span className="text-yellow-500 font-mono">+{ach.xpReward} XP</span>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right Column: Level progression */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 border-white/5 flex flex-col gap-4 text-center items-center" glow>
            <div className="w-20 h-20 bg-gradient-to-tr from-green-500 to-emerald-400 text-slate-950 rounded-3xl flex flex-col justify-center items-center shadow-lg shadow-green-500/20">
              <span className="text-[10px] font-black uppercase tracking-wider">Level</span>
              <span className="text-3xl font-black">{level}</span>
            </div>

            <div className="w-full mt-2">
              <div className="flex justify-between text-xs font-semibold mb-2">
                <span className="text-slate-400">XP Progress</span>
                <span className="text-white font-bold">{xp} / {nextLevelMinXp} XP</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                <div className="bg-gradient-to-r from-green-500 to-emerald-400 h-full rounded-full" style={{ width: `${levelPercent}%` }} />
              </div>
              <p className="text-[10px] text-slate-500 mt-2 font-bold uppercase tracking-wider">
                {nextLevelMinXp - xp} XP needed to reach Level {level + 1}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
