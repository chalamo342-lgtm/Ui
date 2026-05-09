'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { IconButton, Avatar, NavTab } from '../shared/UIComponents';
import { Home, Compass, Plus, MessageSquare, User, Search, Bell } from 'lucide-react';

export const HomeFeedScreen = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(1200000);
  const [activeTab, setActiveTab] = useState('for-you');

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col">
      {/* Video Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop"
          alt="video"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      </div>

      {/* Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-20 flex justify-between items-center p-4"
      >
        <h1 className="text-2xl font-bold tracking-wide bg-gradient-vibe bg-clip-text text-transparent">VibeChain</h1>
        <div className="flex gap-3">
          <button className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:scale-110 transition">
            <Search size={18} className="text-white" />
          </button>
          <button className="w-9 h-9 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:scale-110 transition">
            <Bell size={18} className="text-white" />
          </button>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-20 flex gap-4 px-4 py-2 border-b border-white/10"
      >
        <NavTab label="For You" isActive={activeTab === 'for-you'} onClick={() => setActiveTab('for-you')} />
        <NavTab label="Following" isActive={activeTab === 'following'} onClick={() => setActiveTab('following')} />
      </motion.div>

      {/* Center Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="relative z-20 flex-1 flex flex-col justify-end p-4 pb-28"
      >
        <div className="space-y-4">
          {/* Live Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-vibe-pink/20 border border-vibe-pink/30 w-fit">
            <span className="w-2 h-2 bg-vibe-pink rounded-full animate-pulse" />
            <span className="text-vibe-pink text-xs font-semibold">LIVE CHAIN</span>
          </div>

          {/* Title */}
          <h2 className="text-4xl font-black leading-tight text-white">Continue the vibe.</h2>

          {/* Description */}
          <p className="text-white/70 text-sm leading-relaxed max-w-xs">
            A new generation social video network where stories continue together.
          </p>

          {/* Creator Info */}
          <div className="flex items-center gap-2 pt-2">
            <Avatar size="md" border />
            <div>
              <p className="text-white font-semibold text-sm">Alex Creator</p>
              <p className="text-white/60 text-xs">@alexcreator • 2.5M followers</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Action Buttons */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute right-4 bottom-24 z-20 flex flex-col gap-4"
      >
        <IconButton
          icon={liked ? '❤️' : '🤍'}
          count={likeCount}
          onClick={handleLike}
          glow={liked ? 'pink' : 'purple'}
        />
        <IconButton icon="💬" count={24000} glow="violet" />
        <IconButton icon="🔗" glow="cyan" />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-gradient-vibe flex items-center justify-center text-2xl shadow-glow-pink transition-smooth hover:scale-110 animate-pulse"
        >
          ➕
        </motion.button>
      </motion.div>

      {/* Bottom Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-0 left-0 right-0 z-20 bg-black/40 backdrop-blur-2xl border-t border-white/10 px-4 py-3 flex justify-between items-center"
      >
        <button className="flex flex-col items-center gap-1 text-vibe-pink">
          <Home size={20} />
          <span className="text-xs font-semibold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition">
          <Compass size={20} />
          <span className="text-xs font-semibold">Explore</span>
        </button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="relative -mt-6 flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-vibe flex items-center justify-center text-3xl shadow-glow-pink">
            ▶
          </div>
        </motion.button>
        <button className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition">
          <MessageSquare size={20} />
          <span className="text-xs font-semibold">Chat</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-white/70 hover:text-white transition">
          <User size={20} />
          <span className="text-xs font-semibold">Profile</span>
        </button>
      </motion.div>
    </div>
  );
};
