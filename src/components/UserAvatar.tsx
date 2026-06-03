import React from 'react';
import { User } from '../types';

interface UserAvatarProps {
  user: User;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function UserAvatar({ user, className = '', size = 'md' }: UserAvatarProps) {
  const sizeClasses = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl',
  };

  const currentSize = sizeClasses[size];

  // If user has uploaded a custom profile photo, render it
  if (user.profilePhotoUrl) {
    return (
      <div className={`rounded-full overflow-hidden border border-emerald-500 bg-white shadow-sm flex items-center justify-center shrink-0 ${currentSize} ${className}`}>
        <img 
          src={user.profilePhotoUrl} 
          alt={user.name} 
          className="w-full h-full object-cover" 
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  // Draw the exact custom high-fidelity vector avatar from the photo by default
  return (
    <div className={`rounded-full overflow-hidden border-2 border-emerald-500 bg-white shadow-sm flex items-center justify-center shrink-0 ${currentSize} ${className}`}>
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Background gradient */}
        <defs>
          <radialGradient id="avatarBgGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fefefe" />
            <stop offset="100%" stopColor="#d1fae5" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#avatarBgGrad)" />

        {/* T-Shirt (Olive-Green matching the photo) */}
        <path d="M 24 88 Q 50 75 76 88 L 86 100 L 14 100 Z" fill="#606c38" />
        <path d="M 36 80.5 Q 50 85.5 64 80.5" fill="none" stroke="#283618" strokeWidth="2" />

        {/* Neck */}
        <rect x="42" y="65" width="16" height="18" fill="#e2b18f" rx="3" />
        <path d="M 42 74 Q 50 77 58 74" fill="none" stroke="#c19373" strokeWidth="1.2" strokeLinecap="round" />

        {/* Ears */}
        <circle cx="27" cy="49" r="6" fill="#e2b18f" stroke="#c19373" strokeWidth="1" />
        <circle cx="73" cy="49" r="6" fill="#e2b18f" stroke="#c19373" strokeWidth="1" />

        {/* Head shape with prominent chin/high forehead scale */}
        <path d="M 31 43 Q 29 20 50 19 Q 71 20 69 43 Q 69 68 50 68 Q 31 68 31 43 Z" fill="#eab694" stroke="#c19373" strokeWidth="1" />

        {/* Hair - Slicked/combed back black hair matching high forehead */}
        <path d="M 30 31.5 Q 30 13.5 50 11.5 Q 70 13.5 70 31.5 Q 60 26.5 50 28.5 Q 40 26.5 30 31.5 Z" fill="#111111" />

        {/* Eyes looking straight ahead */}
        {/* Left Eye */}
        <ellipse cx="41.5" cy="45.5" rx="5" ry="3.5" fill="#ffffff" stroke="#111111" strokeWidth="1.5" />
        <circle cx="41.5" cy="45.5" r="2.2" fill="#111111" />
        {/* Right Eye */}
        <ellipse cx="58.5" cy="45.5" rx="5" ry="3.5" fill="#ffffff" stroke="#111111" strokeWidth="1.5" />
        <circle cx="58.5" cy="45.5" r="2.2" fill="#111111" />

        {/* SIGNATURE HIGH ARCHED SKEW EYEBROWS FROM THE ATTACHMENT */}
        {/* Left eyebrow (Extremely high up and angularly arched) */}
        <path d="M 32.5 28.5 Q 40.5 19.5 48.5 26.5" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />
        {/* Right eyebrow (Extremely high up and angularly arched) */}
        <path d="M 51.5 26.5 Q 59.5 19.5 67.5 28.5" fill="none" stroke="#111111" strokeWidth="3" strokeLinecap="round" />

        {/* Nose */}
        <path d="M 48 48.5 L 50 55 L 52 48.5" fill="none" stroke="#b98866" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Comical proud smirk/puckered lips details */}
        <path d="M 42.5 59.5 Q 50 53 57.5 59.5" fill="none" stroke="#bf7563" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 44.5 59 Q 50 61 55.5 59" fill="none" stroke="#111111" strokeWidth="1.5" strokeLinecap="round" />

        {/* Subtle comical facial expression detail lines */}
        <path d="M 38 37.5 Q 50 35.5 62 37.5" fill="none" stroke="#b98866" strokeWidth="0.8" strokeLinecap="round" opacity="0.4" />
        <path d="M 50 23.5 Q 50 25.5 50 25.5" fill="none" stroke="#b98866" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
      </svg>
    </div>
  );
}
