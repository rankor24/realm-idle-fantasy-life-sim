import React, { useEffect, useState } from 'react';
import { ActionLog } from '../types';

interface Props {
  logs: ActionLog[];
}

interface Floater {
  id: number;
  text: string;
  type: ActionLog['type'];
  x: number; // Percentage
  y: number; // Percentage
}

export const FloatingText: React.FC<Props> = ({ logs }) => {
  const [floaters, setFloaters] = useState<Floater[]>([]);

  useEffect(() => {
    if (logs.length === 0) return;
    const latest = logs[0];
    // Filter old logs
    if (Date.now() - latest.timestamp > 500) return; 

    // Randomize position slightly around the center/bottom
    const xPos = 50 + (Math.random() * 40 - 20); // 30% to 70%
    const yPos = 80 + (Math.random() * 10 - 5);  // 75% to 85%

    const newFloater: Floater = {
      id: Math.random(),
      text: latest.message,
      type: latest.type,
      x: xPos,
      y: yPos
    };

    setFloaters(prev => [...prev, newFloater]);

    // Cleanup
    setTimeout(() => {
      setFloaters(prev => prev.filter(f => f.id !== newFloater.id));
    }, 1500); // 1.5s duration matched with animation
  }, [logs]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {floaters.map(f => (
        <div
          key={f.id}
          className={`absolute transform -translate-x-1/2 flex items-center gap-1 font-bold whitespace-nowrap px-3 py-1 rounded-full backdrop-blur-sm shadow-sm border border-white/10 ${
             f.type === 'gain' ? 'text-emerald-300 bg-emerald-900/60 text-sm' :
             f.type === 'combat' ? 'text-red-300 bg-red-900/60 text-lg border-red-500/30' : 
             f.type === 'magic' ? 'text-indigo-300 bg-indigo-900/60 text-sm' : 
             f.type === 'error' ? 'text-white bg-red-600/80 text-xs' : 
             f.type === 'danger' ? 'text-red-500 font-black text-xl bg-transparent shadow-none border-none' :
             'text-gray-300 bg-gray-900/80 text-xs'
          }`}
          style={{ 
             left: `${f.x}%`, 
             top: `${f.y}%`,
             animation: `floatUp 1.5s cubic-bezier(0, 0, 0.2, 1) forwards` 
          }}
        >
          {f.type === 'gain' && <span className="text-emerald-400">+</span>}
          {f.type === 'combat' && <span>⚔️</span>}
          {f.type === 'danger' && <span>💥</span>}
          {f.text}
        </div>
      ))}
    </div>
  );
};