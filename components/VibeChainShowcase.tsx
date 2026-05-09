'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LoginScreen } from './screens/LoginScreen';
import { HomeFeedScreen } from './screens/HomeFeedScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { ChainDetailScreen } from './screens/ChainDetailScreen';
import { RecordScreen } from './screens/RecordScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const screens = [
  { id: 1, name: 'Onboarding', component: OnboardingScreen },
  { id: 2, name: 'Login', component: LoginScreen },
  { id: 3, name: 'Home Feed', component: HomeFeedScreen },
  { id: 4, name: 'Explore', component: ExploreScreen },
  { id: 5, name: 'Chain Detail', component: ChainDetailScreen },
  { id: 6, name: 'Record', component: RecordScreen },
  { id: 7, name: 'Profile', component: ProfileScreen },
  { id: 8, name: 'Notifications', component: NotificationsScreen },
];

export default function VibeChainShowcase() {
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0);

  const currentScreen = screens[currentScreenIndex];
  const CurrentComponent = currentScreen.component;

  const goToNext = () => {
    setCurrentScreenIndex((prev) => (prev + 1) % screens.length);
  };

  const goToPrevious = () => {
    setCurrentScreenIndex((prev) => (prev - 1 + screens.length) % screens.length);
  };

  const goToScreen = (index: number) => {
    setCurrentScreenIndex(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-purple-900/10 to-black p-6 flex flex-col">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl font-black bg-gradient-vibe bg-clip-text text-transparent mb-2">VibeChain</h1>
        <p className="text-white/70 text-lg">Social Video Platform UI/UX</p>
        <p className="text-white/50 text-sm mt-2">Build the chain. Keep the vibe going.</p>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center gap-8 mb-8">
        {/* Previous Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToPrevious}
          className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-vibe hover:shadow-glow-pink transition"
        >
          <ChevronLeft size={24} className="text-white" />
        </motion.button>

        {/* Phone Frame */}
        <motion.div
          key={currentScreenIndex}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="w-[360px] h-[740px] rounded-[40px] border-8 border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Phone Top Bar */}
          <div className="bg-black/80 px-4 py-2 flex justify-between items-center text-white/80 text-xs font-semibold">
            <span>9:41</span>
            <div className="flex gap-1">
              <span>📶</span>
              <span>📡</span>
              <span>🔋</span>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 overflow-hidden">
            <CurrentComponent />
          </div>
        </motion.div>

        {/* Next Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToNext}
          className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-gradient-vibe hover:shadow-glow-pink transition"
        >
          <ChevronRight size={24} className="text-white" />
        </motion.button>
      </div>

      {/* Screen Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        {/* Current Screen Info */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">{currentScreen.name}</h2>
          <p className="text-white/60 text-sm">Screen {currentScreenIndex + 1} of {screens.length}</p>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToPrevious}
            className="px-6 py-2 glass rounded-lg text-white font-semibold hover:border-vibe-pink/50 transition lg:hidden"
          >
            ← Previous
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={goToNext}
            className="px-6 py-2 bg-gradient-vibe rounded-lg text-white font-semibold hover:shadow-glow-pink transition lg:hidden"
          >
            Next →
          </motion.button>
        </div>

        {/* Screen Grid Navigation */}
        <div className="flex justify-center flex-wrap gap-2">
          {screens.map((screen, index) => (
            <motion.button
              key={screen.id}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => goToScreen(index)}
              className={`w-10 h-10 rounded-lg font-bold transition ${
                index === currentScreenIndex
                  ? 'bg-gradient-vibe text-white shadow-glow-pink'
                  : 'glass text-white/70 hover:text-white'
              }`}
            >
              {screen.id}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Footer Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center text-white/50 text-xs space-y-1"
      >
        <p>🎨 Complete React UI/UX Component Library</p>
        <p>Built with Next.js • Tailwind CSS • Framer Motion</p>
        <p>© 2025 VibeChain - Build the chain. Keep the vibe going.</p>
      </motion.div>
    </div>
  );
}
