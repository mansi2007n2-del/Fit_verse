'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import { FaCrown, FaUserAlt } from 'react-icons/fa';

export default function Leaderboard() {
  const { leaderboard } = useApp();
  const [boardScope, setBoardScope] = useState<'weekly' | 'monthly' | 'friends'>('weekly');

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      {/* Gamification Header */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">Global Leaderboard</h1>
          <p className="text-slate-455 text-xs mt-1.5 font-medium">Compete against athletes worldwide. Gain XP to climb the division ladder.</p>
        </div>
        
        <div className="flex gap-2 bg-slate-900/40 border border-white/5 p-1 rounded-xl">
          <a href="/challenges" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Challenges
          </a>
          <a href="/achievements" className="text-slate-400 hover:text-white text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Achievements
          </a>
          <a href="/leaderboard" className="bg-green-500 text-slate-950 text-xs font-bold px-4 py-2 rounded-lg transition-all">
            Leaderboard
          </a>
        </div>
      </div>

      {/* Scope Toggles */}
      <div className="flex gap-2 bg-slate-900/20 p-1 border border-white/5 rounded-xl self-start">
        {(['weekly', 'monthly', 'friends'] as const).map(scope => (
          <button
            key={scope}
            onClick={() => setBoardScope(scope)}
            className={`py-1.5 px-4 rounded-lg text-xs font-bold uppercase transition cursor-pointer ${
              boardScope === scope 
                ? "bg-white/10 text-white" 
                : "text-slate-500 hover:text-white"
            }`}
          >
            {scope}
          </button>
        ))}
      </div>

      {/* Leaderboard list container */}
      <Card className="p-6 border-white/5 max-w-3xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-medium">
            <thead>
              <tr className="border-b border-white/5 pb-3 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3 pl-2">Rank</th>
                <th>Athlete</th>
                <th>Level</th>
                <th className="text-right pr-2">Experience Points</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((user) => {
                const isTopThree = user.rank <= 3;
                const crownColor = user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-slate-350' : 'text-amber-600';
                
                return (
                  <tr 
                    key={user.rank}
                    className={`border-b border-white/5 last:border-0 hover:bg-white/5 transition-all ${
                      user.isCurrentUser ? "bg-green-500/10 hover:bg-green-500/15 text-green-400 font-bold" : "text-slate-300"
                    }`}
                  >
                    <td className="py-4 pl-3 flex items-center gap-2">
                      <span className="font-mono text-sm min-w-4">{user.rank}</span>
                      {isTopThree && <FaCrown className={`${crownColor} text-sm animate-pulse`} />}
                    </td>
                    
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-950 flex items-center justify-center border border-white/5 text-base">
                          {user.avatar}
                        </div>
                        <span className={user.isCurrentUser ? "text-green-400" : "text-white"}>
                          {user.name} {user.isCurrentUser && " (You)"}
                        </span>
                      </div>
                    </td>

                    <td className="py-4">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase ${
                        user.isCurrentUser ? "bg-green-500/25 text-green-400" : "bg-white/5 text-slate-400"
                      }`}>
                        Lvl {user.level}
                      </span>
                    </td>

                    <td className="py-4 text-right pr-3 font-mono font-bold text-white">
                      {user.xp.toLocaleString()} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
