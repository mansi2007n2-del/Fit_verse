'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  FaDumbbell, 
  FaHeartbeat, 
  FaAppleAlt, 
  FaBrain, 
  FaShieldAlt, 
  FaCheck, 
  FaQuoteLeft, 
  FaQuestionCircle 
} from 'react-icons/fa';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20 } }
  };

  return (
    <div className="bg-slate-950 min-h-screen text-white relative overflow-hidden select-none">
      {/* Dynamic Glowing Ambient Blobs for Premium Aesthetic */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-green-500/10 blur-[120px] rounded-full animate-blob pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[500px] h-[500px] bg-teal-500/10 blur-[150px] rounded-full animate-blob animation-delay-2000 pointer-events-none" />
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-16 pb-20 md:py-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md"
        >
          <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping" />
          <span className="text-xs font-bold text-slate-350 tracking-wider uppercase">Next-Generation Fitness Ecosystem</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-5xl leading-[1.1] mb-6"
        >
          Unlock Your Peak Potential in the <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">FitVerse</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-400 text-lg sm:text-xl max-w-3xl mb-10 font-medium"
        >
          The luxury AI-powered coaching, hyper-personalized routines, nutrition analytics, and active social environment built for those who demand professional results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center w-full max-w-md"
        >
          <Link href="/signup" className="flex-1 cursor-pointer">
            <Button size="lg" className="w-full">
              Begin Free Trial
            </Button>
          </Link>
          <Link href="#features" className="flex-1 cursor-pointer">
            <Button size="lg" variant="outline" className="w-full">
              Explore Features
            </Button>
          </Link>
        </motion.div>

        {/* Dashboard Mockup Preview */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 border border-white/10 rounded-2xl p-2 bg-slate-900/40 backdrop-blur-md shadow-2xl w-full max-w-5xl aspect-video relative group"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
          <div className="w-full h-full rounded-xl bg-slate-950 border border-white/5 overflow-hidden flex flex-col items-center justify-center p-8 text-slate-500 relative">
            <div className="absolute top-4 left-4 flex gap-1.5">
              <span className="w-3 h-3 bg-red-500/50 rounded-full" />
              <span className="w-3 h-3 bg-yellow-500/50 rounded-full" />
              <span className="w-3 h-3 bg-green-500/50 rounded-full" />
            </div>
            
            <FaDumbbell className="text-6xl text-slate-800 animate-spin transition duration-[15000ms]" />
            <h4 className="text-xl font-bold text-slate-700 mt-4 tracking-wider uppercase">Interactive Experience Shell</h4>
            <p className="text-xs text-slate-600 max-w-md text-center mt-2">Sign up or Log in below to enter the dashboard, execute routines, calculate BMR, and query the AI coach.</p>
            
            <div className="mt-8 flex gap-4">
              <Link href="/login" className="bg-green-400/10 text-green-400 font-bold px-5 py-2.5 rounded-xl border border-green-400/20 text-sm hover:bg-green-400 hover:text-slate-950 transition-all cursor-pointer">
                Enter FitVerse App Workspace
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 relative">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Master Every Aspect of Health</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">FitVerse bundles state-of-the-art tools and sports science algorithms into a cohesive luxury product.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          <motion.div variants={itemVariants}>
            <Card hoverEffect glow className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 mb-6 text-xl">
                  <FaDumbbell />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Adaptive Workout Logs</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Log sets, target reps, weight loads, and estimated RPE. Track volume loads and computed 1-Rep Max benchmarks dynamically.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card hoverEffect glow className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 mb-6 text-xl">
                  <FaAppleAlt />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Macro & Calorie Engines</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Log daily nutrient breakdowns, monitor macros (proteins, fats, carbs), track water intake, and access custom AI meal recommendations.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card hoverEffect glow className="h-full flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 text-xl">
                  <FaBrain />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">AI Fitness Coach</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Ask form corrections, injury suggestions, supplement recommendations, and full periodized routines to our specialized chat agent.
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. ABOUT / SCIENCE SECTION */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1">
          <span className="text-green-400 text-xs font-bold uppercase tracking-widest">Scientifically Backed</span>
          <h2 className="text-3xl md:text-5xl font-black mt-2 mb-6">Designed with Precision Sports Science</h2>
          <p className="text-slate-400 leading-relaxed mb-6 font-medium">
            Unlike standard applications, FitVerse calculations utilize validated equations like the Mifflin-St Jeor engine for BMR/TDEE calculations, conventional US Navy protocols for body fat percentages, and the Epley formula for tracking muscle strength thresholds.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                <FaCheck size={10} />
              </div>
              <span className="text-sm font-semibold text-slate-350">Mifflin-St Jeor Metabolic Equations</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                <FaCheck size={10} />
              </div>
              <span className="text-sm font-semibold text-slate-350">US Navy Circumference Fat Formula</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400">
                <FaCheck size={10} />
              </div>
              <span className="text-sm font-semibold text-slate-350">Epley Strength and 1RM Estimations</span>
            </div>
          </div>
        </div>
        <div className="flex-1 bg-white/5 border border-white/5 rounded-2xl p-8 backdrop-blur-md shadow-xl w-full">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-xl flex items-center justify-center font-bold text-lg">
              MS
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Mifflin-St Jeor Engine</h4>
              <p className="text-xs text-slate-400">Metabolic Calculation Protocol</p>
            </div>
          </div>
          <code className="block text-xs bg-slate-950/60 p-4 rounded-xl border border-white/5 text-green-300 font-mono overflow-x-auto leading-relaxed">
            {`// Men BMR Calculation
BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age(y) + 5;

// Women BMR Calculation
BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age(y) - 161;`}
          </code>
        </div>
      </section>

      {/* 4. PRICING SECTION */}
      <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Transparent Premium Subscriptions</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Get started for free or unlock the full power of AI-driven coaching.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Plan 1 */}
          <Card hoverEffect className="flex flex-col justify-between p-8">
            <div>
              <h3 className="text-xl font-bold text-slate-350">Standard Athlete</h3>
              <p className="text-slate-500 text-sm mt-1">Core trackers and loggers</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-white">$0</span>
                <span className="text-slate-500 text-sm"> / Forever</span>
              </div>
              <ul className="flex flex-col gap-3 text-slate-350 text-sm">
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Custom Workout Logging</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Nutrition & Water Trackers</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> BMR & BMI Calculators</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Default routines database</li>
              </ul>
            </div>
            <Link href="/signup" className="mt-8 cursor-pointer">
              <Button variant="outline" className="w-full">Sign Up Free</Button>
            </Link>
          </Card>

          {/* Plan 2 */}
          <Card hoverEffect glow className="flex flex-col justify-between p-8 border-green-500/30">
            <div>
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">Elite Verse</h3>
                <span className="text-[10px] bg-green-500/20 text-green-400 font-extrabold px-2 py-0.5 rounded uppercase">Most Popular</span>
              </div>
              <p className="text-green-400/80 text-sm mt-1">Full AI access and analytics</p>
              <div className="my-6">
                <span className="text-4xl font-extrabold text-white">$19</span>
                <span className="text-slate-500 text-sm"> / Month</span>
              </div>
              <ul className="flex flex-col gap-3 text-slate-300 text-sm">
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Everything in Standard</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> **Unlimited AI Fitness Coach**</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> **AI Meal Planning & Recipes**</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Recharts Advanced Health Analytics</li>
                <li className="flex items-center gap-2"><FaCheck className="text-green-400 text-xs" /> Weekly performance reviews</li>
              </ul>
            </div>
            <Link href="/signup" className="mt-8 cursor-pointer">
              <Button className="w-full">Join Elite Trial</Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Loved by Elite Athletes</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Hear how members use FitVerse to push limits and build consistency.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="p-8">
            <FaQuoteLeft className="text-green-400/20 text-4xl mb-4" />
            <p className="text-slate-350 italic text-base leading-relaxed mb-6">
              "The interface is gorgeous. But what sold me is the active workout logger. It calculates my 1RM for each set instantly, and the automated rest timers count down without glitching. The local state loading makes it insanely fast."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold">
                MB
              </div>
              <div>
                <h5 className="text-sm font-bold text-white">Michael B.</h5>
                <p className="text-xs text-slate-500">Competitive Powerlifter</p>
              </div>
            </div>
          </Card>

          <Card className="p-8">
            <FaQuoteLeft className="text-green-400/20 text-4xl mb-4" />
            <p className="text-slate-350 italic text-base leading-relaxed mb-6">
              "Counting macros was always a chore. FitVerse simplified it. The AI recommendations generated shopping lists, and the community dashboard lets me share progress with my trainer directly."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold">
                SL
              </div>
              <div>
                <h5 className="text-sm font-bold text-white">Sarah L.</h5>
                <p className="text-xs text-slate-500">Triathlete</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4">Frequently Asked Questions</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">Got questions? We have answers.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="flex gap-4">
            <FaQuestionCircle className="text-green-400 shrink-0 text-xl mt-1" />
            <div>
              <h4 className="text-base font-bold text-white mb-2">Can I run the application immediately?</h4>
              <p className="text-slate-450 text-sm leading-relaxed">
                Yes! FitVerse uses local state fail-safes. If Firebase or OpenAI keys are missing, the app initializes simulated modules using local browser storage, letting you experience all features.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <FaQuestionCircle className="text-green-400 shrink-0 text-xl mt-1" />
            <div>
              <h4 className="text-base font-bold text-white mb-2">How does the AI Coach work?</h4>
              <p className="text-slate-450 text-sm leading-relaxed">
                The Coach analyzes your age, goals, weight logs, and query context. It guides you dynamically on recovery protocols, nutritional counts, or exercise form setups.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <FaQuestionCircle className="text-green-400 shrink-0 text-xl mt-1" />
            <div>
              <h4 className="text-base font-bold text-white mb-2">Is my data secure?</h4>
              <p className="text-slate-450 text-sm leading-relaxed">
                Absolutely. If you operate locally, all logs are privately contained in your browser. Real Firebase operations are restricted with custom server security rules.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <FaQuestionCircle className="text-green-400 shrink-0 text-xl mt-1" />
            <div>
              <h4 className="text-base font-bold text-white mb-2">How can I export my logs?</h4>
              <p className="text-slate-450 text-sm leading-relaxed">
                Go to App Settings. Under privacy options, click "Export Profile Data" to download a clean, structured JSON file of all your weights, calories, and habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs gap-4 bg-slate-950">
        <div className="flex items-center gap-2 text-white font-extrabold text-lg tracking-tight">
          <FaDumbbell className="text-green-400" />
          <span>Fit<span className="text-green-400">Verse</span></span>
        </div>
        <p>© 2026 FitVerse Technologies Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/blog" className="hover:text-white transition">Blog articles</Link>
          <Link href="/contact" className="hover:text-white transition">Get support</Link>
          <Link href="/#pricing" className="hover:text-white transition">Plans</Link>
        </div>
      </footer>
    </div>
  );
}
