'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaDumbbell } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

export function Navbar() {
  const { user } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Features', href: '/#features' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'About', href: '/#about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="bg-slate-900/60 backdrop-blur-md border border-white/5 rounded-2xl px-6 py-3 flex items-center justify-between shadow-[0_8px_32px_rgba(0,0,0,0.37)]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-white font-extrabold text-xl tracking-tight cursor-pointer">
          <FaDumbbell className="text-green-400 animate-pulse" />
          <span>Fit<span className="text-green-400">Verse</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <Link 
              key={item.name} 
              href={item.href} 
              className="text-slate-350 hover:text-white transition-colors text-sm font-medium cursor-pointer"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Auth Actions */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <Link 
              href="/dashboard" 
              className="bg-gradient-to-r from-green-500 to-emerald-400 hover:from-green-600 hover:to-emerald-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-sm transition-all hover:scale-105 cursor-pointer"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link 
                href="/login" 
                className="text-white hover:text-green-400 transition-colors text-sm font-medium cursor-pointer"
              >
                Log In
              </Link>
              <Link 
                href="/signup" 
                className="bg-white/10 hover:bg-white/15 text-white font-semibold border border-white/10 px-5 py-2 rounded-xl text-sm transition-all hover:scale-105 cursor-pointer"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden text-white hover:text-green-400 transition p-2 cursor-pointer"
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-4 right-4 bg-slate-900 border border-white/5 rounded-2xl p-6 shadow-2xl z-40 flex flex-col gap-4"
          >
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-slate-350 hover:text-white transition text-base font-semibold py-1 cursor-pointer"
              >
                {item.name}
              </Link>
            ))}
            <hr className="border-white/5 my-2" />
            {user ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="bg-green-400 text-slate-950 text-center font-bold py-2.5 rounded-xl text-sm cursor-pointer"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="text-center text-white hover:text-green-400 py-2.5 text-sm font-semibold cursor-pointer"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setIsOpen(false)}
                  className="bg-white/10 text-white text-center font-semibold py-2.5 rounded-xl text-sm border border-white/5 cursor-pointer"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
export default Navbar;
