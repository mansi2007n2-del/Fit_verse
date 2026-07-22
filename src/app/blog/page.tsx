'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaBookOpen, FaUser, FaCalendar } from 'react-icons/fa';
import { BLOG_POSTS, BlogPost } from '@/services/mockData';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="bg-slate-950 min-h-screen text-white select-none">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {selectedPost ? (
            /* ================================================== */
            {/* BLOG ARTICLE READER VIEW */}
            {/* ================================================== */}
            <motion.div
              key="post-reader"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col gap-6"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="flex items-center gap-2 text-slate-400 hover:text-green-400 font-bold transition text-xs border border-white/5 bg-slate-900/40 p-2.5 rounded-xl self-start cursor-pointer"
              >
                <FaChevronLeft size={10} /> Back to Articles
              </button>

              {/* Banner Image */}
              <div 
                className="w-full h-80 rounded-2xl relative overflow-hidden bg-cover bg-center border border-white/5 shadow-2xl"
                style={{ backgroundImage: `url(${selectedPost.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] bg-green-500 text-slate-950 font-black px-2.5 py-1 rounded-xl uppercase">
                    {selectedPost.category}
                  </span>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 leading-tight tracking-wide">{selectedPost.title}</h1>
                </div>
              </div>

              {/* Meta tags */}
              <div className="flex flex-wrap gap-4 text-[10px] text-slate-500 font-bold uppercase border-b border-white/5 pb-4">
                <span className="flex items-center gap-1.5"><FaUser className="text-green-455" /> By {selectedPost.author}</span>
                <span className="flex items-center gap-1.5"><FaCalendar /> Date: {selectedPost.date}</span>
                <span className="flex items-center gap-1.5"><FaBookOpen /> duration: {selectedPost.readTime}</span>
              </div>

              {/* Content body */}
              <p className="text-sm text-slate-300 leading-relaxed max-w-4xl whitespace-pre-wrap font-medium">
                {selectedPost.content}
              </p>
            </motion.div>
          ) : (
            /* ================================================== */
            {/* ARTICLES DIRECTORY INDEX */}
            {/* ================================================== */}
            <motion.div
              key="post-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-8"
            >
              <div>
                <h1 className="text-4xl font-black text-white tracking-wide">FitVerse Fitness Blog</h1>
                <p className="text-slate-455 text-xs mt-2 font-medium">Read articles published by certified trainers and nutrition consultants.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
                {BLOG_POSTS.map((post) => (
                  <Card key={post.id} className="p-0 border-white/5 overflow-hidden flex flex-col justify-between" hoverEffect>
                    <div>
                      {/* Card Thumbnail */}
                      <div 
                        className="w-full h-44 bg-cover bg-center border-b border-white/5"
                        style={{ backgroundImage: `url(${post.image})` }}
                      />
                      
                      <div className="p-6">
                        <span className="text-[8px] bg-green-500/20 text-green-400 font-extrabold px-2 py-0.5 rounded uppercase">
                          {post.category}
                        </span>
                        
                        <h3 className="text-base font-extrabold text-white mt-3.5 leading-snug hover:text-green-400 transition cursor-pointer" onClick={() => setSelectedPost(post)}>
                          {post.title}
                        </h3>
                        
                        <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{post.summary}</p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="flex justify-between items-center text-[9px] text-slate-500 font-bold uppercase border-t border-white/5 pt-4">
                        <span>{post.readTime}</span>
                        <button 
                          onClick={() => setSelectedPost(post)}
                          className="text-green-400 hover:text-green-300 font-black cursor-pointer"
                        >
                          Read Article →
                        </button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
