'use client';

import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share, Plus, Search, Bell, Home, Compass, MessageSquare, User } from 'lucide-react';
import { ReactNode } from 'react';

// Button Component
interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: ReactNode;
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  icon,
}: ButtonProps) => {
  const baseClasses = 'font-semibold transition-smooth rounded-lg flex items-center gap-2';
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };
  const variantClasses = {
    primary: 'bg-gradient-vibe hover:shadow-glow-pink text-white',
    secondary: 'bg-vibe-purple hover:bg-vibe-violet text-white',
    outline: 'border-2 border-vibe-pink text-vibe-pink hover:bg-vibe-pink/10',
    ghost: 'bg-white/10 hover:bg-white/20 text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  );
};

// Card Component
interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: 'pink' | 'purple' | 'violet' | 'cyan' | 'none';
}

export const Card = ({ children, className = '', glow = 'none' }: CardProps) => {
  const glowClasses = {
    pink: 'glow-pink',
    purple: 'glow-purple',
    violet: 'glow-violet',
    cyan: 'glow-cyan',
    none: '',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass p-6 rounded-2xl ${glowClasses[glow]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

// Avatar Component
interface AvatarProps {
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  border?: boolean;
  online?: boolean;
  verified?: boolean;
}

export const Avatar = ({ src, size = 'md', border = false, online = false, verified = false }: AvatarProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div className="relative inline-block">
      <div
        className={`${sizeClasses[size]} rounded-full ${border ? 'bg-gradient-vibe p-0.5' : ''} overflow-hidden`}
      >
        <img
          src={src || 'https://images.unsplash.com/photo-1535713566543-cbc4da36064b?q=80&w=100&auto=format&fit=crop'}
          alt="avatar"
          className="w-full h-full rounded-full object-cover"
        />
      </div>
      {online && (
        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
      )}
      {verified && (
        <div className="absolute -bottom-1 -right-1 bg-gradient-vibe rounded-full p-0.5">
          <span className="text-white text-xs">✓</span>
        </div>
      )}
    </div>
  );
};

// Badge Component
interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error';
  icon?: ReactNode;
}

export const Badge = ({ children, variant = 'primary', icon }: BadgeProps) => {
  const variantClasses = {
    primary: 'bg-vibe-pink/20 text-vibe-pink border-vibe-pink/30',
    success: 'bg-green-500/20 text-green-300 border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    error: 'bg-red-500/20 text-red-300 border-red-500/30',
  };

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${variantClasses[variant]}`}>
      {icon}
      {children}
    </div>
  );
};

// Icon Button Component
interface IconButtonProps {
  icon: ReactNode;
  count?: number;
  onClick?: () => void;
  glow?: 'pink' | 'purple' | 'violet' | 'cyan';
}

export const IconButton = ({ icon, count, onClick, glow = 'pink' }: IconButtonProps) => {
  const glowClasses = {
    pink: 'shadow-glow-pink',
    purple: 'shadow-glow-purple',
    violet: 'shadow-glow-violet',
    cyan: 'shadow-glow-cyan',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-2 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 ${glowClasses[glow]} transition-smooth hover:scale-110`}
    >
      <span className="text-2xl">{icon}</span>
      {count !== undefined && <span className="text-xs font-semibold text-white">{count > 999 ? `${(count / 1000).toFixed(1)}K` : count}</span>}
    </motion.button>
  );
};

// Input Component
interface InputProps {
  placeholder?: string;
  icon?: ReactNode;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
}

export const Input = ({ placeholder, icon, value, onChange, type = 'text' }: InputProps) => {
  return (
    <div className="flex items-center gap-3 glass px-4 py-3 rounded-lg">
      {icon && <span className="text-white/60">{icon}</span>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="flex-1 bg-transparent text-white placeholder-white/50 outline-none"
      />
    </div>
  );
};

// Video Card Component
interface VideoCardProps {
  thumbnail: string;
  username: string;
  views: number;
  likes: number;
  isChain?: boolean;
}

export const VideoCard = ({ thumbnail, username, views, likes, isChain = false }: VideoCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="relative overflow-hidden rounded-lg group cursor-pointer"
    >
      <img src={thumbnail} alt="video" className="w-full h-full object-cover group-hover:brightness-75 transition-smooth" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
      <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 group-hover:opacity-100 transition-smooth">
        <p className="text-sm font-semibold">{username}</p>
        <div className="flex justify-between text-xs text-white/80 mt-2">
          <span>👁️ {views.toLocaleString()}</span>
          <span>❤️ {likes.toLocaleString()}</span>
        </div>
      </div>
      {isChain && (
        <div className="absolute top-2 right-2 bg-vibe-pink/80 px-2 py-1 rounded-full text-xs font-semibold text-white">🔗 Chain</div>
      )}
    </motion.div>
  );
};

// Navigation Tab Component
interface NavTabProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export const NavTab = ({ label, isActive = false, onClick }: NavTabProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={`px-4 py-2 font-semibold transition-smooth relative ${isActive ? 'text-vibe-pink' : 'text-white/70 hover:text-white'}`}
    >
      {label}
      {isActive && (
        <motion.div
          layoutId="activeTab"
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-vibe rounded-full"
        />
      )}
    </motion.button>
  );
};

// Notification Item Component
interface NotificationItemProps {
  avatar: string;
  username: string;
  action: string;
  timestamp: string;
  read?: boolean;
  onClick?: () => void;
}

export const NotificationItem = ({ avatar, username, action, timestamp, read = false, onClick }: NotificationItemProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-smooth ${
        read ? 'bg-white/5' : 'bg-vibe-pink/10 border border-vibe-pink/30'
      }`}
    >
      <Avatar src={avatar} size="md" />
      <div className="flex-1">
        <p className="text-white font-semibold text-sm">
          <span className="text-vibe-pink">{username}</span> {action}
        </p>
        <p className="text-white/50 text-xs">{timestamp}</p>
      </div>
      {!read && <div className="w-2 h-2 bg-vibe-pink rounded-full" />}
    </motion.div>
  );
};

// Skeleton Loading Component
export const Skeleton = ({ className = '' }: { className?: string }) => {
  return (
    <motion.div
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 1.5, repeat: Infinity }}
      className={`bg-white/10 rounded-lg ${className}`}
    />
  );
};

// Navigation Icons
export const NavIcons = {
  home: <Home size={24} />,
  explore: <Compass size={24} />,
  create: <Plus size={24} />,
  chat: <MessageSquare size={24} />,
  profile: <User size={24} />,
  search: <Search size={24} />,
  notifications: <Bell size={24} />,
  like: <Heart size={24} />,
  comment: <MessageCircle size={24} />,
  share: <Share size={24} />,
};
