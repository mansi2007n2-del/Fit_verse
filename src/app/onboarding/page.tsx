'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaRunning, FaUtensils, FaCalculator, FaCheckCircle, FaChevronRight, FaChevronLeft } from 'react-icons/fa';
import { useApp, UserProfile } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState(1);

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState('Male');
  const [height, setHeight] = useState(175); // cm
  const [weight, setWeight] = useState(75); // kg
  const [targetWeight, setTargetWeight] = useState(70); // kg
  
  const [goal, setGoal] = useState<'Build Muscle' | 'Fat Loss' | 'General Health'>('Fat Loss');
  const [experience, setExperience] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [activityLevel, setActivityLevel] = useState<'Sedentary' | 'Lightly Active' | 'Moderately Active' | 'Very Active'>('Moderately Active');
  const [workoutDays, setWorkoutDays] = useState(4);

  const [location, setLocation] = useState('Gym');
  const [equipment, setEquipment] = useState<string[]>(['Barbell', 'Dumbbell', 'Bodyweight']);
  const [diet, setDiet] = useState('High Protein');
  const [workoutTime, setWorkoutTime] = useState('Morning');
  const [medical, setMedical] = useState('');
  const [allergies, setAllergies] = useState('');

  // Equipment options
  const equipmentOptions = ['Barbell', 'Dumbbell', 'Cable', 'Kettlebell', 'Resistance Bands', 'Bodyweight'];

  const toggleEquipment = (eq: string) => {
    if (equipment.includes(eq)) {
      setEquipment(equipment.filter(e => e !== eq));
    } else {
      setEquipment([...equipment, eq]);
    }
  };

  // Dynamic calculations based on Mifflin-St Jeor & Goals
  const calculateTargets = () => {
    // 1. BMR
    let bmr = 0;
    if (gender === 'Male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // 2. TDEE
    const multipliers = {
      'Sedentary': 1.2,
      'Lightly Active': 1.375,
      'Moderately Active': 1.55,
      'Very Active': 1.725
    };
    const tdee = Math.round(bmr * multipliers[activityLevel]);

    // 3. Calorie Adjustments
    let calories = tdee;
    if (goal === 'Build Muscle') calories += 300;
    if (goal === 'Fat Loss') calories -= 400;

    // 4. Macro Splits
    // Protein: 2g per kg of weight
    const protein = Math.round(weight * 2);
    const proteinCalories = protein * 4;
    
    // Fat: 25% of total calories
    const fat = Math.round((calories * 0.25) / 9);
    const fatCalories = fat * 9;

    // Carbs: Remainder of calories
    const carbs = Math.max(0, Math.round((calories - (proteinCalories + fatCalories)) / 4));

    // Water Goal: 35ml per kg of weight + 500ml for activity
    const water = Math.round(weight * 35 + 500);

    return { calories, protein, carbs, fat, water };
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    const { calories, protein, carbs, fat, water } = calculateTargets();
    
    const profileData: UserProfile = {
      fullName: name || 'Athlete',
      age,
      gender,
      height,
      weight,
      goal,
      targetWeight,
      activityLevel,
      workoutExperience: experience,
      medicalConditions: medical,
      allergies,
      dietPreference: diet,
      sleepHours: 8, // base setting
      waterGoal: water,
      dailyCalories: calories,
      targetProtein: protein,
      targetCarbs: carbs,
      targetFat: fat,
      workoutDays,
      equipmentAvailable: equipment,
      preferredWorkoutTime: workoutTime,
      favoriteActivities: [goal === 'Build Muscle' ? 'Lifting' : 'HIIT']
    };

    completeOnboarding(profileData);
    router.push('/dashboard');
  };

  const stepsIndicators = [
    { num: 1, name: 'Biometrics', icon: FaUser },
    { num: 2, name: 'Fitness Goals', icon: FaRunning },
    { num: 3, name: 'Preferences', icon: FaUtensils },
    { num: 4, name: 'Summary', icon: FaCalculator }
  ];

  return (
    <div className="w-full max-w-2xl px-4 py-8 relative select-none">
      {/* Step Indicators Header */}
      <div className="flex justify-between items-center mb-8 bg-slate-900/40 p-4 border border-white/5 rounded-2xl backdrop-blur-md">
        {stepsIndicators.map((s, index) => {
          const Icon = s.icon;
          const isDone = step > s.num;
          const isCurrent = step === s.num;
          return (
            <React.Fragment key={s.num}>
              <div className="flex flex-col items-center gap-1.5 z-10">
                <div 
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border transition ${
                    isDone 
                      ? "bg-green-500 border-green-500 text-slate-950" 
                      : isCurrent 
                        ? "bg-green-500/20 border-green-400 text-green-400 shadow-[0_0_10px_rgba(0,230,118,0.2)]" 
                        : "bg-slate-950 border-white/10 text-slate-500"
                  }`}
                >
                  {isDone ? <FaCheckCircle size={16} /> : <Icon size={14} />}
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isCurrent ? "text-green-400" : isDone ? "text-slate-350" : "text-slate-550"
                }`}>
                  {s.name}
                </span>
              </div>
              {index < stepsIndicators.length - 1 && (
                <div className={`flex-1 h-0.5 border-t transition mx-2 ${
                  step > s.num ? "border-green-500" : "border-white/5"
                }`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Forms Content Panel */}
      <Card glow className="p-8 min-h-[400px] flex flex-col justify-between border-white/5">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-xl font-bold text-white mb-2">First, tell us about yourself</h3>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">What should we call you?</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Age</label>
                  <input 
                    type="number" 
                    value={age}
                    onChange={(e) => setAge(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Gender</label>
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white appearance-none cursor-pointer"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Height (cm)</label>
                  <input 
                    type="number" 
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Weight (kg)</label>
                  <input 
                    type="number" 
                    value={weight}
                    onChange={(e) => setWeight(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Target Weight (kg)</label>
                  <input 
                    type="number" 
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-xl font-bold text-white mb-2">What are your fitness goals?</h3>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Objective</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Build Muscle', 'Fat Loss', 'General Health'] as const).map((g) => (
                    <button
                      key={g}
                      onClick={() => setGoal(g)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition text-center cursor-pointer ${
                        goal === g 
                          ? "bg-green-500/20 border-green-400 text-green-400" 
                          : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/20"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Training Experience Level</label>
                <div className="grid grid-cols-3 gap-3">
                  {(['Beginner', 'Intermediate', 'Advanced'] as const).map((exp) => (
                    <button
                      key={exp}
                      onClick={() => setExperience(exp)}
                      className={`py-3 px-2 rounded-xl text-xs font-bold border transition text-center cursor-pointer ${
                        experience === exp 
                          ? "bg-green-500/20 border-green-400 text-green-400" 
                          : "bg-slate-950 border-white/10 text-slate-400 hover:border-white/20"
                      }`}
                    >
                      {exp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Activity Multiplier</label>
                  <select
                    value={activityLevel}
                    onChange={(e: any) => setActivityLevel(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white appearance-none cursor-pointer"
                  >
                    <option value="Sedentary">Sedentary (No exercise)</option>
                    <option value="Lightly Active">Lightly Active (1-2 days/wk)</option>
                    <option value="Moderately Active">Moderately Active (3-5 days/wk)</option>
                    <option value="Very Active">Very Active (6-7 days/wk)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Workout days per week</label>
                  <input 
                    type="number" 
                    min={1} 
                    max={7}
                    value={workoutDays}
                    onChange={(e) => setWorkoutDays(parseInt(e.target.value) || 3)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-400 text-white"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <h3 className="text-xl font-bold text-white mb-2">Workout Environment & Diet</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Workout Location</label>
                  <select 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white appearance-none cursor-pointer"
                  >
                    <option value="Gym">Commercial Gym</option>
                    <option value="Home">Home Gym / Outdoors</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Diet Preference</label>
                  <select 
                    value={diet}
                    onChange={(e) => setDiet(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white appearance-none cursor-pointer"
                  >
                    <option value="High Protein">High Protein (Standard)</option>
                    <option value="Balanced">Balanced Diet</option>
                    <option value="Vegan">Plant-Based (Vegan)</option>
                    <option value="Keto">Ketogenic (Low Carb)</option>
                    <option value="Vegetarian">Vegetarian</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Available Equipment</label>
                <div className="grid grid-cols-3 gap-2">
                  {equipmentOptions.map((eq) => {
                    const selected = equipment.includes(eq);
                    return (
                      <button
                        key={eq}
                        onClick={() => toggleEquipment(eq)}
                        className={`py-2 px-1.5 rounded-lg text-[10px] font-bold border transition text-center cursor-pointer truncate ${
                          selected 
                            ? "bg-green-500/20 border-green-400 text-green-400" 
                            : "bg-slate-950 border-white/5 text-slate-500 hover:border-white/15"
                        }`}
                      >
                        {eq}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Preferred Time</label>
                  <select
                    value={workoutTime}
                    onChange={(e) => setWorkoutTime(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white appearance-none cursor-pointer"
                  >
                    <option value="Morning">Morning (5 AM - 11 AM)</option>
                    <option value="Afternoon">Afternoon (11 AM - 4 PM)</option>
                    <option value="Evening">Evening (4 PM - 9 PM)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Medical Conditions</label>
                  <input
                    type="text"
                    placeholder="e.g. Lower back pain, None"
                    value={medical}
                    onChange={(e) => setMedical(e.target.value)}
                    className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none text-white"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4 text-center items-center"
            >
              <FaCalculator className="text-green-400 text-5xl mb-2 animate-bounce" />
              <h3 className="text-xl font-bold text-white">Your Personalized Fitness Blueprint</h3>
              <p className="text-slate-400 text-xs max-w-md">
                Based on your biometrics and target weight goal, our system generated the following daily metabolic values:
              </p>

              {/* Targets Summary Board */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full mt-4 bg-slate-950/60 p-5 border border-white/5 rounded-2xl">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Calories</span>
                  <p className="text-lg font-black text-green-400 mt-1">{calculateTargets().calories} kcal</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Protein</span>
                  <p className="text-lg font-black text-white mt-1">{calculateTargets().protein}g</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Carbs</span>
                  <p className="text-lg font-black text-white mt-1">{calculateTargets().carbs}g</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Fats</span>
                  <p className="text-lg font-black text-white mt-1">{calculateTargets().fat}g</p>
                </div>
              </div>

              <div className="bg-green-400/5 border border-green-500/10 rounded-xl p-4 text-xs text-left w-full flex flex-col gap-2 mt-4 text-slate-350">
                <p>💧 **Daily Hydration Goal:** {(calculateTargets().water / 1000).toFixed(1)} Liters ({calculateTargets().water} ml)</p>
                <p>🏋️ **Routine Scheduling:** {workoutDays} sessions/week scheduled during the {workoutTime.toLowerCase()} at the {location.toLowerCase()}.</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Buttons Controls */}
        <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-8">
          {step > 1 ? (
            <Button variant="outline" onClick={handlePrev} className="flex items-center gap-2">
              <FaChevronLeft size={10} /> Back
            </Button>
          ) : <div />}
          
          {step < 4 ? (
            <Button onClick={handleNext} className="flex items-center gap-2">
              Next <FaChevronRight size={10} />
            </Button>
          ) : (
            <Button variant="success" onClick={handleSubmit} className="flex items-center gap-2">
              Generate Dashboard <FaCheckCircle size={12} />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
