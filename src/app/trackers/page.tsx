'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaTint, 
  FaWalking, 
  FaCheckSquare, 
  FaPlusCircle, 
  FaTrashAlt, 
  FaRegSquare, 
  FaCheck, 
  FaMapMarkerAlt, 
  FaFire, 
  FaHeartbeat 
} from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function TrackersPage() {
  const { 
    profile, 
    waterLogged, 
    stepsLogged, 
    logWater, 
    logSteps, 
    addXP 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'water' | 'steps' | 'habits'>('water');

  // Local state for interactive logs
  const [waterAddAmount, setWaterAddAmount] = useState(250);
  const [stepsAddAmount, setStepsAddAmount] = useState(1500);

  // Habits states: load/save to localStorage
  const [habits, setHabits] = useState<{ id: string; name: string; isCompleted: boolean }[]>([]);
  const [customHabitName, setCustomHabitName] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedHabits = localStorage.getItem('fitverse_habits');
      if (savedHabits) {
        setHabits(JSON.parse(savedHabits));
      } else {
        const defaultHabits = [
          { id: 'h1', name: 'Sleep 8 Hours', isCompleted: false },
          { id: 'h2', name: 'Meditation (10 mins)', isCompleted: false },
          { id: 'h3', name: 'Drink 3L Water', isCompleted: false },
          { id: 'h4', name: 'Daily Workout', isCompleted: false },
          { id: 'h5', name: 'Stretch & Mobility', isCompleted: false }
        ];
        setHabits(defaultHabits);
        localStorage.setItem('fitverse_habits', JSON.stringify(defaultHabits));
      }
    }
  }, []);

  const saveHabits = (newHabits: typeof habits) => {
    setHabits(newHabits);
    localStorage.setItem('fitverse_habits', JSON.stringify(newHabits));
  };

  const handleToggleHabit = (id: string) => {
    const updated = habits.map(h => {
      if (h.id === id) {
        const nextState = !h.isCompleted;
        if (nextState) addXP(15); // Award XP on check off
        return { ...h, isCompleted: nextState };
      }
      return h;
    });
    saveHabits(updated);
  };

  const handleAddCustomHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customHabitName) return;
    const newHabit = {
      id: 'habit_' + Math.random().toString(36).substr(2, 9),
      name: customHabitName,
      isCompleted: false
    };
    const updated = [...habits, newHabit];
    saveHabits(updated);
    setCustomHabitName('');
    addXP(10);
  };

  const handleDeleteHabit = (id: string) => {
    const updated = habits.filter(h => h.id !== id);
    saveHabits(updated);
  };

  const handleResetHabits = () => {
    const updated = habits.map(h => ({ ...h, isCompleted: false }));
    saveHabits(updated);
  };

  // Water calculations
  const wGoal = profile?.waterGoal || 3000;
  const waterPercent = Math.min((waterLogged / wGoal) * 100, 100);

  // Steps calculations: average stride length 0.75m, calorie burn average 0.04 kcal/step
  const stepGoal = 10000;
  const distanceKm = parseFloat(((stepsLogged * 0.75) / 1000).toFixed(2));
  const caloriesBurned = Math.round(stepsLogged * 0.04);
  const stepsPercent = Math.min((stepsLogged / stepGoal) * 100, 100);

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Activity Trackers</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Record habits consistency, steps parameters, and hydration details.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5">
        <button
          onClick={() => setActiveTab('water')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'water' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaTint /> Water Log
        </button>
        <button
          onClick={() => setActiveTab('steps')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'steps' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaWalking /> Step Counter
        </button>
        <button
          onClick={() => setActiveTab('habits')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'habits' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaCheckSquare /> Habit Tracker
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* ================================================== */}
        {/* WATER TRACKER TAB */}
        {/* ================================================== */}
        {activeTab === 'water' && (
          <motion.div
            key="water-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl"
          >
            {/* Animated Bottle visualizer */}
            <Card className="p-8 border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden" glow>
              <h3 className="text-xs font-bold uppercase text-slate-400 mb-6 tracking-widest">Hydration visualizer</h3>
              
              {/* Bottle design container */}
              <div className="w-24 h-48 border-4 border-slate-700 rounded-b-3xl rounded-t-xl relative overflow-hidden flex flex-col justify-end bg-slate-950 shadow-2xl">
                <div 
                  className="bg-gradient-to-t from-teal-500/80 to-teal-400/60 w-full animate-pulse transition-all duration-700" 
                  style={{ height: `${waterPercent}%` }} 
                />
                
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-black text-sm z-10 font-mono">
                  {Math.round(waterPercent)}%
                </span>
              </div>

              <div className="mt-6">
                <p className="text-2xl font-black text-white font-mono">{waterLogged} / {wGoal} ml</p>
                <p className="text-[10px] text-slate-500 font-bold uppercase mt-1">Daily Target Hydration</p>
              </div>
            </Card>

            {/* Quick logs controls */}
            <Card className="p-6 border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-white mb-4">Quick Log Presets</h4>
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {[250, 500, 750].map((ml) => (
                    <button
                      key={ml}
                      onClick={() => {
                        logWater(ml);
                        addXP(5);
                      }}
                      className="py-3 border border-white/5 bg-slate-950 rounded-xl hover:border-teal-400 text-slate-350 hover:text-teal-400 text-xs font-bold transition cursor-pointer flex flex-col items-center gap-1.5"
                    >
                      <FaTint className="text-teal-400" />
                      <span>+{ml} ml</span>
                    </button>
                  ))}
                </div>

                <hr className="border-white/5 my-4" />

                <label className="block text-xs font-bold uppercase text-slate-450 mb-2">Custom Amount (ml)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={waterAddAmount}
                    onChange={(e) => setWaterAddAmount(parseInt(e.target.value) || 0)}
                    className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 text-xs text-white focus:outline-none"
                  />
                  <Button onClick={() => logWater(waterAddAmount)} variant="outline" className="border-teal-500/20 text-teal-400">
                    Log ml
                  </Button>
                </div>
              </div>

              <p className="text-[10px] text-slate-500 leading-relaxed mt-4">
                💧 Hydration improves cardiovascular capability, muscle cells swelling (anabolism), and recovery. Target {wGoal}ml.
              </p>
            </Card>
          </motion.div>
        )}

        {/* ================================================== */}
        {/* STEP TRACKER TAB */}
        {/* ================================================== */}
        {activeTab === 'steps' && (
          <motion.div
            key="steps-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 gap-6 max-w-4xl"
          >
            <Card className="p-8 border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden" glow>
              <h3 className="text-xs font-bold uppercase text-slate-450 mb-6 tracking-widest">Progress Gauge</h3>
              
              <div className="w-32 h-32 rounded-full border-4 border-slate-800 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-yellow-500/5" />
                <p className="text-2xl font-black text-white font-mono">{stepsLogged}</p>
                <p className="absolute bottom-4 text-[9px] text-slate-500 font-bold uppercase tracking-wider">Goal: {stepGoal}</p>
              </div>

              <div className="w-full h-1.5 bg-slate-950 rounded-full mt-6 overflow-hidden border border-white/5">
                <div className="bg-yellow-400 h-full rounded-full" style={{ width: `${stepsPercent}%` }} />
              </div>
            </Card>

            <Card className="p-6 border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-white mb-4">Calculated Metrics</h4>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-slate-950 p-4 border border-white/5 rounded-xl">
                    <FaMapMarkerAlt className="text-yellow-450 text-lg" />
                    <p className="text-lg font-black text-white font-mono mt-2">{distanceKm} km</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">Estimated distance</p>
                  </div>
                  <div className="bg-slate-950 p-4 border border-white/5 rounded-xl">
                    <FaFire className="text-red-450 text-lg" />
                    <p className="text-lg font-black text-white font-mono mt-2">{caloriesBurned} kcal</p>
                    <p className="text-[9px] text-slate-500 font-bold uppercase">Energy Burned</p>
                  </div>
                </div>

                <hr className="border-white/5 my-4" />

                <label className="block text-xs font-bold uppercase text-slate-450 mb-2">Log Steps Manually</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={stepsAddAmount}
                    onChange={(e) => setStepsAddAmount(parseInt(e.target.value) || 0)}
                    className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 text-xs text-white focus:outline-none"
                  />
                  <Button onClick={() => logSteps(stepsAddAmount)} variant="outline" className="border-yellow-500/20 text-yellow-400">
                    Log steps
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* ================================================== */}
        {/* HABIT TRACKER TAB */}
        {/* ================================================== */}
        {activeTab === 'habits' && (
          <motion.div
            key="habits-tab"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-6 max-w-2xl"
          >
            <Card className="p-6 border-white/5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4">
                <h3 className="text-base font-bold text-white">Daily Habit Checklists</h3>
                <button
                  onClick={handleResetHabits}
                  className="text-xs font-bold text-slate-450 hover:text-green-400 transition cursor-pointer"
                >
                  Reset Checklist
                </button>
              </div>

              {/* Checklist list */}
              <div className="flex flex-col gap-2.5">
                {habits.map((h) => (
                  <div key={h.id} className="bg-slate-950/60 p-3.5 border border-white/5 rounded-xl flex justify-between items-center gap-3">
                    <button
                      onClick={() => handleToggleHabit(h.id)}
                      className="flex items-center gap-3 text-left font-bold text-xs flex-1 cursor-pointer"
                    >
                      <div className="text-xl text-green-400 shrink-0">
                        {h.isCompleted ? <FaCheckSquare /> : <FaRegSquare className="text-slate-600" />}
                      </div>
                      <span className={h.isCompleted ? "line-through text-slate-550" : "text-slate-200"}>
                        {h.name}
                      </span>
                    </button>
                    
                    <button 
                      onClick={() => handleDeleteHabit(h.id)}
                      className="text-slate-650 hover:text-red-400 transition cursor-pointer text-xs"
                      title="Delete Habit"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                ))}

                {habits.length === 0 && (
                  <p className="text-center py-4 text-xs text-slate-600 italic">No habits added. Create a habit below!</p>
                )}
              </div>

              {/* Add custom habit form */}
              <form onSubmit={handleAddCustomHabit} className="flex gap-2 border-t border-white/5 pt-6 mt-6">
                <input
                  type="text"
                  placeholder="e.g. Read 15 pages..."
                  value={customHabitName}
                  onChange={(e) => setCustomHabitName(e.target.value)}
                  className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-green-400"
                />
                <Button type="submit" size="sm" className="flex items-center gap-1">
                  <FaPlusCircle /> Add Habit
                </Button>
              </form>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
