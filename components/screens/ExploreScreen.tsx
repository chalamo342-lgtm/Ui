'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Input, VideoCard, Avatar, Badge } from '../shared/UIComponents';
import { Search } from 'lucide-react';

export const ExploreScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const trendingChains = [
    {
      title: 'Dance Challenge 2025',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop',
      participants: 1200,
      views: 5200000,
    },
    {
      title: 'Singing Duet Chain',
      thumbnail: 'https://images.unsplash.com/photo-1516997121675-4f9b4ce4a404?q=80&w=400&auto=format&fit=crop',
      participants: 800,
      views: 3100000,
    },
    {
      title: 'Comedy Skit Chain',
      thumbnail: 'https://images.unsplash.com/photo-1530268729831-4ca6db87f0ca?q=80&w=400&auto=format&fit=crop',
      participants: 950,
      views: 4800000,
    },
  ];

  const topCreators = [
    { name: 'Alex Vibe', followers: '2.5M', verified: true },
    { name: 'Creative Soul', followers: '1.8M', verified: true },
    { name: 'Vibe Master', followers: '1.2M', verified: false },
  ];

  const categories = ['Dance', 'Music', 'Comedy', 'Gaming', 'Beauty', 'Food', 'Travel', 'Sports'];

  return (
    <div className="relative w-full h-full bg-black overflow-y-auto flex flex-col p-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-black to-pink-900/10" />

      {/* Content */}
      <div className="relative z-10 space-y-6">
        {/* Search Bar */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <Input
            placeholder="Search chains, creators, sounds"
            icon={<Search size={18} />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </motion.div>

        {/* Trending Section */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          <h2 className="text-lg font-bold text-white mb-3">🔥 Trending Chains</h2>
          <div className="space-y-3">
            {trendingChains.map((chain, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-lg overflow-hidden group cursor-pointer hover:border-vibe-pink/50 transition"
              >
                <div className="flex gap-3">
                  <img src={chain.thumbnail} alt={chain.title} className="w-20 h-20 object-cover rounded-lg" />
                  <div className="flex-1 p-2 flex flex-col justify-between">
                    <div>
                      <p className="font-semibold text-white text-sm">{chain.title}</p>
                      <p className="text-white/60 text-xs">{chain.participants.toLocaleString()} joined</p>
                    </div>
                    <p className="text-vibe-pink text-xs font-semibold">👁️ {chain.views.toLocaleString()}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Creators */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          <h2 className="text-lg font-bold text-white mb-3">⭐ Top Creators</h2>
          <div className="space-y-2">
            {topCreators.map((creator, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="flex items-center justify-between glass p-3 rounded-lg group cursor-pointer hover:border-vibe-pink/50 transition"
              >
                <div className="flex items-center gap-3">
                  <Avatar size="md" verified={creator.verified} />
                  <div>
                    <p className="font-semibold text-white text-sm">{creator.name}</p>
                    <p className="text-white/60 text-xs">{creator.followers} followers</p>
                  </div>
                </div>
                <button className="px-3 py-1 bg-gradient-vibe rounded-full text-white text-xs font-semibold hover:shadow-glow-pink transition">
                  Follow
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <h2 className="text-lg font-bold text-white mb-3">📂 Browse Categories</h2>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((category, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                className="glass p-4 rounded-lg hover:border-vibe-pink/50 transition text-white font-semibold"
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
