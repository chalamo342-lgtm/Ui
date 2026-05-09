'use client';

import { motion } from 'framer-motion';
import { Button, Input } from '../shared/UIComponents';
import { Mail, Lock } from 'lucide-react';

interface LoginScreenProps {
  onNext?: () => void;
}

export const LoginScreen = ({ onNext }: LoginScreenProps) => {
  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between h-full p-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-white/60 text-sm">Continue your vibe journey</p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Email */}
          <Input placeholder="Email address" icon={<Mail size={20} />} type="email" />

          {/* Password */}
          <Input placeholder="Password" icon={<Lock size={20} />} type="password" />

          {/* Login Button */}
          <Button variant="primary" size="lg" onClick={onNext} className="w-full justify-center">
            Sign In
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/50 text-xs">or continue with</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2">
            <Button variant="outline" size="lg" className="w-full justify-center">
              🔵 Google
            </Button>
            <Button variant="outline" size="lg" className="w-full justify-center">
              🍎 Apple
            </Button>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-white/50 text-xs text-center"
        >
          By signing in, you agree to our Terms & Privacy Policy
        </motion.p>
      </div>
    </div>
  );
};
