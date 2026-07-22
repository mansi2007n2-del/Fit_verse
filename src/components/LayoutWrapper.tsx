'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '../context/AppContext';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isOnboarded } = useApp();
  const [isMounted, setIsMounted] = useState(false);

  // Mount check to avoid SSR hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const publicRoutes = ['/', '/login', '/signup', '/forgot-password', '/blog', '/contact'];
    const isPublicRoute = publicRoutes.includes(pathname) || pathname.startsWith('/blog/');
    const isAuthRoute = ['/login', '/signup', '/forgot-password'].includes(pathname);

    // 1. Guard check: Redirect unauthenticated user to login if accessing protected route
    if (!user && !isPublicRoute) {
      router.push('/login');
    }
    
    // 2. Onboarding check: Redirect logged-in but non-onboarded users to onboarding
    if (user && !isOnboarded && !isAuthRoute && pathname !== '/onboarding') {
      router.push('/onboarding');
    }

    // 3. Prevent onboarded user from accessing onboarding page
    if (user && isOnboarded && pathname === '/onboarding') {
      router.push('/dashboard');
    }

    // 4. Redirect logged-in user from login/signup to dashboard
    if (user && isAuthRoute) {
      router.push(isOnboarded ? '/dashboard' : '/onboarding');
    }
  }, [user, isOnboarded, pathname, isMounted, router]);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-green-400 border-r-2" />
      </div>
    );
  }

  // Determine layout style based on path
  const authRoutes = ['/login', '/signup', '/forgot-password'];
  const landingRoutes = ['/', '/blog', '/contact'];
  const isLandingRoute = landingRoutes.includes(pathname) || pathname.startsWith('/blog/');
  const isAuthRoute = authRoutes.includes(pathname);
  const isOnboardingRoute = pathname === '/onboarding';

  if (isAuthRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-green-400 selection:text-slate-950">
        {children}
      </div>
    );
  }

  if (isOnboardingRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-white font-sans flex flex-col selection:bg-green-400 selection:text-slate-950">
        <header className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-slate-900/40 backdrop-blur-md">
          <div className="flex items-center gap-2 text-white font-extrabold text-xl tracking-tight">
            <span>Fit<span className="text-green-400">Verse</span> Onboarding</span>
          </div>
          <button 
            onClick={() => {
              // Sign out if they want to escape onboarding
              localStorage.removeItem('fitverse_session');
              window.location.href = '/login';
            }}
            className="text-xs font-semibold text-slate-400 hover:text-white transition bg-white/5 px-3 py-1.5 rounded-lg cursor-pointer"
          >
            Cancel & Logout
          </button>
        </header>
        <main className="flex-1 flex items-center justify-center p-4 bg-gradient-to-b from-slate-950 to-slate-900">
          {children}
        </main>
      </div>
    );
  }

  if (isLandingRoute) {
    return (
      <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-green-400 selection:text-slate-950 flex flex-col justify-between">
        <Navbar />
        <main className="flex-1 mt-24">
          {children}
        </main>
      </div>
    );
  }

  // Dashboard / App Protected Route layout with Left Sidebar offset (or Bottom Tab offset on mobile)
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-green-400 selection:text-slate-950">
      <Sidebar />
      <div className="md:pl-72 p-4 md:p-6 pb-24 md:pb-6 min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
        {children}
      </div>
    </div>
  );
}
export default LayoutWrapper;
