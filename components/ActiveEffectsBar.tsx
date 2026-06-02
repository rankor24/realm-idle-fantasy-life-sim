
import React from 'react';
import { GameState } from '../types';

export const ActiveEffectsBar: React.FC<{ activeEffects: GameState['activeEffects'] }> = ({ activeEffects }) => {
  if (activeEffects.length === 0) return null;
  return (
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {activeEffects.map(eff => {
              const timeLeft = Math.max(0, Math.ceil((eff.expiresAt - Date.now()) / 1000));
              return (
                <div key={eff.id} className="bg-indigo-900 border border-indigo-500 px-2 py-1 rounded text-xs flex items-center gap-2 min-w-fit shadow-md">
                    <span className="font-bold text-indigo-200">{eff.name}</span>
                    <span className="text-white font-mono">{timeLeft}s</span>
                </div>
              );
          })}
      </div>
  );
};
