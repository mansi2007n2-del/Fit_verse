'use client';

import React, { useState, useEffect } from 'react';
import { FaLock, FaUsers, FaDumbbell, FaRobot, FaExclamationCircle, FaUserCheck } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function AdminPanel() {
  const { user } = useApp();
  const [adminUsers, setAdminUsers] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const usersRaw = localStorage.getItem('fitverse_users') || '[]';
      const parsed = JSON.parse(usersRaw);
      
      // Default placeholder accounts if empty
      const defaults = [
        { uid: 'admin_1', displayName: 'System Admin', email: 'admin@fitverse.com', role: 'Admin', createdAt: '2026-07-01' },
        { uid: 'trainer_1', displayName: 'Coach Marcus Vance', email: 'trainer@fitverse.com', role: 'Trainer', createdAt: '2026-07-05' },
        { uid: 'user_1', displayName: 'Jessica FitPro', email: 'jess@fit.com', role: 'User', createdAt: '2026-07-15' }
      ];
      
      setAdminUsers(parsed.length > 0 ? parsed : defaults);
    }
  }, []);

  // Strict UI Guard
  if (user?.role !== 'Admin') {
    return (
      <div className="min-h-[60vh] flex flex-col justify-center items-center text-center p-6 select-none">
        <FaLock className="text-red-500 text-5xl mb-4 animate-bounce" />
        <h2 className="text-xl font-bold text-white mb-2">Access Restrained</h2>
        <p className="text-slate-450 text-xs max-w-sm">
          The requested admin console is restricted to Administrator account credentials. Log in as an Admin to enter this portal.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Administrator Panel</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Verify system load, audit user accounts, and update fitness structures.</p>
      </div>

      {/* Grid: Metric Indicators */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-white/5 bg-slate-900/50">
          <FaUsers className="text-green-400 text-xl" />
          <p className="text-2xl font-black text-white font-mono mt-3">{adminUsers.length}</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase">Total Registered Users</p>
        </Card>

        <Card className="p-5 border-white/5 bg-slate-900/50">
          <FaDumbbell className="text-teal-400 text-xl" />
          <p className="text-2xl font-black text-white font-mono mt-3">23</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase">Global routines logged</p>
        </Card>

        <Card className="p-5 border-white/5 bg-slate-900/50">
          <FaRobot className="text-yellow-400 text-xl" />
          <p className="text-2xl font-black text-white font-mono mt-3">142</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase">AI coaching tickets</p>
        </Card>

        <Card className="p-5 border-white/5 bg-slate-900/50">
          <FaExclamationCircle className="text-red-400 text-xl animate-pulse" />
          <p className="text-2xl font-black text-white font-mono mt-3">0</p>
          <p className="text-[10px] text-slate-500 font-bold uppercase">System warnings reported</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Registered Users Audits */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <Card className="p-6 border-white/5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-455 mb-4 border-b border-white/5 pb-2">Registered Accounts Directory</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold">
                <thead>
                  <tr className="border-b border-white/5 text-slate-500 uppercase tracking-widest text-[9px] pb-2">
                    <th className="py-2.5">Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  {adminUsers.map((user) => (
                    <tr key={user.uid} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-all">
                      <td className="py-3 font-bold text-white flex items-center gap-2">
                        <span>{user.displayName}</span>
                      </td>
                      <td className="py-3 font-mono">{user.email}</td>
                      <td className="py-3">
                        <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${
                          user.role === 'Admin' ? 'bg-red-500/20 text-red-400' :
                          user.role === 'Trainer' ? 'bg-purple-500/20 text-purple-400' : 'bg-green-500/20 text-green-400'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right column: Admin announcements / quick notifications */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <FaUserCheck className="text-green-400" /> Admin Controls
            </h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              As an Administrator, you have full overview controls. You can audit user credentials, review flagged community posts, or add global database movements.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
