'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCalendarAlt, 
  FaDumbbell, 
  FaPlay, 
  FaClock, 
  FaSave, 
  FaTimes, 
  FaTrashAlt, 
  FaCopy, 
  FaPlusCircle, 
  FaCheck, 
  FaHourglassHalf, 
  FaWeightHanging 
} from 'react-icons/fa';
import { useApp, LoggedWorkout } from '@/context/AppContext';
import { EXERCISES, WorkoutRoutine } from '@/services/mockData';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import AnimatedRing from '@/components/ui/AnimatedRing';

export default function WorkoutPlanner() {
  const { 
    routines, 
    addCustomRoutine, 
    logWorkoutSession, 
    loggedWorkouts, 
    addXP 
  } = useApp();

  // Active workout states
  const [activeSession, setActiveSession] = useState<WorkoutRoutine | null>(null);
  const [sessionTimer, setSessionTimer] = useState(0);
  const [sessionExercises, setSessionExercises] = useState<{
    exerciseId: string;
    sets: {
      reps: number;
      weight: number;
      rpe?: number;
      type: 'Warmup' | 'Working' | 'Drop' | 'Failure';
      isCompleted: boolean;
    }[];
  }[]>([]);
  const [notes, setNotes] = useState('');

  // Active rest timer states
  const [restDuration, setRestDuration] = useState(90);
  const [restTimeLeft, setRestTimeLeft] = useState(0);
  const [isRestTimerActive, setIsRestTimerActive] = useState(false);

  // New Routine builder state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newRoutineName, setNewRoutineName] = useState('');
  const [newRoutineDesc, setNewRoutineDesc] = useState('');
  const [newRoutineLevel, setNewRoutineLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [newRoutineExercises, setNewRoutineExercises] = useState<{
    exerciseId: string;
    sets: number;
    reps: number;
    restSeconds: number;
    weightKg: number;
  }[]>([]);

  // Timer intervals
  const sessionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const restTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sound generator using Web Audio API (procedural count alerts)
  const playBeep = (freq = 800, dur = 0.15) => {
    if (typeof window === 'undefined') return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {
      console.log('Web Audio disabled or blocked:', e);
    }
  };

  // Workout Session Timer
  useEffect(() => {
    if (activeSession) {
      sessionTimerRef.current = setInterval(() => {
        setSessionTimer(prev => prev + 1);
      }, 1000);
    } else {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
      setSessionTimer(0);
    }
    return () => {
      if (sessionTimerRef.current) clearInterval(sessionTimerRef.current);
    };
  }, [activeSession]);

  // Rest Timer countdown
  useEffect(() => {
    if (isRestTimerActive && restTimeLeft > 0) {
      restTimerRef.current = setInterval(() => {
        setRestTimeLeft(prev => {
          if (prev <= 1) {
            setIsRestTimerActive(false);
            playBeep(1200, 0.4); // End alert
            return 0;
          }
          if (prev <= 4) {
            playBeep(600, 0.08); // Tick warning
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    }
    return () => {
      if (restTimerRef.current) clearInterval(restTimerRef.current);
    };
  }, [isRestTimerActive, restTimeLeft]);

  // Format seconds to MM:SS
  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Start active training
  const handleStartWorkout = (routine: WorkoutRoutine) => {
    setActiveSession(routine);
    setNotes('');
    
    // Prepare logs structures from routine details
    const exercisesPrep = routine.exercises.map(ex => ({
      exerciseId: ex.exerciseId,
      sets: Array.from({ length: ex.sets }).map((_, i) => ({
        reps: ex.reps,
        weight: ex.weightKg,
        rpe: 8,
        type: (i === 0 ? 'Warmup' : 'Working') as 'Warmup' | 'Working' | 'Drop' | 'Failure',
        isCompleted: false
      }))
    }));
    
    setSessionExercises(exercisesPrep);
  };

  // Check off set row
  const toggleSetComplete = (exIdx: number, setIdx: number) => {
    const updated = [...sessionExercises];
    const isNowDone = !updated[exIdx].sets[setIdx].isCompleted;
    updated[exIdx].sets[setIdx].isCompleted = isNowDone;
    setSessionExercises(updated);

    // Fire auto rest countdown on check on
    if (isNowDone) {
      // Find routine rest time
      const targetExId = updated[exIdx].exerciseId;
      const routineMatch = activeSession?.exercises.find(e => e.exerciseId === targetExId);
      const rest = routineMatch?.restSeconds || 90;
      
      setRestDuration(rest);
      setRestTimeLeft(rest);
      setIsRestTimerActive(true);
      playBeep(900, 0.1);
    }
  };

  // Duplicate Routine helper
  const handleDuplicateRoutine = (routine: WorkoutRoutine) => {
    addCustomRoutine({
      name: `${routine.name} (Copy)`,
      description: routine.description,
      exercises: routine.exercises,
      durationMinutes: routine.durationMinutes,
      level: routine.level
    });
  };

  // Save/log final results
  const handleSaveWorkout = () => {
    if (!activeSession) return;
    
    const minutes = Math.round(sessionTimer / 60) || 1;
    logWorkoutSession({
      name: activeSession.name,
      routineId: activeSession.id,
      durationMinutes: minutes,
      exercises: sessionExercises,
      notes
    });

    setActiveSession(null);
  };

  // Add custom set row
  const addSetToExercise = (exIdx: number) => {
    const updated = [...sessionExercises];
    const lastSet = updated[exIdx].sets[updated[exIdx].sets.length - 1] || { reps: 10, weight: 20, type: 'Working' };
    updated[exIdx].sets.push({
      reps: lastSet.reps,
      weight: lastSet.weight,
      rpe: 8,
      type: 'Working',
      isCompleted: false
    });
    setSessionExercises(updated);
  };

  // Delete dynamic set
  const removeSetFromExercise = (exIdx: number, setIdx: number) => {
    const updated = [...sessionExercises];
    updated[exIdx].sets.splice(setIdx, 1);
    setSessionExercises(updated);
  };

  // Epley 1RM Estimate Calculator Formula: weight * (1 + reps/30)
  const calculate1RM = (weight: number, reps: number) => {
    if (reps <= 0 || weight <= 0) return 0;
    if (reps === 1) return weight;
    return Math.round(weight * (1 + reps / 30));
  };

  // Add exercise to new custom routine creator
  const addExerciseToNewRoutine = (exId: string) => {
    setNewRoutineExercises([
      ...newRoutineExercises,
      { exerciseId: exId, sets: 3, reps: 10, restSeconds: 90, weightKg: 20 }
    ]);
  };

  // Submit routine creation
  const handleCreateRoutine = () => {
    if (!newRoutineName) return;
    addCustomRoutine({
      name: newRoutineName,
      description: newRoutineDesc || 'Custom routine',
      exercises: newRoutineExercises,
      durationMinutes: newRoutineExercises.length * 12,
      level: newRoutineLevel
    });

    setNewRoutineName('');
    setNewRoutineDesc('');
    setNewRoutineExercises([]);
    setIsCreateModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white tracking-wide">Workout Planner</h1>
          <p className="text-slate-450 text-xs mt-1.5 font-medium">Build routines, log active compound loads, and hit personal records.</p>
        </div>
        {!activeSession && (
          <Button onClick={() => setIsCreateModalOpen(true)} className="flex items-center gap-1.5">
            <FaPlusCircle /> Create Routine
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* ================================================== */}
        {/* ACTIVE WORKOUT SESSION INTERFACE */}
        {/* ================================================== */}
        {activeSession ? (
          <motion.div
            key="active-session"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid lg:grid-cols-3 gap-6"
          >
            {/* Exercises Lists Column */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              <Card className="p-6 border-green-500/20" glow>
                <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-6">
                  <div>
                    <span className="text-[10px] bg-red-500/20 text-red-400 font-extrabold px-2 py-0.5 rounded uppercase">Active Gym Session</span>
                    <h3 className="text-xl font-bold text-white mt-1">{activeSession.name}</h3>
                  </div>
                  
                  {/* Timer */}
                  <div className="flex items-center gap-2 bg-slate-950 px-4 py-2 border border-white/5 rounded-xl font-mono text-green-400 font-extrabold text-lg">
                    <FaClock className="animate-spin text-sm" />
                    <span>{formatTime(sessionTimer)}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {sessionExercises.map((ex, exIdx) => {
                    const exerciseInfo = EXERCISES.find(e => e.id === ex.exerciseId);
                    return (
                      <div key={ex.exerciseId} className="bg-slate-950/60 p-4 border border-white/5 rounded-xl">
                        <div className="flex justify-between items-center mb-3">
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider">{exerciseInfo?.name || ex.exerciseId.replace(/-/g, ' ')}</h4>
                          <span className="text-[10px] text-slate-500 font-bold uppercase">{exerciseInfo?.category} • {exerciseInfo?.equipment}</span>
                        </div>

                        {/* Set logs rows header */}
                        <div className="grid grid-cols-6 gap-2 text-center text-[10px] font-bold text-slate-550 mb-2 uppercase tracking-widest">
                          <span>Set</span>
                          <span>Type</span>
                          <span>Weight (kg)</span>
                          <span>Reps</span>
                          <span>Est 1RM</span>
                          <span>Done</span>
                        </div>

                        {/* Set rows */}
                        <div className="flex flex-col gap-2">
                          {ex.sets.map((set, setIdx) => (
                            <div key={setIdx} className={`grid grid-cols-6 gap-2 items-center text-center p-1 rounded-lg transition ${set.isCompleted ? "bg-green-500/5" : ""}`}>
                              <span className="text-xs text-slate-400 font-bold">{setIdx + 1}</span>
                              <select
                                value={set.type}
                                onChange={(e: any) => {
                                  const updated = [...sessionExercises];
                                  updated[exIdx].sets[setIdx].type = e.target.value;
                                  setSessionExercises(updated);
                                }}
                                className="bg-slate-900 border border-white/5 text-[10px] text-white rounded-lg py-1 px-1.5 focus:outline-none cursor-pointer"
                              >
                                <option value="Warmup">Warm</option>
                                <option value="Working">Work</option>
                                <option value="Drop">Drop</option>
                                <option value="Failure">Fail</option>
                              </select>
                              <input
                                type="number"
                                value={set.weight}
                                onChange={(e) => {
                                  const updated = [...sessionExercises];
                                  updated[exIdx].sets[setIdx].weight = parseFloat(e.target.value) || 0;
                                  setSessionExercises(updated);
                                }}
                                className="bg-slate-900 border border-white/5 text-center text-xs text-white rounded-lg py-1 focus:outline-none"
                              />
                              <input
                                type="number"
                                value={set.reps}
                                onChange={(e) => {
                                  const updated = [...sessionExercises];
                                  updated[exIdx].sets[setIdx].reps = parseInt(e.target.value) || 0;
                                  setSessionExercises(updated);
                                }}
                                className="bg-slate-900 border border-white/5 text-center text-xs text-white rounded-lg py-1 focus:outline-none"
                              />
                              <span className="text-xs text-slate-500 font-extrabold font-mono">
                                {calculate1RM(set.weight, set.reps)}kg
                              </span>
                              <button
                                onClick={() => toggleSetComplete(exIdx, setIdx)}
                                className={`w-6 h-6 rounded-lg mx-auto flex items-center justify-center border transition cursor-pointer ${
                                  set.isCompleted 
                                    ? "bg-green-500 border-green-500 text-slate-950" 
                                    : "border-white/10 hover:border-green-400 text-slate-600 hover:text-green-400"
                                }`}
                              >
                                <FaCheck size={10} />
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Controls to add set */}
                        <div className="flex gap-2 justify-end mt-4">
                          <button
                            onClick={() => addSetToExercise(exIdx)}
                            className="text-[10px] bg-white/5 hover:bg-white/10 text-white font-bold px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-1 cursor-pointer"
                          >
                            <FaPlusCircle /> Add Set
                          </button>
                          {ex.sets.length > 1 && (
                            <button
                              onClick={() => removeSetFromExercise(exIdx, ex.sets.length - 1)}
                              className="text-[10px] text-red-400 hover:text-red-300 font-bold px-2 py-1.5 flex items-center gap-1 cursor-pointer"
                            >
                              <FaTrashAlt /> Delete Last Set
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Session Notes input */}
                <div className="mt-6 border-t border-white/5 pt-6">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Workout Notes</label>
                  <textarea
                    placeholder="Record reps details, how did you feel, pre-workout stats..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-green-400 resize-none h-20"
                  />
                </div>

                <div className="flex gap-4 mt-6">
                  <Button variant="success" onClick={handleSaveWorkout} className="flex-1 flex items-center justify-center gap-2 py-3">
                    <FaSave /> Log & Save Workout
                  </Button>
                  <Button variant="outline" onClick={() => setActiveSession(null)} className="text-red-400 border-red-500/20 hover:bg-red-550/10">
                    Discard
                  </Button>
                </div>
              </Card>
            </div>

            {/* Rest Timer Sidebar Column */}
            <div className="flex flex-col gap-6">
              <Card className="p-6 border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden" glow>
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 blur-2xl rounded-full" />
                
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-1.5">
                  <FaHourglassHalf className={isRestTimerActive ? "animate-spin" : ""} /> Rest Interval Timer
                </h4>

                <AnimatedRing
                  value={restTimeLeft}
                  max={restDuration}
                  size={160}
                  strokeWidth={12}
                  primaryColor="#00BFA5"
                  label={formatTime(restTimeLeft)}
                  subLabel="Seconds Left"
                />

                <div className="mt-6 flex flex-col gap-3 w-full">
                  <div className="grid grid-cols-3 gap-2">
                    {[60, 90, 120].map((t) => (
                      <button
                        key={t}
                        onClick={() => {
                          setRestDuration(t);
                          setRestTimeLeft(t);
                          setIsRestTimerActive(true);
                          playBeep(900, 0.1);
                        }}
                        className="py-2 text-xs font-bold border border-white/5 hover:border-teal-400 bg-slate-950 rounded-xl text-slate-350 hover:text-teal-400 transition cursor-pointer"
                      >
                        {t}s
                      </button>
                    ))}
                  </div>

                  {isRestTimerActive ? (
                    <Button 
                      variant="outline" 
                      onClick={() => setIsRestTimerActive(false)}
                      className="w-full text-xs font-semibold py-2.5"
                    >
                      Pause Countdown
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => setIsRestTimerActive(true)}
                      disabled={restTimeLeft <= 0}
                      className="w-full text-xs font-semibold py-2.5"
                    >
                      Resume Rest
                    </Button>
                  )}
                </div>
              </Card>

              {/* Weight calculation helper */}
              <Card className="p-6 border-white/5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                  <FaWeightHanging className="text-green-400" /> Epley 1RM Formula
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Estimates your maximal lift weight capacity:
                </p>
                <code className="block text-[10px] bg-slate-950/60 p-3 rounded-lg border border-white/5 text-green-300 font-mono mt-3 leading-relaxed">
                  1RM = Weight × (1 + Reps/30)
                </code>
              </Card>
            </div>
          </motion.div>
        ) : (
          /* ================================================== */
          {/* ROUTINES TEMPLATE LIST DIRECTORY */}
          {/* ================================================== */}
          <motion.div
            key="routines-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {routines.map((routine) => (
              <Card key={routine.id} className="p-6 border-white/5 flex flex-col justify-between" hoverEffect>
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                        routine.level === 'Beginner' 
                          ? 'bg-green-500/20 text-green-400' 
                          : routine.level === 'Intermediate' 
                            ? 'bg-yellow-500/20 text-yellow-400' 
                            : 'bg-red-500/20 text-red-400'
                      }`}>
                        {routine.level}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-2 leading-tight">{routine.name}</h3>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-450 leading-relaxed mb-4">{routine.description}</p>
                  
                  <div className="bg-slate-950/40 rounded-xl p-3 border border-white/5 flex flex-col gap-1.5 mb-6 text-xs text-slate-400">
                    <p className="flex justify-between font-medium">
                      <span>⏱️ Est Duration:</span>
                      <span className="text-white font-bold">{routine.durationMinutes} mins</span>
                    </p>
                    <p className="flex justify-between font-medium">
                      <span>🏋️ Movements:</span>
                      <span className="text-white font-bold">{routine.exercises.length} Exercises</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-white/5">
                  <Button onClick={() => handleStartWorkout(routine)} className="flex-1 flex items-center justify-center gap-1.5 py-2">
                    <FaPlay size={10} /> Start Session
                  </Button>
                  <button 
                    onClick={() => handleDuplicateRoutine(routine)}
                    className="p-2.5 rounded-xl border border-white/10 hover:border-green-400 text-slate-450 hover:text-green-400 transition cursor-pointer"
                    title="Duplicate Routine"
                  >
                    <FaCopy size={12} />
                  </button>
                </div>
              </Card>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================== */}
      {/* CREATE ROUTINE MODAL OVERLAY */}
      {/* ================================================== */}
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create Custom Routine" size="lg">
        <div className="flex flex-col gap-5 py-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Routine Name</label>
              <input
                type="text"
                placeholder="e.g. Hypertrophy Pull Split"
                value={newRoutineName}
                onChange={(e) => setNewRoutineName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-450 mb-1.5">Difficulty Level</label>
              <select
                value={newRoutineLevel}
                onChange={(e: any) => setNewRoutineLevel(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-400 cursor-pointer"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-455 mb-1.5">Description</label>
            <input
              type="text"
              placeholder="e.g. Focus on back width and rear delts recovery."
              value={newRoutineDesc}
              onChange={(e) => setNewRoutineDesc(e.target.value)}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-green-400"
            />
          </div>

          <div className="border-t border-white/5 pt-4">
            <label className="block text-xs font-bold uppercase text-slate-455 mb-3">Add Exercises to Routine</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-32 overflow-y-auto custom-scrollbar bg-slate-950/60 p-3 rounded-xl border border-white/5 mb-4">
              {EXERCISES.map((ex) => {
                const addedCount = newRoutineExercises.filter(e => e.exerciseId === ex.id).length;
                return (
                  <button
                    key={ex.id}
                    onClick={() => addExerciseToNewRoutine(ex.id)}
                    className="p-2 border border-white/5 hover:border-green-400 bg-slate-900 rounded-lg text-slate-400 hover:text-green-400 text-[10px] font-bold text-left flex justify-between items-center cursor-pointer truncate"
                  >
                    <span className="truncate">{ex.name}</span>
                    {addedCount > 0 && <span className="bg-green-400 text-slate-950 rounded-full px-1.5 font-black">{addedCount}</span>}
                  </button>
                );
              })}
            </div>

            {/* Config exercises table */}
            {newRoutineExercises.length > 0 && (
              <div className="flex flex-col gap-2.5 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                {newRoutineExercises.map((item, index) => {
                  const exDetails = EXERCISES.find(e => e.id === item.exerciseId);
                  return (
                    <div key={index} className="grid grid-cols-12 gap-2 items-center bg-slate-950 p-2.5 border border-white/5 rounded-xl text-xs">
                      <span className="col-span-4 font-bold text-white truncate">{exDetails?.name}</span>
                      
                      <div className="col-span-2 text-center">
                        <label className="block text-[8px] text-slate-500 font-bold uppercase">Sets</label>
                        <input
                          type="number"
                          value={item.sets}
                          onChange={(e) => {
                            const updated = [...newRoutineExercises];
                            updated[index].sets = parseInt(e.target.value) || 0;
                            setNewRoutineExercises(updated);
                          }}
                          className="bg-slate-900 w-full text-center border border-white/5 rounded py-0.5"
                        />
                      </div>

                      <div className="col-span-2 text-center">
                        <label className="block text-[8px] text-slate-500 font-bold uppercase">Reps</label>
                        <input
                          type="number"
                          value={item.reps}
                          onChange={(e) => {
                            const updated = [...newRoutineExercises];
                            updated[index].reps = parseInt(e.target.value) || 0;
                            setNewRoutineExercises(updated);
                          }}
                          className="bg-slate-900 w-full text-center border border-white/5 rounded py-0.5"
                        />
                      </div>

                      <div className="col-span-2 text-center">
                        <label className="block text-[8px] text-slate-500 font-bold uppercase">Weight</label>
                        <input
                          type="number"
                          value={item.weightKg}
                          onChange={(e) => {
                            const updated = [...newRoutineExercises];
                            updated[index].weightKg = parseFloat(e.target.value) || 0;
                            setNewRoutineExercises(updated);
                          }}
                          className="bg-slate-900 w-full text-center border border-white/5 rounded py-0.5"
                        />
                      </div>

                      <button
                        onClick={() => {
                          const updated = [...newRoutineExercises];
                          updated.splice(index, 1);
                          setNewRoutineExercises(updated);
                        }}
                        className="col-span-2 text-red-400 hover:text-red-300 font-bold text-center mt-2.5 cursor-pointer"
                      >
                        <FaTrashAlt />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <Button 
            onClick={handleCreateRoutine} 
            disabled={newRoutineExercises.length === 0 || !newRoutineName}
            className="w-full mt-4"
          >
            Save Custom Routine
          </Button>
        </div>
      </Modal>
    </div>
  );
}
