'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button, Avatar, VideoCard, NavTab } from '../shared/UIComponents';
import { MessageCircle, Phone, Video } from 'lucide-react';

export const ProfileScreen = () => {
  const [activeTab, setActiveTab] = useState('videos');
  const [isFollowing, setIsFollowing] = useState(false);

  const videos = [
    {
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=200&auto=format&fit=crop',
      username: '@creator',
      views: 1200000,
      likes: 450000,
    },
    {
      thumbnail: 'https://images.unsplash.com/photo-1516997121675-4f9b4ce4a404?q=80&w=200&auto=format&fit=crop',
      username: '@creator',
      views: 850000,
      likes: 320000,
    },
    {
      thumbnail: 'https://images.unsplash.com/photo-1530268729831-4ca6db87f0ca?q=80&w=200&auto=format&fit=crop',
      username: '@creator',
      views: 2100000,
      likes: 780000,
    },
    {
      thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=200&auto=format&fit=crop',
      username: '@creator',
      views: 1500000,
      likes: 560000,
    },
  ];

  return (
    <div className="relative w-full h-full bg-black overflow-y-auto flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-black to-pink-900/10" />

      {/* Content */}
      <div className="relative z-10 p-4 space-y-6">
        {/* Profile Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="mb-4 flex justify-center">
            <Avatar size="xl" border online />
          </div>
          <h1 className="text-2xl font-black text-white">Alex Creator</h1>
          <p className="text-white/60 text-sm">@alexcreator • Dancer & Content Creator</p>
          <p className="text-white/50 text-xs mt-2">🌍 Global | 🎬 Creating magic 🎥✨</p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2"
        >
          <Button
            variant={isFollowing ? 'outline' : 'primary'}
            size="sm"
            onClick={() => setIsFollowing(!isFollowing)}
            className="flex-1 justify-center"
          >
            {isFollowing ? 'Following' : 'Follow'}
          </Button>
          <Button variant="outline" size="sm" className="flex-1 justify-center" icon={<MessageCircle size={16} />}>
            Message
          </Button>
          <button className="px-3 py-2 glass rounded-lg hover:border-vibe-pink/50 transition">
            <Phone size={18} className="text-white" />
          </button>
          <button className="px-3 py-2 glass rounded-lg hover:border-vibe-pink/50 transition">
            <Video size={18} className="text-white" />
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-4 gap-2"
        >
          <div className="glass p-3 rounded-lg text-center">
            <p className="text-lg font-black text-vibe-pink">2.5M</p>
            <p className="text-white/60 text-xs">Followers</p>
          </div>
          <div className="glass p-3 rounded-lg text-center">
            <p className="text-lg font-black text-vibe-purple">480K</p>
            <p className="text-white/60 text-xs">Following</p>
          </div>
          <div className="glass p-3 rounded-lg text-center">
            <p className="text-lg font-black text-vibe-violet">28M</p>
            <p className="text-white/60 text-xs">Likes</p>
          </div>
          <div className="glass p-3 rounded-lg text-center">
            <p className="text-lg font-black text-vibe-cyan">145</p>
            <p className="text-white/60 text-xs">Chains</p>
          </div>
        </motion.div>

        {/* Content Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-4 border-b border-white/10 pb-2"
        >
          <NavTab label="Videos" isActive={activeTab === 'videos'} onClick={() => setActiveTab('videos')} />
          <NavTab label="Chains" isActive={activeTab === 'chains'} onClick={() => setActiveTab('chains')} />
          <NavTab label="Saved" isActive={activeTab === 'saved'} onClick={() => setActiveTab('saved')} />
        </motion.div>

        {/* Video Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-2"
        >
          {videos.map((video, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.05 }}
            >
              <VideoCard {...video} isChain={i % 3 === 0} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
