'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { NavTab, NotificationItem } from '../shared/UIComponents';

export const NotificationsScreen = () => {
  const [activeTab, setActiveTab] = useState('all');

  const notifications = [
    {
      id: 1,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
      username: 'Alex Creator',
      action: 'liked your video',
      timestamp: '2m ago',
      read: false,
      type: 'like',
    },
    {
      id: 2,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
      username: 'Jordan',
      action: 'commented on your video',
      timestamp: '15m ago',
      read: false,
      type: 'comment',
    },
    {
      id: 3,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop',
      username: 'Creative Soul',
      action: 'started following you',
      timestamp: '1h ago',
      read: false,
      type: 'follow',
    },
    {
      id: 4,
      avatar: 'https://images.unsplash.com/photo-1517841905240-1c01a6b0b0a1?q=80&w=100&auto=format&fit=crop',
      username: 'Vibe Master',
      action: 'added you to a chain',
      timestamp: '3h ago',
      read: true,
      type: 'chain',
    },
  ];

  return (
    <div className="relative w-full h-full bg-black overflow-y-auto flex flex-col p-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-black to-pink-900/10" />

      {/* Content */}
      <div className="relative z-10 space-y-4">
        {/* Header */}
        <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-black text-white">
          Notifications
        </motion.h1>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex gap-4 border-b border-white/10 pb-2"
        >
          <NavTab label="All" isActive={activeTab === 'all'} onClick={() => setActiveTab('all')} />
          <NavTab label="Likes" isActive={activeTab === 'likes'} onClick={() => setActiveTab('likes')} />
          <NavTab label="Comments" isActive={activeTab === 'comments'} onClick={() => setActiveTab('comments')} />
          <NavTab label="Follows" isActive={activeTab === 'follows'} onClick={() => setActiveTab('follows')} />
        </motion.div>

        {/* Notification List */}
        <div className="space-y-2">
          {notifications.map((notif, i) => (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.05 }}
            >
              <NotificationItem
                avatar={notif.avatar}
                username={notif.username}
                action={notif.action}
                timestamp={notif.timestamp}
                read={notif.read}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
