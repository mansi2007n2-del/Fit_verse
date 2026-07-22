'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  FaFire, 
  FaTint, 
  FaWalking, 
  FaBed, 
  FaSmile, 
  FaPlus, 
  FaCalendarCheck, 
  FaRobot, 
  FaChevronRight, 
  FaUtensils, 
  FaTrophy, 
  FaDumbbell, 
  FaCheckCircle 
} from 'react-icons/fa';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import AnimatedRing from '@/components/ui/AnimatedRing';
import Modal from '@/components/ui/Modal';

export default function Dashboard() {
  const router = useRouter();
  const { 
    user, 
    profile, 
    waterLogged, 
    stepsLogged, 
    sleepLogged, 
    moodLogged, 
    foodLogs,
    streak, 
    xp, 
    level, 
    routines, 
    loggedWorkouts,
    activeChallengeIds,
    challenges,
    achievements,
    currentQuote,
    logWater,
    logSteps,
    logSleep,
    logMood,
    logFood
  } = useApp();

  const [isChartMounted, setIsChartMounted] = useState(false);
  const [activeModal, setActiveModal] = useState<'water' | 'steps' | 'sleep' | 'mood' | 'meal' | null>(null);

  // Modal log values
  const [tempWater, setTempWater] = useState(250);
  const [tempSteps, setTempSteps] = useState(2000);
  const [tempSleep, setTempSleep] = useState(8);
  const [tempMood, setTempMood] = useState('Energetic');

  // Meal Log values
  const [mealName, setMealName] = useState('');
  const [mealCals, setMealCals] = useState(450);
  const [mealProtein, setMealProtein] = useState(30);
  const [mealCarbs, setMealCarbs] = useState(45);
  const [mealFat, setMealFat] = useState(12);
  const [mealCat, setMealCat] = useState<'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'>('Lunch');

  useEffect(() => {
    setIsChartMounted(true);
  }, []);

  // Compute daily totals
  const totalCalsConsumed = foodLogs.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = foodLogs.reduce((sum, item) => sum + item.protein, 0);
  const totalCarbs = foodLogs.reduce((sum, item) => sum + item.carbs, 0);
  const totalFat = foodLogs.reduce((sum, item) => sum + item.fat, 0);

  const calGoal = profile?.dailyCalories || 2000;
  const pGoal = profile?.targetProtein || 120;
  const cGoal = profile?.targetCarbs || 200;
  const fGoal = profile?.targetFat || 65;
  const wGoal = profile?.waterGoal || 3000;

  // Chart data from mock history
  const chartData = [
    { name: 'Mon', calories: 1850, burn: 450 },
    { name: 'Tue', calories: 2100, burn: 600 },
    { name: 'Wed', calories: 1950, burn: 500 },
    { name: 'Thu', calories: 2200, burn: 700 },
    { name: 'Fri', calories: totalCalsConsumed || 1700, burn: 550 },
    { name: 'Sat', calories: 2050, burn: 400 },
    { name: 'Sun', calories: 1900, burn: 480 },
  ];

  const handleLogWater = () => {
    logWater(tempWater);
    setActiveModal(null);
  };

  const handleLogSteps = () => {
    logSteps(tempSteps);
    setActiveModal(null);
  };

  const handleLogSleep = () => {
    logSleep(tempSleep);
    setActiveModal(null);
  };

  const handleLogMood = () => {
    logMood(tempMood);
    setActiveModal(null);
  };

  const handleLogMeal = () => {
    if (!mealName) return;
    logFood(mealName, mealCals, mealProtein, mealCarbs, mealFat, mealCat);
    setMealName('');
    setActiveModal(null);
  };

  // Get active challenge details
  const activeChallenges = challenges.filter(c => activeChallengeIds.includes(c.id));

  // Default routine to show on Dashboard
  const todayRoutine = routines[0] || null;

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      {/* 1. Header Greeting & Streak Indicator */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">
            Welcome back, <span className="bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">{profile?.fullName || user?.displayName || 'Athlete'}</span>
          </h1>
          <p className="text-slate-450 text-xs mt-1.5 italic font-medium max-w-2xl">
            " {currentQuote} "
          </p>
        </div>

        {/* Streak & Level Tags */}
        <div className="flex items-center gap-3">
          <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-2xl flex items-center gap-2 shadow-inner">
            <FaFire className="text-orange-500 animate-pulse text-lg" />
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Streak</p>
              <p className="text-sm font-extrabold text-white leading-none mt-0.5">{streak} Days Active</p>
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-500 to-emerald-400 text-slate-950 px-4 py-2 rounded-2xl flex flex-col justify-center">
            <span className="text-[10px] font-extrabold uppercase tracking-wider">Level {level}</span>
            <span className="text-[9px] font-bold text-slate-800 uppercase tracking-widest">{xp} XP Total</span>
          </div>
        </div>
      </div>

      {/* 2. Ring Widgets Metrics Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calories Card */}
        <Card className="flex flex-col items-center justify-center p-6 text-center border-white/5 relative group" glow>
          <AnimatedRing 
            value={totalCalsConsumed} 
            max={calGoal} 
            size={120} 
            label={`${calGoal - totalCalsConsumed > 0 ? calGoal - totalCalsConsumed : 0}`} 
            subLabel="kcal left" 
          />
          <div className="mt-4">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Calories Consumed</p>
            <p className="text-sm font-extrabold text-white mt-0.5">{totalCalsConsumed} / {calGoal} kcal</p>
          </div>
        </Card>

        {/* Macros Breakdown */}
        <Card className="p-6 border-white/5 flex flex-col justify-between" glow>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Macro Distribution</h4>
            <div className="flex flex-col gap-3">
              {/* Protein Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-350">Protein (g)</span>
                  <span className="text-white font-bold">{totalProtein}g / {pGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="bg-green-400 h-full rounded-full" style={{ width: `${Math.min((totalProtein / pGoal) * 100, 100)}%` }} />
                </div>
              </div>
              {/* Carbs Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-350">Carbohydrates</span>
                  <span className="text-white font-bold">{totalCarbs}g / {cGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="bg-teal-400 h-full rounded-full" style={{ width: `${Math.min((totalCarbs / cGoal) * 100, 100)}%` }} />
                </div>
              </div>
              {/* Fats Bar */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-350">Fats</span>
                  <span className="text-white font-bold">{totalFat}g / {fGoal}g</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="bg-yellow-400 h-full rounded-full" style={{ width: `${Math.min((totalFat / fGoal) * 100, 100)}%` }} />
                </div>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setActiveModal('meal')} 
            className="w-full mt-4 bg-white/5 border border-white/5 rounded-xl py-2 text-xs font-bold text-green-400 hover:bg-green-400 hover:text-slate-950 transition cursor-pointer flex items-center justify-center gap-1.5"
          >
            <FaPlus size={10} /> Log Meal
          </button>
        </Card>

        {/* Water Track Card */}
        <Card className="flex flex-col items-center justify-center p-6 text-center border-white/5" glow>
          <AnimatedRing 
            value={waterLogged} 
            max={wGoal} 
            size={120} 
            primaryColor="#00BFA5"
            label={`${(waterLogged / 1000).toFixed(1)}L`} 
            subLabel={`Goal ${(wGoal / 1000).toFixed(1)}L`}
          />
          <div className="mt-4 w-full">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Water Logged</p>
            <button 
              onClick={() => setActiveModal('water')}
              className="mt-2.5 mx-auto bg-teal-500/10 border border-teal-500/20 text-teal-400 font-bold px-4 py-1.5 rounded-xl text-xs hover:bg-teal-400 hover:text-slate-950 transition flex items-center gap-1.5 cursor-pointer"
            >
              <FaTint /> + 250ml
            </button>
          </div>
        </Card>

        {/* Steps Track Card */}
        <Card className="flex flex-col items-center justify-center p-6 text-center border-white/5" glow>
          <AnimatedRing 
            value={stepsLogged} 
            max={10000} 
            size={120} 
            primaryColor="#FFD600"
            label={`${stepsLogged}`} 
            subLabel="Steps"
          />
          <div className="mt-4 w-full">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Steps Walked</p>
            <button 
              onClick={() => setActiveModal('steps')}
              className="mt-2.5 mx-auto bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 font-bold px-4 py-1.5 rounded-xl text-xs hover:bg-yellow-400 hover:text-slate-950 transition flex items-center gap-1.5 cursor-pointer"
            >
              <FaWalking /> + Add Steps
            </button>
          </div>
        </Card>
      </div>

      {/* 3. Main Dashboard Panels split */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Side: Today's scheduled workout & AI Quick helper */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Today's Workout Routine Card */}
          <Card className="p-6 border-white/5 flex flex-col justify-between" glow>
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] bg-green-500/20 text-green-400 font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Today's Routine</span>
                  <h3 className="text-xl font-bold text-white mt-1.5">{todayRoutine ? todayRoutine.name : 'No Scheduled Routine'}</h3>
                  <p className="text-xs text-slate-450 mt-1">{todayRoutine ? todayRoutine.description : 'Create a routine to start tracking your compound volume loads.'}</p>
                </div>
                <FaCalendarCheck className="text-green-400 text-2xl" />
              </div>
              
              {todayRoutine && (
                <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5 flex flex-col gap-2.5">
                  {todayRoutine.exercises.map((ex, index) => {
                    return (
                      <div key={index} className="flex justify-between text-xs font-semibold text-slate-350 border-b border-white/5 pb-2 last:border-0 last:pb-0">
                        <span>{ex.exerciseId.replace(/-/g, ' ')}</span>
                        <span className="text-slate-500">{ex.sets} sets × {ex.reps} reps ({ex.weightKg}kg)</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex gap-4 mt-6">
              <Link href="/workout-planner" className="flex-1 cursor-pointer">
                <Button className="w-full flex items-center justify-center gap-2">
                  <FaDumbbell size={14} /> Start Active Session
                </Button>
              </Link>
              <Link href="/workout-library" className="flex-1 cursor-pointer">
                <Button variant="outline" className="w-full">
                  Exercise Database
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recharts Progress Chart Card */}
          <Card className="p-6 border-white/5 min-h-[300px] flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-450">Metabolic Energy Balance</h4>
              <span className="text-xs text-slate-450 font-bold">Weekly Performance</span>
            </div>
            
            <div className="h-60 w-full relative">
              {isChartMounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00E676" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#00E676" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorBurn" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00BFA5" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#00BFA5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.05)', borderRadius: '10px' }} />
                    <Area type="monotone" dataKey="calories" stroke="#00E676" strokeWidth={2} fillOpacity={1} fill="url(#colorCal)" name="Intake (kcal)" />
                    <Area type="monotone" dataKey="burn" stroke="#00BFA5" strokeWidth={2} fillOpacity={1} fill="url(#colorBurn)" name="Burned (kcal)" />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-500 text-xs">Loading Recharts curve...</div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Side: Active Challenges, Sleep, Mood, Recent logs */}
        <div className="flex flex-col gap-6">
          {/* Sleep & Mood Panel */}
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Sleep & Mood Logs</h4>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setActiveModal('sleep')} 
                className="bg-white/5 border border-white/5 p-3.5 rounded-xl text-left hover:bg-white/10 transition cursor-pointer"
              >
                <div className="flex justify-between items-center text-teal-400">
                  <FaBed size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-400/20 px-1.5 py-0.5 rounded">Log</span>
                </div>
                <p className="text-lg font-black text-white mt-2">{sleepLogged ? `${sleepLogged} hrs` : 'No Log'}</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Sleep logged</p>
              </button>

              <button 
                onClick={() => setActiveModal('mood')} 
                className="bg-white/5 border border-white/5 p-3.5 rounded-xl text-left hover:bg-white/10 transition cursor-pointer"
              >
                <div className="flex justify-between items-center text-green-400">
                  <FaSmile size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-green-400/20 px-1.5 py-0.5 rounded">Log</span>
                </div>
                <p className="text-lg font-black text-white mt-2">{moodLogged || 'Log Mood'}</p>
                <p className="text-[9px] text-slate-500 font-bold uppercase mt-0.5">Today's vibe</p>
              </button>
            </div>
          </Card>

          {/* AI Coach Floating Link */}
          <Card className="p-5 border-white/5 bg-gradient-to-r from-indigo-950/40 to-slate-900/60 relative overflow-hidden" glow>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-green-400 text-slate-950 flex items-center justify-center text-lg">
                <FaRobot />
              </div>
              <div className="min-w-0 flex-1">
                <h5 className="text-sm font-bold text-white">Ask your Coach AI</h5>
                <p className="text-xs text-slate-450 truncate">Form issues? Meal targets? Query now.</p>
              </div>
              <Link href="/ai-coach" className="text-green-450 hover:text-green-400 cursor-pointer">
                <FaChevronRight />
              </Link>
            </div>
          </Card>

          {/* Active Challenges List */}
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Current Challenges</h4>
              <Link href="/challenges" className="text-[10px] text-green-400 font-bold uppercase tracking-wider cursor-pointer">All</Link>
            </div>
            
            <div className="flex flex-col gap-3">
              {activeChallenges.length > 0 ? (
                activeChallenges.map((ch) => (
                  <div key={ch.id} className="bg-white/5 border border-white/5 rounded-xl p-3.5 flex justify-between items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{ch.title}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{ch.description}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[9px] bg-yellow-500/20 text-yellow-400 font-bold px-1.5 py-0.5 rounded uppercase">
                        +{ch.xpReward} XP
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-xs text-slate-650 font-semibold">No active challenges. Join one in the challenges tab!</div>
              )}
            </div>
          </Card>

          {/* Recent Activity Logs */}
          <Card className="p-6 border-white/5 flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Activity</h4>
            <div className="flex flex-col gap-3">
              {loggedWorkouts.slice(0, 2).map((log) => (
                <div key={log.id} className="flex gap-3 text-xs border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                  <FaCheckCircle className="text-green-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Completed {log.name}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{log.date} • {log.durationMinutes} mins</p>
                  </div>
                </div>
              ))}
              {loggedWorkouts.length === 0 && (
                <div className="text-center py-4 text-xs text-slate-650 font-semibold">No workouts logged yet. Start training today!</div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* ================================================== */}
      {/* 4. MODALS FOR LOGGING DATA */}
      {/* ================================================== */}
      
      {/* Water Modal */}
      <Modal isOpen={activeModal === 'water'} onClose={() => setActiveModal(null)} title="Log Water Intake">
        <div className="flex flex-col items-center gap-6 py-4">
          <div className="w-20 h-28 border-4 border-teal-400 rounded-b-2xl rounded-t-lg relative overflow-hidden flex flex-col justify-end bg-slate-950 shadow-lg shadow-teal-500/20">
            <div className="bg-teal-400/40 w-full animate-pulse transition-all duration-500" style={{ height: `${Math.min((waterLogged / wGoal) * 100, 100)}%` }} />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-black text-sm z-10">{waterLogged}ml</span>
          </div>

          <div className="w-full">
            <label className="block text-xs font-bold uppercase text-slate-450 mb-2">Water Volume (ml)</label>
            <div className="grid grid-cols-3 gap-2">
              {[250, 500, 750].map((ml) => (
                <button
                  key={ml}
                  onClick={() => setTempWater(ml)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    tempWater === ml ? "bg-teal-500/25 border-teal-400 text-teal-450" : "bg-slate-950 border-white/10 text-slate-400"
                  }`}
                >
                  {ml} ml
                </button>
              ))}
            </div>
          </div>
          <Button onClick={handleLogWater} variant="success" className="w-full mt-2">Add Water Log</Button>
        </div>
      </Modal>

      {/* Steps Modal */}
      <Modal isOpen={activeModal === 'steps'} onClose={() => setActiveModal(null)} title="Log Daily Steps">
        <div className="flex flex-col gap-4 py-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Steps Counted</label>
            <input 
              type="number" 
              value={tempSteps} 
              onChange={(e) => setTempSteps(parseInt(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
            />
          </div>
          <Button onClick={handleLogSteps} className="w-full mt-2">Log Steps</Button>
        </div>
      </Modal>

      {/* Sleep Modal */}
      <Modal isOpen={activeModal === 'sleep'} onClose={() => setActiveModal(null)} title="Log Sleep Hours">
        <div className="flex flex-col gap-4 py-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Hours Slept</label>
            <input 
              type="number" 
              step="0.5"
              value={tempSleep} 
              onChange={(e) => setTempSleep(parseFloat(e.target.value) || 0)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
            />
          </div>
          <Button onClick={handleLogSleep} className="w-full mt-2">Log Sleep</Button>
        </div>
      </Modal>

      {/* Mood Modal */}
      <Modal isOpen={activeModal === 'mood'} onClose={() => setActiveModal(null)} title="Check In Today's Mood">
        <div className="flex flex-col gap-4 py-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-450 mb-2">How are you feeling?</label>
            <div className="grid grid-cols-2 gap-2">
              {['Energetic', 'Fatigued', 'Sore', 'Focused', 'Relaxed', 'Stressed'].map((mood) => (
                <button
                  key={mood}
                  onClick={() => setTempMood(mood)}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    tempMood === mood ? "bg-green-500/25 border-green-400 text-green-455" : "bg-slate-950 border-white/10 text-slate-400"
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>
          <Button onClick={handleLogMood} className="w-full mt-2">Log Vibe Check</Button>
        </div>
      </Modal>

      {/* Meal Modal */}
      <Modal isOpen={activeModal === 'meal'} onClose={() => setActiveModal(null)} title="Log Food Entry">
        <div className="flex flex-col gap-4 py-2">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Food / Meal Name</label>
            <input 
              type="text" 
              placeholder="e.g. Scrambled Eggs & Toast"
              value={mealName}
              onChange={(e) => setMealName(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white focus:border-green-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Meal Category</label>
              <select
                value={mealCat}
                onChange={(e: any) => setMealCat(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-400 cursor-pointer"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snacks">Snacks</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Calories (kcal)</label>
              <input 
                type="number"
                value={mealCals}
                onChange={(e) => setMealCals(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white focus:border-green-400"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Protein (g)</label>
              <input 
                type="number"
                value={mealProtein}
                onChange={(e) => setMealProtein(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none text-white focus:border-green-400"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Carbs (g)</label>
              <input 
                type="number"
                value={mealCarbs}
                onChange={(e) => setMealCarbs(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none text-white focus:border-green-400"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Fats (g)</label>
              <input 
                type="number"
                value={mealFat}
                onChange={(e) => setMealFat(parseInt(e.target.value) || 0)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-3 py-2 text-xs focus:outline-none text-white focus:border-green-400"
              />
            </div>
          </div>

          {/* Barcode scanner placeholder */}
          <div className="text-center border border-dashed border-white/10 p-4 rounded-xl text-slate-500 text-[10px] font-bold flex items-center justify-center gap-1">
            📷 SCAN BARCODE (Real integration placeholder)
          </div>

          <Button onClick={handleLogMeal} variant="success" className="w-full mt-2">Log Food Item</Button>
        </div>
      </Modal>
    </div>
  );
}
