'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button, Avatar } from '../shared/UIComponents';

export const ChainDetailScreen = () => {
  const [joined, setJoined] = useState(false);

  const chainCreators = [
    { name: 'Alex', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop', duration: '0:30' },
    { name: 'Jordan', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop', duration: '0:45' },
    { name: 'Sam', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop', duration: '0:35' },
    { name: '?', avatar: '', duration: '?' },
  ];

  return (
    <div className="relative w-full h-full bg-black overflow-y-auto flex flex-col p-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-black to-pink-900/10" />

      {/* Content */}
      <div className="relative z-10 space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Dance Challenge</h1>
          <p className="text-white/60 text-sm mt-1">Started by @alexcreator • 2 days ago</p>
        </motion.div>

        {/* Video Preview */}
        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=400&auto=format&fit=crop"
          alt="chain preview"
          className="w-full rounded-lg aspect-video object-cover"
        />

        {/* Chain Timeline */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="space-y-4">
          <h2 className="text-lg font-bold text-white">🔗 Video Chain Timeline</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-vibe" />

            {/* Timeline Items */}
            <div className="space-y-4">
              {chainCreators.map((creator, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="flex gap-4 relative"
                >
                  {/* Node */}
                  <div className="w-12 h-12 rounded-full bg-black border-2 border-gradient-vibe flex items-center justify-center flex-shrink-0 z-10">
                    {creator.avatar ? (
                      <img src={creator.avatar} alt={creator.name} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <span className="text-xl">+</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="glass p-3 rounded-lg flex-1 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-white text-sm">{creator.name}</p>
                      <p className="text-white/60 text-xs">Duration: {creator.duration}</p>
                    </div>
                    {creator.duration !== '?' && (
                      <Badge variant="primary" icon="✅">
                        Done
                      </Badge>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="grid grid-cols-3 gap-3">
          <div className="glass p-4 rounded-lg text-center">
            <p className="text-2xl font-black text-vibe-pink">1.2M</p>
            <p className="text-white/60 text-xs">Total Views</p>
          </div>
          <div className="glass p-4 rounded-lg text-center">
            <p className="text-2xl font-black text-vibe-purple">2.5K</p>
            <p className="text-white/60 text-xs">Videos Added</p>
          </div>
          <div className="glass p-4 rounded-lg text-center">
            <p className="text-2xl font-black text-vibe-violet">98%</p>
            <p className="text-white/60 text-xs">Completion</p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Button
            variant={joined ? 'secondary' : 'primary'}
            size="lg"
            onClick={() => setJoined(!joined)}
            className="w-full justify-center"
          >
            {joined ? '✅ Joined Chain' : '🎬 Join Chain'}
          </Button>
        </motion.div>

        {joined && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-4 rounded-lg text-center"
          >
            <p className="text-white text-sm font-semibold">🎉 It's Your Turn!</p>
            <p className="text-white/60 text-xs mt-2">You have 24 hours to add your video</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
