'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaDumbbell, FaEnvelope, FaLock, FaUser, FaUserTag, FaExclamationTriangle } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User'); // Default to Standard User
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await signup(email, password, name, role);
      // Onboarding page redirect is handled by LayoutWrapper
      router.push('/onboarding');
    } catch (err: any) {
      setError(err?.message || 'Failed to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden select-none">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-green-500/10 blur-[100px] rounded-full pointer-events-none" />

      <Link href="/" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight mb-8 cursor-pointer">
        <FaDumbbell className="text-green-400" />
        <span>Fit<span className="text-green-400">Verse</span></span>
      </Link>

      <Card glass className="w-full max-w-md p-8 border-white/5 relative z-10" glow>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white tracking-wide">Get Started</h2>
          <p className="text-slate-400 text-xs mt-1">Begin your personalized fitness journey today</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3.5 rounded-xl mb-6 flex items-start gap-2">
            <FaExclamationTriangle className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Full Name</label>
            <div className="relative">
              <FaUser className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Password</label>
            <div className="relative">
              <FaLock className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Account Role</label>
            <div className="relative">
              <FaUserTag className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition appearance-none cursor-pointer"
              >
                <option value="User">Athlete (Standard Account)</option>
                <option value="Trainer">Trainer (Can manage routines)</option>
                <option value="Admin">Administrator (Full Dashboard access)</option>
              </select>
            </div>
            <p className="text-[10px] text-slate-500 mt-1">Trainers and Admins unlock custom layout screens.</p>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full py-3 mt-4">
            Create Account
          </Button>
        </form>

        <p className="text-slate-400 text-center text-xs font-medium mt-8">
          Already have an account?{' '}
          <Link href="/login" className="text-green-400 hover:text-green-300 font-bold transition cursor-pointer">
            Log In
          </Link>
        </p>
      </Card>
    </div>
  );
}
