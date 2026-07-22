'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FaDumbbell, FaEnvelope, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { authService } from '@/services/firebase';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please provide your email address.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await authService.sendPasswordResetEmail(email);
      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to send reset link.');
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
          <h2 className="text-2xl font-bold text-white tracking-wide">Reset Password</h2>
          <p className="text-slate-400 text-xs mt-1">We will email you a secure link to reset your password</p>
        </div>

        {success ? (
          <div className="text-center py-4">
            <FaCheckCircle className="text-green-400 text-5xl mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-bold text-white mb-2">Check Your Email</h3>
            <p className="text-slate-450 text-xs leading-relaxed mb-6">
              A secure password reset link has been dispatched to <span className="text-white font-bold">{email}</span>. Please verify your spam folder if it doesn't appear.
            </p>
            <Link href="/login" className="cursor-pointer">
              <Button className="w-full">Return to Sign In</Button>
            </Link>
          </div>
        ) : (
          <>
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

              <Button type="submit" isLoading={isLoading} className="w-full py-3 mt-4">
                Send Reset Link
              </Button>
            </form>

            <p className="text-slate-400 text-center text-xs font-medium mt-8">
              Remembered your credentials?{' '}
              <Link href="/login" className="text-green-400 hover:text-green-300 font-bold transition cursor-pointer">
                Log In
              </Link>
            </p>
          </>
        )}
      </Card>
    </div>
  );
}
