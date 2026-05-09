'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Button, NavTab } from '../shared/UIComponents';
import { Zap, RotateCw } from 'lucide-react';

export const RecordScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [selectedMode, setSelectedMode] = useState('record');
  const [selectedEffect, setSelectedEffect] = useState('normal');

  const effects = [
    { id: 'normal', label: 'Normal', icon: '✨' },
    { id: 'retro', label: 'Retro', icon: '📼' },
    { id: 'neon', label: 'Neon', icon: '🌌' },
    { id: 'film', label: 'Film', icon: '🎬' },
    { id: 'bw', label: 'B&W', icon: '⬜' },
  ];

  return (
    <div className="relative w-full h-full bg-black overflow-hidden flex flex-col">
      {/* Camera Frame */}
      <div className="flex-1 bg-gradient-to-br from-black via-purple-900/20 to-black relative flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-full h-full absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.1)_0%,transparent_70%)]"
        />

        {/* Focus Point */}
        <motion.div
          animate={{ scale: [1, 0.8, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-20 h-20 border-2 border-vibe-pink rounded-full absolute"
        />

        {/* Recording Indicator */}
        {isRecording && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-6 left-6 flex items-center gap-2 bg-red-500/80 px-3 py-1 rounded-full"
          >
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm font-semibold">REC</span>
            <span className="text-white text-xs font-mono">{Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}</span>
          </motion.div>
        )}

        {/* Camera Controls */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="absolute top-6 right-6 flex gap-2">
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:scale-110 transition">
            <Zap size={20} className="text-white" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:scale-110 transition">
            <RotateCw size={20} className="text-white" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-black/60 backdrop-blur-lg border-t border-white/10 p-4 space-y-4"
      >
        {/* Mode Tabs */}
        <div className="flex gap-2 border-b border-white/10 pb-2">
          <NavTab label="Record" isActive={selectedMode === 'record'} onClick={() => setSelectedMode('record')} />
          <NavTab label="Upload" isActive={selectedMode === 'upload'} onClick={() => setSelectedMode('upload')} />
          <NavTab label="Draft" isActive={selectedMode === 'draft'} onClick={() => setSelectedMode('draft')} />
        </div>

        {/* Effects Carousel */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {effects.map((effect) => (
            <motion.button
              key={effect.id}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedEffect(effect.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-semibold text-sm transition ${
                selectedEffect === effect.id
                  ? 'bg-gradient-vibe text-white shadow-glow-pink'
                  : 'bg-white/10 text-white/70 hover:text-white'
              }`}
            >
              {effect.icon} {effect.label}
            </motion.button>
          ))}
        </div>

        {/* Recording Button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setIsRecording(!isRecording);
            if (!isRecording) setRecordingTime(0);
          }}
          className={`w-full py-3 rounded-lg font-bold text-white transition flex items-center justify-center gap-2 ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50'
              : 'bg-gradient-vibe hover:shadow-glow-pink'
          }`}
        >
          {isRecording ? (
            <>
              <div className="w-2 h-2 bg-white rounded-full" />
              Stop Recording
            </>
          ) : (
            <>
              <span className="text-xl">●</span>
              Start Recording
            </>
          )}
        </motion.button>

        {/* Next Button */}
        {!isRecording && (
          <Button variant="outline" size="md" className="w-full justify-center">
            Next
          </Button>
        )}
      </motion.div>
    </div>
  );
};
