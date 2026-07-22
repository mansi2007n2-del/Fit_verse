'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaHome, 
  FaDumbbell, 
  FaAppleAlt, 
  FaCalculator, 
  FaCalendarAlt, 
  FaRobot, 
  FaTrophy, 
  FaUsers, 
  FaChartBar, 
  FaCog, 
  FaLock, 
  FaSignOutAlt 
} from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export function Sidebar() {
  const pathname = usePathname();
  const { user, xp, level, logout } = useApp();

  const navigationItems = [
    { name: 'Dashboard', href: '/dashboard', icon: FaHome },
    { name: 'Workout Planner', href: '/workout-planner', icon: FaCalendarAlt },
    { name: 'Exercises', href: '/workout-library', icon: FaDumbbell },
    { name: 'Nutrition', href: '/nutrition', icon: FaAppleAlt },
    { name: 'AI Coach', href: '/ai-coach', icon: FaRobot },
    { name: 'Calculators', href: '/calculators', icon: FaCalculator },
    { name: 'Trackers', href: '/trackers', icon: FaChartBar },
    { name: 'Gamification', href: '/challenges', icon: FaTrophy },
    { name: 'Community', href: '/community', icon: FaUsers },
    { name: 'Settings', href: '/settings', icon: FaCog },
  ];

  // If user is Admin, show admin panel link
  if (user?.role === 'Admin') {
    navigationItems.push({ name: 'Admin', href: '/admin', icon: FaLock });
  }

  const isActive = (href: string) => {
    if (href === '/challenges') {
      return pathname.startsWith('/challenges') || pathname.startsWith('/achievements') || pathname.startsWith('/leaderboard');
    }
    return pathname === href;
  };

  return (
    <>
      {/* Desktop / Tablet Sidebar */}
      <aside className="hidden md:flex flex-col w-64 fixed top-4 bottom-4 left-4 z-40 bg-slate-950/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 shadow-2xl justify-between">
        <div className="flex flex-col gap-6">
          {/* Brand/Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight px-2 cursor-pointer">
            <FaDumbbell className="text-green-400" />
            <span>Fit<span className="text-green-400">Verse</span></span>
          </Link>

          {/* User Mini Card */}
          <div className="bg-white/5 border border-white/5 rounded-xl p-3.5 flex items-center gap-3">
            <div className="text-2xl w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              {user?.photoURL || '🧑‍🚀'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-white truncate">{user?.displayName || 'Athlete'}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] bg-green-500/20 text-green-400 font-extrabold px-1.5 py-0.5 rounded uppercase">
                  Lvl {level}
                </span>
                {user?.role && user.role !== 'User' && (
                  <span className="text-[10px] bg-purple-500/20 text-purple-400 font-extrabold px-1.5 py-0.5 rounded uppercase">
                    {user.role}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer relative group ${
                    active 
                      ? "text-slate-950 font-bold bg-gradient-to-r from-green-500 to-emerald-400" 
                      : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon size={18} className={active ? "text-slate-950" : "text-slate-400 group-hover:text-green-400 transition-colors"} />
                  <span className="truncate">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout Action */}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-400 hover:text-white hover:bg-rose-500/10 transition-all cursor-pointer border border-transparent hover:border-rose-500/20 mt-4"
        >
          <FaSignOutAlt size={18} />
          <span>Log Out</span>
        </button>
      </aside>

      {/* Mobile Bottom Tab-Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-lg border-t border-white/5 px-2 py-1 flex items-center justify-around shadow-[0_-8px_32px_rgba(0,0,0,0.5)]">
        {navigationItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all cursor-pointer ${
                active ? "text-green-400 scale-105" : "text-slate-400"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] font-semibold mt-1 truncate max-w-[65px]">
                {item.name.split(' ')[0]}
              </span>
            </Link>
          );
        })}
        
        {/* Mobile Settings Icon */}
        <Link
          href="/settings"
          className={`flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all cursor-pointer ${
            isActive('/settings') ? "text-green-400 scale-105" : "text-slate-400"
          }`}
        >
          <FaCog size={20} />
          <span className="text-[10px] font-semibold mt-1">Config</span>
        </Link>
      </nav>
    </>
  );
}
export default Sidebar;
