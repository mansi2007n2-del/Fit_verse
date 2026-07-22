'use client';

import React, { useState } from 'react';
import { FaCog, FaDownload, FaTrashAlt, FaSave, FaExclamationCircle } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Settings() {
  const { 
    profile, 
    updateProfile, 
    exportUserData, 
    deleteAccountData 
  } = useApp();

  // Profile forms fields
  const [name, setName] = useState(profile?.fullName || '');
  const [weight, setWeight] = useState(profile?.weight || 75);
  const [targetWeight, setTargetWeight] = useState(profile?.targetWeight || 70);
  const [height, setHeight] = useState(profile?.height || 175);
  const [waterGoal, setWaterGoal] = useState(profile?.waterGoal || 3000);
  const [goal, setGoal] = useState(profile?.goal || 'Fat Loss');

  const [units, setUnits] = useState<'Metric' | 'Imperial'>('Metric');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: name,
      weight,
      targetWeight,
      height,
      waterGoal,
      goal: goal as any
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleExport = () => {
    exportUserData();
  };

  const handleDelete = () => {
    if (confirm("Are you absolutely sure you want to delete your FitVerse account and clear all local training logs? This action is irreversible.")) {
      deleteAccountData();
      window.location.href = '/login';
    }
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12 max-w-4xl">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Settings</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Manage your biometrics targets, export your logs, or customize layouts.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 items-start">
        {/* Left section: Biometrics form (2 columns wide) */}
        <div className="md:col-span-2 flex flex-col gap-6">
          <Card className="p-6 border-white/5 bg-slate-900/50">
            <h3 className="text-base font-bold text-white mb-4 border-b border-white/5 pb-2">Profile Biometrics</h3>

            <form onSubmit={handleSaveProfile} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Athlete Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Target Weight (kg)</label>
                  <input
                    type="number"
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Water Target (ml)</label>
                  <input
                    type="number"
                    value={waterGoal}
                    onChange={(e) => setWaterGoal(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Fitness Goal</label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-green-400 cursor-pointer"
                >
                  <option value="Build Muscle">Build Muscle</option>
                  <option value="Fat Loss">Fat Loss</option>
                  <option value="General Health">General Health</option>
                </select>
              </div>

              <div className="flex items-center gap-3 mt-2">
                <Button type="submit" className="flex items-center gap-1.5 py-2.5 text-xs">
                  <FaSave /> Save Preferences
                </Button>
                {saveSuccess && (
                  <span className="text-xs text-green-400 font-bold animate-pulse">Targets Updated successfully!</span>
                )}
              </div>
            </form>
          </Card>
        </div>

        {/* Right section: System configurations (1 column wide) */}
        <div className="flex flex-col gap-6">
          
          {/* Preferences Card */}
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">System Preferences</h3>
            
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Units System</label>
              <div className="grid grid-cols-2 gap-2">
                {['Metric', 'Imperial'].map((sys) => (
                  <button
                    key={sys}
                    onClick={() => setUnits(sys as any)}
                    className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      units === sys ? "bg-green-500/20 border-green-400 text-green-400" : "bg-slate-950 border-white/5 text-slate-450"
                    }`}
                  >
                    {sys}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Visual Theme Mode</label>
              <div className="flex justify-between items-center bg-slate-950 p-2 border border-white/5 rounded-xl text-xs">
                <span>Theme: {isDarkMode ? 'Dark Volt Mode' : 'Light Mode'}</span>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-10 h-6 rounded-full p-1 transition cursor-pointer ${isDarkMode ? 'bg-green-400' : 'bg-slate-700'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-slate-950 transition-all ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`} />
                </button>
              </div>
            </div>
          </Card>

          {/* Privacy & Account control */}
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Account & Privacy</h3>
            
            <button
              onClick={handleExport}
              className="w-full bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl py-3 text-xs font-bold text-slate-350 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FaDownload /> Export Profile Logs (JSON)
            </button>

            <button
              onClick={handleDelete}
              className="w-full bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-xl py-3 text-xs font-bold text-red-400 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FaTrashAlt /> Reset App & Clear Data
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
