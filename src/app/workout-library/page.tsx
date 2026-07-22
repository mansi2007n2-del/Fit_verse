'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaFilter, FaInfoCircle, FaDumbbell, FaExclamationTriangle, FaLightbulb } from 'react-icons/fa';
import { EXERCISES, Exercise } from '@/services/mockData';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';

export default function WorkoutLibrary() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('All');
  const [activeExerciseDetail, setActiveExerciseDetail] = useState<Exercise | null>(null);

  const categories = ['All', 'Chest', 'Back', 'Legs', 'Shoulders', 'Biceps', 'Triceps', 'Core', 'HIIT'];
  const equipmentTypes = ['All', 'Barbell', 'Dumbbell', 'Cable', 'Bodyweight'];

  // Filtering logs
  const filteredExercises = EXERCISES.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase()) || 
                          ex.musclesWorked.some(m => m.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;
    const matchesEquipment = selectedEquipment === 'All' || ex.equipment === selectedEquipment;
    
    return matchesSearch && matchesCategory && matchesEquipment;
  });

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Exercise Database</h1>
        <p className="text-slate-450 text-xs mt-1.5 font-medium">Browse detailed movements mechanics, tips, and adjustments.</p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 bg-slate-900/40 p-4 border border-white/5 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div className="relative flex-1">
          <FaSearch className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
          <input
            type="text"
            placeholder="Search exercises or target muscle..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-green-400"
          />
        </div>

        {/* Equipment Filter */}
        <div className="relative w-full md:w-48">
          <FaFilter className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
          <select
            value={selectedEquipment}
            onChange={(e) => setSelectedEquipment(e.target.value)}
            className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-green-400 cursor-pointer appearance-none"
          >
            {equipmentTypes.map(eq => (
              <option key={eq} value={eq}>{eq === 'All' ? 'All Equipment' : eq}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`py-2 px-4 rounded-xl text-xs font-bold border transition shrink-0 cursor-pointer ${
              selectedCategory === cat 
                ? "bg-green-500/20 border-green-400 text-green-400" 
                : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Exercise Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredExercises.map((ex) => (
          <Card key={ex.id} className="p-5 border-white/5 flex flex-col justify-between" hoverEffect>
            <div>
              {/* Dynamic Gradient Header instead of image placeholder */}
              <div 
                className="w-full h-32 rounded-xl mb-4 relative overflow-hidden flex items-center justify-center border border-white/5"
                style={{ background: ex.imagePlaceholder }}
              >
                <FaDumbbell className="text-white/25 text-3xl animate-pulse" />
              </div>

              <div className="flex justify-between items-start">
                <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                  ex.difficulty === 'Beginner' 
                    ? 'bg-green-500/20 text-green-400' 
                    : ex.difficulty === 'Intermediate' 
                      ? 'bg-yellow-500/20 text-yellow-400' 
                      : 'bg-red-500/20 text-red-400'
                }`}>
                  {ex.difficulty}
                </span>
                <span className="text-[9px] text-slate-500 font-bold uppercase">{ex.equipment}</span>
              </div>
              
              <h3 className="text-base font-bold text-white mt-2 leading-tight">{ex.name}</h3>
              <p className="text-[10px] text-slate-400 font-semibold mt-1">Muscle focus: <span className="text-slate-300">{ex.category}</span></p>
              
              <div className="flex flex-wrap gap-1 mt-3">
                {ex.musclesWorked.slice(0, 2).map((m, idx) => (
                  <span key={idx} className="text-[8px] bg-white/5 border border-white/5 text-slate-400 px-1.5 py-0.5 rounded-md font-medium">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <Button 
              onClick={() => setActiveExerciseDetail(ex)} 
              variant="outline" 
              className="w-full mt-5 text-[10px] font-bold py-2 flex items-center justify-center gap-1"
            >
              <FaInfoCircle /> View Instructions
            </Button>
          </Card>
        ))}

        {filteredExercises.length === 0 && (
          <div className="col-span-full text-center py-12">
            <p className="text-slate-500 text-sm font-semibold">No exercises match your search query or filter tags.</p>
          </div>
        )}
      </div>

      {/* ================================================== */}
      {/* EXERCISE DETAIL OVERLAY MODAL */}
      {/* ================================================== */}
      <Modal 
        isOpen={activeExerciseDetail !== null} 
        onClose={() => setActiveExerciseDetail(null)} 
        title={activeExerciseDetail?.name || ''}
        size="lg"
      >
        {activeExerciseDetail && (
          <div className="flex flex-col gap-6 py-2">
            {/* Visual Header */}
            <div 
              className="w-full h-48 rounded-xl relative overflow-hidden flex items-center justify-center border border-white/5"
              style={{ background: activeExerciseDetail.imagePlaceholder }}
            >
              {/* Simulated video playback controls */}
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center cursor-pointer hover:bg-black/50 transition">
                <span className="bg-green-400 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2">
                  ▶️ DEMO VIDEO PLACEHOLDER (HD)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center text-xs">
              <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Difficulty</span>
                <span className="font-bold text-white mt-1 block">{activeExerciseDetail.difficulty}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Equipment</span>
                <span className="font-bold text-white mt-1 block">{activeExerciseDetail.equipment}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Metabolic Rate</span>
                <span className="font-bold text-green-400 mt-1 block">~{activeExerciseDetail.caloriesBurnedMin} kcal/min</span>
              </div>
            </div>

            {/* Target Muscles */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Muscle Groups</h4>
              <div className="flex flex-wrap gap-2">
                {activeExerciseDetail.musclesWorked.map((m, idx) => (
                  <span key={idx} className="bg-green-500/10 border border-green-500/20 text-green-400 font-bold text-xs px-2.5 py-1 rounded-xl">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Execution Guide</h4>
              <ol className="flex flex-col gap-2.5 list-decimal pl-4 text-xs leading-relaxed text-slate-300">
                {activeExerciseDetail.instructions.map((inst, index) => (
                  <li key={index} className="pl-1">
                    {inst}
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Mistakes */}
              <div className="bg-red-500/5 border border-red-500/10 p-4 rounded-xl">
                <h5 className="text-xs font-bold uppercase text-red-400 mb-2 flex items-center gap-1.5">
                  <FaExclamationTriangle /> Common Mistakes
                </h5>
                <ul className="flex flex-col gap-1.5 text-[11px] leading-relaxed text-slate-400 list-disc pl-4">
                  {activeExerciseDetail.mistakes.map((mist, i) => (
                    <li key={i}>{mist}</li>
                  ))}
                </ul>
              </div>

              {/* Tips */}
              <div className="bg-yellow-500/5 border border-yellow-500/10 p-4 rounded-xl">
                <h5 className="text-xs font-bold uppercase text-yellow-400 mb-2 flex items-center gap-1.5">
                  <FaLightbulb /> Pro Tips
                </h5>
                <ul className="flex flex-col gap-1.5 text-[11px] leading-relaxed text-slate-400 list-disc pl-4">
                  {activeExerciseDetail.tips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Variations */}
            {(activeExerciseDetail.beginnerVersion || activeExerciseDetail.advancedVersion) && (
              <div className="border-t border-white/5 pt-4 flex flex-col gap-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Variations</h4>
                {activeExerciseDetail.beginnerVersion && (
                  <p className="text-xs text-slate-350">
                    🟢 **Beginner Modification:** {activeExerciseDetail.beginnerVersion}
                  </p>
                )}
                {activeExerciseDetail.advancedVersion && (
                  <p className="text-xs text-slate-350">
                    🔥 **Advanced progression:** {activeExerciseDetail.advancedVersion}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
