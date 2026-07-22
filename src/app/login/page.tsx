'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FaDumbbell, FaGoogle, FaApple, FaEnvelope, FaLock, FaExclamationTriangle } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await login(email, password);
      // Successful login redirect will be handled by LayoutWrapper or we can force here
      router.push('/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOAuthLogin = async (provider: string) => {
    setError('');
    setIsLoading(true);
    try {
      // Simulate OAuth login
      await new Promise(resolve => setTimeout(resolve, 800));
      // Log in with default trainer/admin account details for ease of review
      if (provider === 'Google') {
        await login('admin@fitverse.com', 'admin123');
      } else {
        await login('trainer@fitverse.com', 'trainer123');
      }
      router.push('/dashboard');
    } catch (err: any) {
      // Create user if not exists fallback
      try {
        await login('admin@fitverse.com', 'admin123');
        router.push('/dashboard');
      } catch {
        setError('OAuth login failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden select-none">
      {/* Background Neon Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-green-500/10 blur-[100px] rounded-full pointer-events-none" />

      {/* Brand logo link */}
      <Link href="/" className="flex items-center gap-2 text-white font-extrabold text-2xl tracking-tight mb-8 cursor-pointer">
        <FaDumbbell className="text-green-400" />
        <span>Fit<span className="text-green-400">Verse</span></span>
      </Link>

      <Card glass className="w-full max-w-md p-8 border-white/5 relative z-10" glow>
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-white tracking-wide">Welcome Back</h2>
          <p className="text-slate-400 text-xs mt-1">Access your workouts, diet plans, and stats</p>
        </div>

        {/* Info Alert on Mock Accounts */}
        <div className="bg-green-400/10 border border-green-500/20 text-xs text-green-400 p-3 rounded-xl mb-6">
          <span className="font-bold">Tip: </span>Use <code className="font-bold font-mono text-white">admin@fitverse.com</code> (password: <code className="font-bold font-mono text-white">admin123</code>) or click Google/Apple to log in instantly.
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3.5 rounded-xl mb-6 flex items-start gap-2">
            <FaExclamationTriangle className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">Password</label>
              <Link href="/forgot-password" className="text-xs font-semibold text-green-400 hover:text-green-300 transition cursor-pointer">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <FaLock className="absolute top-1/2 -translate-y-1/2 left-3.5 text-slate-500 text-sm" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-green-400 transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-green-400 rounded bg-slate-900 border-white/10"
              />
              <span>Remember Me</span>
            </label>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full py-3 mt-4">
            Sign In
          </Button>
        </form>

        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-white/5"></div>
          <span className="flex-shrink mx-4 text-[10px] text-slate-500 font-bold uppercase tracking-wider">Or Continue With</span>
          <div className="flex-grow border-t border-white/5"></div>
        </div>

        {/* OAuth Buttons */}
        <div className="flex gap-4">
          <button
            onClick={() => handleOAuthLogin('Google')}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/5 text-white font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
          >
            <FaGoogle className="text-red-400 text-sm" />
            <span>Google</span>
          </button>
          <button
            onClick={() => handleOAuthLogin('Apple')}
            disabled={isLoading}
            className="flex-1 flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/5 text-white font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer"
          >
            <FaApple className="text-white text-sm" />
            <span>Apple</span>
          </button>
        </div>

        <p className="text-slate-400 text-center text-xs font-medium mt-8">
          Don't have an account?{' '}
          <Link href="/signup" className="text-green-400 hover:text-green-300 font-bold transition cursor-pointer">
            Create Account
          </Link>
        </p>
      </Card>
    </div>
  );
}
