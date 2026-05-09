'use client';

import { motion } from 'framer-motion';
import { Button } from '../shared/UIComponents';

interface OnboardingScreenProps {
  onNext?: () => void;
}

export const OnboardingScreen = ({ onNext }: OnboardingScreenProps) => {
  const features = [
    { icon: '🎥', title: 'Create Videos', description: 'Record and share your story' },
    { icon: '🔗', title: 'Build Chains', description: 'Continue video stories with friends' },
    { icon: '🌍', title: 'Global Community', description: 'Connect with creators worldwide' },
    { icon: '✨', title: 'Express Yourself', description: 'Share your unique vibe' },
  ];

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 100 }}
          className="text-center"
        >
          <div className="inline-block bg-gradient-vibe p-4 rounded-2xl mb-4">
            <span className="text-4xl">🔗</span>
          </div>
          <h1 className="text-4xl font-black bg-gradient-vibe bg-clip-text text-transparent">VibeChain</h1>
          <p className="text-white/70 text-sm mt-2">Build the chain. Keep the vibe going.</p>
        </motion.div>

        {/* Features */}
        <div className="space-y-4 my-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 items-start glass p-4 rounded-xl"
            >
              <span className="text-3xl">{feature.icon}</span>
              <div>
                <p className="font-semibold text-white text-sm">{feature.title}</p>
                <p className="text-white/60 text-xs">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button variant="primary" size="lg" onClick={onNext} className="w-full justify-center">
            Get Started
          </Button>
          <p className="text-white/50 text-xs text-center mt-3">Already have an account? Sign in</p>
        </motion.div>
      </div>
    </div>
  );
};
