'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaComment, FaShareAlt, FaPlus, FaTimes, FaUserCheck, FaDumbbell } from 'react-icons/fa';
import { useApp } from '@/context/AppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Community() {
  const { 
    user, 
    communityPosts, 
    addCommunityPost, 
    addCommentToPost, 
    toggleLikePost 
  } = useApp();

  const [postText, setPostText] = useState('');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    addCommunityPost(postText.trim());
    setPostText('');
  };

  const handleLike = (postId: string) => {
    toggleLikePost(postId);
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId] || '';
    if (!commentText.trim()) return;
    
    addCommentToPost(postId, commentText.trim());
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const handleCommentTextChange = (postId: string, text: string) => {
    setCommentInputs({ ...commentInputs, [postId]: text });
  };

  return (
    <div className="flex flex-col gap-6 select-none pb-12">
      <div>
        <h1 className="text-3xl font-black text-white tracking-wide">Community Hub</h1>
        <p className="text-slate-455 text-xs mt-1.5 font-medium">Interact with other athletes, share customized workout routines, and inspire others.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 items-start">
        {/* Left column: Create post & Feed timeline (2 columns wide) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Post composer card */}
          <Card className="p-5 border-white/5 bg-slate-900/50" glow>
            <form onSubmit={handleCreatePost} className="flex flex-col gap-3">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border border-white/5 text-lg">
                  {user?.photoURL || '🧑‍🚀'}
                </div>
                <textarea
                  placeholder="Share routine achievements, transformation stories, or motivation drops..."
                  value={postText}
                  onChange={(e) => setPostText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-green-400 resize-none h-20"
                />
              </div>
              <div className="flex justify-between items-center mt-2 pl-12 border-t border-white/5 pt-3">
                <span className="text-[10px] text-slate-500 font-bold uppercase">Posting as {user?.role || 'Athlete'}</span>
                <Button type="submit" size="sm" disabled={!postText.trim()}>
                  Share Post
                </Button>
              </div>
            </form>
          </Card>

          {/* Social Feed List */}
          <div className="flex flex-col gap-5">
            {communityPosts.map((post) => (
              <Card key={post.id} className="p-6 border-white/5 bg-slate-900/40">
                
                {/* Post User Header */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-950 flex items-center justify-center border border-white/5 text-lg">
                      {post.userAvatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white leading-none">{post.userName}</span>
                        {post.userTitle && (
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                            post.userTitle === 'Trainer' ? 'bg-purple-500/20 text-purple-400' : 'bg-green-500/20 text-green-400'
                          }`}>
                            {post.userTitle}
                          </span>
                        )}
                      </div>
                      <span className="text-[9px] text-slate-550 block mt-1">{post.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Post body content */}
                <p className="text-xs text-slate-300 leading-relaxed pr-2 whitespace-pre-wrap">{post.content}</p>

                {/* Social interactive counts */}
                <div className="flex gap-6 mt-6 border-t border-b border-white/5 py-2.5 text-[10px] text-slate-500 font-bold uppercase">
                  <button 
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 transition hover:text-red-400 cursor-pointer ${
                      post.likedByMe ? "text-red-500" : ""
                    }`}
                  >
                    <FaHeart /> <span>{post.likes} Likes</span>
                  </button>
                  
                  <button 
                    onClick={() => setActiveCommentsPostId(activeCommentsPostId === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 transition hover:text-green-400 cursor-pointer"
                  >
                    <FaComment /> <span>{post.comments.length} Comments</span>
                  </button>
                </div>

                {/* Comments Section */}
                <AnimatePresence>
                  {activeCommentsPostId === post.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-2.5 pt-4">
                        {post.comments.map((comm) => (
                          <div key={comm.id} className="bg-slate-950/60 p-2.5 border border-white/5 rounded-xl text-xs">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">
                                {comm.userAvatar}
                              </span>
                              <span className="font-bold text-white">{comm.userName}</span>
                              <span className="text-[8px] text-slate-500 font-bold uppercase">{comm.timestamp}</span>
                            </div>
                            <p className="text-slate-400 leading-normal pl-7">{comm.text}</p>
                          </div>
                        ))}

                        {/* Comment input form */}
                        <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex gap-2 mt-2">
                          <input
                            type="text"
                            placeholder="Write a comment..."
                            value={commentInputs[post.id] || ''}
                            onChange={(e) => handleCommentTextChange(post.id, e.target.value)}
                            className="flex-1 bg-slate-950 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-green-400"
                          />
                          <Button type="submit" size="sm">Reply</Button>
                        </form>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            ))}
          </div>

        </div>

        {/* Right column sidebar */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 border-white/5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
              <FaUserCheck className="text-green-400" /> Trainer support
            </h4>
            <p className="text-[10px] text-slate-500 leading-relaxed">
              Trainer accounts are highlighted with verified badges. You can share custom routines directly with them or request advice templates.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
