import React from 'react';
import logoImg from '../assets/images/apexdrive_logo_1787602476251.jpg';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showText = true, 
  className = '' 
}) => {
  const sizeMap = {
    sm: 'w-8 h-8 rounded-xl',
    md: 'w-10 h-10 sm:w-11 sm:h-11 rounded-2xl',
    lg: 'w-14 h-14 sm:w-16 sm:h-16 rounded-3xl',
    xl: 'w-20 h-20 sm:w-24 sm:h-24 rounded-3xl'
  };

  const textMap = {
    sm: 'text-base',
    md: 'text-xl sm:text-2xl',
    lg: 'text-3xl sm:text-4xl',
    xl: 'text-4xl sm:text-5xl'
  };

  const subtextMap = {
    sm: 'text-[8px]',
    md: 'text-[9px] sm:text-[10px]',
    lg: 'text-xs',
    xl: 'text-sm'
  };

  return (
    <div className={`flex items-center gap-3 group text-start ${className}`}>
      {/* 3D Metallic Emblem Container with Glowing Red Shadow */}
      <div 
        className={`${sizeMap[size]} relative overflow-hidden bg-black border border-red-500/30 shadow-lg shadow-red-600/20 group-hover:border-red-500 group-hover:shadow-red-600/40 transition-all duration-300 flex-shrink-0 flex items-center justify-center p-0.5`}
      >
        <img 
          src={logoImg} 
          alt="APEXDRIVE Logo" 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center rounded-inherit transition-transform duration-300 group-hover:scale-110"
        />
        {/* Subtle Ambient Radial Overlay */}
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/30 pointer-events-none" />
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className={`flex items-center tracking-wider font-black ${textMap[size]} leading-none`}>
            <span className="text-slate-900 dark:text-white">APEX</span>
            <span className="text-red-600 font-black ms-0.5">DRIVE</span>
          </div>
          <div className={`${subtextMap[size]} uppercase font-extrabold tracking-[0.25em] text-slate-500 dark:text-zinc-400 mt-1 leading-tight`}>
            GLOBAL AUTO PARTS
          </div>
        </div>
      )}
    </div>
  );
};
