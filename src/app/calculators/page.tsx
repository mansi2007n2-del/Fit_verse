'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaCalculator, 
  FaWeight, 
  FaRulerVertical, 
  FaVenusMars, 
  FaChartPie, 
  FaBookOpen, 
  FaInfoCircle, 
  FaHeartbeat 
} from 'react-icons/fa';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<'calorie' | 'bmi' | 'bodyfat'>('calorie');

  // Common input states
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [height, setHeight] = useState(175); // cm
  const [weight, setWeight] = useState(75); // kg

  // 1. Calorie specific states
  const [activity, setActivity] = useState<'Sedentary' | 'Light' | 'Moderate' | 'Very'>('Moderate');
  const [goal, setGoal] = useState<'loss' | 'maintain' | 'gain'>('loss');
  const [calorieResult, setCalorieResult] = useState<any | null>(null);

  // 2. BMI specific states
  const [bmiResult, setBmiResult] = useState<any | null>(null);

  // 3. Body Fat specific states
  const [neck, setNeck] = useState(38); // cm
  const [waist, setWaist] = useState(85); // cm
  const [hip, setHip] = useState(90); // cm (Female only)
  const [bodyFatResult, setBodyFatResult] = useState<any | null>(null);

  // ==========================================
  // CALCULATE CALORIES & MACROS
  // ==========================================
  const handleCalculateCalories = () => {
    // BMR
    let bmr = 0;
    if (gender === 'Male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // TDEE Activity multiplier
    const multipliers = {
      Sedentary: 1.2,
      Light: 1.375,
      Moderate: 1.55,
      Very: 1.725
    };
    const tdee = Math.round(bmr * multipliers[activity]);

    // Target Calories
    let targetCals = tdee;
    if (goal === 'loss') targetCals -= 450;
    if (goal === 'gain') targetCals += 300;

    // Macros
    const protein = Math.round(weight * 2); // 2g per kg
    const fat = Math.round((targetCals * 0.25) / 9); // 25% of cals
    const carbs = Math.max(0, Math.round((targetCals - (protein * 4 + fat * 9)) / 4));

    setCalorieResult({ bmr, tdee, targetCals, protein, carbs, fat });
  };

  // ==========================================
  // CALCULATE BMI
  // ==========================================
  const handleCalculateBMI = () => {
    const heightInMeters = height / 100;
    const bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(1));

    let category = '';
    let suggestion = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      suggestion = 'Focus on a nutrient-dense diet with a slight caloric surplus to build healthy muscle and bone mass.';
      color = 'text-blue-400';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Healthy Range';
      suggestion = 'Great job! Maintain your current caloric equilibrium and focus on physical conditioning and cardiovascular health.';
      color = 'text-green-400';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      suggestion = 'Establish a moderate caloric deficit (300-500 kcal) and build consistent lifting habits to trigger body recomposition.';
      color = 'text-yellow-400';
    } else {
      category = 'Obesity Class';
      suggestion = 'Prioritize physical activity and consult with a nutritionist to establish a sustainable fat-loss regimen.';
      color = 'text-red-400';
    }

    setBmiResult({ bmi, category, suggestion, color });
  };

  // ==========================================
  // CALCULATE BODY FAT (US NAVY PROTOCOL)
  // ==========================================
  const handleCalculateBodyFat = () => {
    let bf = 0;
    
    // Equations use logarithm of dimensions in cm
    if (gender === 'Male') {
      const denominator = 1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height);
      bf = 495 / denominator - 450;
    } else {
      const denominator = 1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(height);
      bf = 495 / denominator - 450;
    }

    bf = parseFloat(Math.max(2, Math.min(bf, 60)).toFixed(1));

    let category = '';
    if (gender === 'Male') {
      if (bf < 6) category = 'Essential Fat';
      else if (bf >= 6 && bf < 14) category = 'Athletes';
      else if (bf >= 14 && bf < 18) category = 'Fitness Range';
      else if (bf >= 18 && bf < 25) category = 'Acceptable';
      else category = 'Obese Classification';
    } else {
      if (bf < 14) category = 'Essential Fat';
      else if (bf >= 14 && bf < 21) category = 'Athletes';
      else if (bf >= 21 && bf < 25) category = 'Fitness Range';
      else if (bf >= 25 && bf < 32) category = 'Acceptable';
      else category = 'Obese Classification';
    }

    setBodyFatResult({ bf, category });
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Health Calculators</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Compute metabolic expenditure thresholds and body composition ratings.</p>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-white/5">
        <button
          onClick={() => setActiveTab('calorie')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'calorie' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaCalculator /> Calorie & Macros
        </button>
        <button
          onClick={() => setActiveTab('bmi')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'bmi' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaWeight /> BMI Tracker
        </button>
        <button
          onClick={() => setActiveTab('bodyfat')}
          className={`py-3 px-5 text-xs font-bold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'bodyfat' ? "border-green-400 text-green-400" : "border-transparent text-slate-400 hover:text-white"
          }`}
        >
          <FaVenusMars /> Body Fat (Navy)
        </button>
      </div>

      {/* Interactive calculators boards */}
      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Common Inputs Panel (visible for all) */}
        <Card className="lg:col-span-1 p-6 border-white/5 flex flex-col gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-white/5 pb-2">Common Biometrics</h3>
          
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Gender</label>
            <div className="grid grid-cols-2 gap-2">
              {['Male', 'Female'].map((g) => (
                <button
                  key={g}
                  onClick={() => setGender(g as any)}
                  className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    gender === g ? "bg-green-500/20 border-green-400 text-green-400" : "bg-slate-950 border-white/5 text-slate-450"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Age</label>
              <input 
                type="number" 
                value={age} 
                onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Height (cm)</label>
              <input 
                type="number" 
                value={height} 
                onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Weight (kg)</label>
              <input 
                type="number" 
                value={weight} 
                onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                className="bg-slate-950 w-full text-center border border-white/10 rounded-xl py-2 text-xs text-white"
              />
            </div>
          </div>
        </Card>

        {/* Tab content displays */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {/* Calorie & Macro calculator */}
            {activeTab === 'calorie' && (
              <motion.div
                key="calorie-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                <Card className="p-6 border-white/5 flex flex-col gap-4">
                  <h3 className="text-base font-bold text-white mb-2">Daily Energy Expenditure (TDEE)</h3>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-455 mb-1.5">Activity Multiplier</label>
                      <select
                        value={activity}
                        onChange={(e: any) => setActivity(e.target.value)}
                        className="bg-slate-950 w-full border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white appearance-none cursor-pointer"
                      >
                        <option value="Sedentary">Sedentary (No Exercise)</option>
                        <option value="Light">Lightly Active (1-2 days/wk)</option>
                        <option value="Moderate">Moderately Active (3-5 days/wk)</option>
                        <option value="Very">Very Active (6-7 days/wk)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-455 mb-1.5">Fitness Goal</label>
                      <select
                        value={goal}
                        onChange={(e: any) => setGoal(e.target.value)}
                        className="bg-slate-950 w-full border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white appearance-none cursor-pointer"
                      >
                        <option value="loss">Caloric Deficit (Fat Loss)</option>
                        <option value="maintain">Maintain Equilibrium</option>
                        <option value="gain">Caloric Surplus (Muscle Gain)</option>
                      </select>
                    </div>
                  </div>

                  <Button onClick={handleCalculateCalories} className="w-full mt-2">Compute Calories & Macros</Button>
                </Card>

                {/* Calorie Results card */}
                {calorieResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 border-white/5 flex flex-col gap-5" glow>
                      <div className="text-center py-2 border-b border-white/5">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Your Daily Target</span>
                        <p className="text-3xl font-black text-green-400 mt-1">{calorieResult.targetCals} kcal</p>
                        <p className="text-[10px] text-slate-450 mt-1">Based on BMR of {calorieResult.bmr} kcal and TDEE of {calorieResult.tdee} kcal</p>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-center text-xs">
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                          <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">🥩 Protein</span>
                          <span className="font-bold text-white mt-1 block">{calorieResult.protein}g</span>
                          <span className="text-[9px] text-slate-500 block mt-0.5">({calorieResult.protein * 4} kcal)</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                          <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">🌾 Carbs</span>
                          <span className="font-bold text-white mt-1 block">{calorieResult.carbs}g</span>
                          <span className="text-[9px] text-slate-500 block mt-0.5">({calorieResult.carbs * 4} kcal)</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                          <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">🥑 Fats</span>
                          <span className="font-bold text-white mt-1 block">{calorieResult.fat}g</span>
                          <span className="text-[9px] text-slate-500 block mt-0.5">({calorieResult.fat * 9} kcal)</span>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* BMI Calculator */}
            {activeTab === 'bmi' && (
              <motion.div
                key="bmi-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                <Card className="p-6 border-white/5 flex flex-col gap-4">
                  <h3 className="text-base font-bold text-white mb-2">Body Mass Index (BMI)</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mb-2">
                    BMI classifies healthy ranges based purely on height and weight. Note: it does not account for muscle mass vs body fat.
                  </p>
                  
                  <Button onClick={handleCalculateBMI} className="w-full">Compute BMI Score</Button>
                </Card>

                {bmiResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 border-white/5 flex flex-col gap-4" glow>
                      <div className="flex justify-between items-center border-b border-white/5 pb-3">
                        <div>
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Computed BMI</span>
                          <h3 className="text-3xl font-black text-white mt-1 font-mono">{bmiResult.bmi}</h3>
                        </div>
                        <span className={`text-base font-black uppercase tracking-wider ${bmiResult.color}`}>
                          {bmiResult.category}
                        </span>
                      </div>

                      <div className="bg-slate-950 p-4 border border-white/5 rounded-xl text-xs flex gap-2">
                        <FaInfoCircle className="text-green-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-white">Suggestions:</p>
                          <p className="text-slate-400 mt-1 leading-relaxed">{bmiResult.suggestion}</p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Body Fat Navy method */}
            {activeTab === 'bodyfat' && (
              <motion.div
                key="bodyfat-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                <Card className="p-6 border-white/5 flex flex-col gap-4">
                  <h3 className="text-base font-bold text-white mb-2">US Navy Body Fat Protocol</h3>
                  <p className="text-xs text-slate-450 leading-relaxed mb-4">
                    Requires circumference measurements (in cm) using a soft tape.
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-455 mb-1.5">Neck Circumference (cm)</label>
                      <input 
                        type="number" 
                        value={neck} 
                        onChange={(e) => setNeck(parseFloat(e.target.value) || 0)}
                        className="bg-slate-950 w-full border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-455 mb-1.5">Waist Circumference (cm)</label>
                      <input 
                        type="number" 
                        value={waist} 
                        onChange={(e) => setWaist(parseFloat(e.target.value) || 0)}
                        className="bg-slate-950 w-full border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                      />
                    </div>
                  </div>

                  {gender === 'Female' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mb-2"
                    >
                      <label className="block text-xs font-bold text-slate-455 mb-1.5">Hip Circumference (cm)</label>
                      <input 
                        type="number" 
                        value={hip} 
                        onChange={(e) => setHip(parseFloat(e.target.value) || 0)}
                        className="bg-slate-950 w-full border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white"
                      />
                    </motion.div>
                  )}

                  <Button onClick={handleCalculateBodyFat} className="w-full mt-2">Compute Body Fat %</Button>
                </Card>

                {bodyFatResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card className="p-6 border-white/5 flex flex-col gap-4" glow>
                      <div className="flex justify-between items-center border-b border-white/5 pb-3">
                        <div>
                          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated Body Fat</span>
                          <h3 className="text-3xl font-black text-white mt-1 font-mono">{bodyFatResult.bf}%</h3>
                        </div>
                        <span className="text-base font-black text-green-400 uppercase tracking-wider">
                          {bodyFatResult.category}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
