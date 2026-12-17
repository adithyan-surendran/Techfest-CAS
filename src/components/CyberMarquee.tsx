import React from 'react';
import { Sparkles, Trophy, Zap, Gamepad2, Code2, Flame, Cpu, Camera } from 'lucide-react';
import { FORMATTED_PRIZE_POOL } from '../data/events';

export const CyberMarquee: React.FC = () => {
  const marqueeItems = [
    { text: `${FORMATTED_PRIZE_POOL} CASH REWARDS`, icon: Trophy, color: 'text-amber-400' },
    { text: 'ONLINE REG ENDS JAN 6 • SPOT REGISTRATION AVAILABLE', icon: Zap, color: 'text-amber-300' },
    { text: 'EVENTS ₹50/HEAD • FACE PAINTING ₹50/TEAM • WORKSHOPS ₹50/₹100', icon: Zap, color: 'text-cyber-cyan' },
    { text: 'MERN STACK • STRATEGIC PROMPTING • GIT & GITHUB • OFFENSO HACKING', icon: Cpu, color: 'text-cyan-400' },
    { text: 'BGMI • PES • MINI MILITIA', icon: Gamepad2, color: 'text-cyber-pink' },
    { text: 'HACKATHON • DEBUGGING • OUTPUT PREDICTION', icon: Code2, color: 'text-emerald-400' },
    { text: 'PHOTOGRAPHY • REEL MAKING • FACE PAINTING', icon: Camera, color: 'text-purple-400' },
    { text: 'JANUARY 7 & 8, 2027', icon: Flame, color: 'text-rose-400' },
    { text: 'CAS VAZHAKKAD (IHRD)', icon: Sparkles, color: 'text-cyber-cyan' },
  ];

  return (
    <div className="relative w-full overflow-hidden py-3.5 bg-gradient-to-r from-[#061c2c]/95 via-[#0b1224]/95 to-[#1b0b2e]/95 border-y border-cyan-500/30 shadow-[0_0_25px_rgba(0,240,255,0.1)]">
      {/* Laser accent edges */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

      {/* Infinite Scrolling Ticker Track: hardware-accelerated for iOS */}
      <div className="flex w-max animate-marquee space-x-8 select-none will-change-transform transform-gpu">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex items-center gap-2.5 font-cyber text-xs uppercase tracking-wider text-slate-200">
              <Icon className={`w-3.5 h-3.5 ${item.color}`} />
              <span>{item.text}</span>
              <span className="text-slate-600 font-mono">•</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};