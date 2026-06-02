
import React, { useState } from 'react';
import { GameState, Spell, SkillType, MagicSchool, EffectType } from '../types';
import { SPELLS } from '../constants';
import { ActiveEffectsBar } from './ActiveEffectsBar';

interface Props {
  gameState: GameState;
  castSpell: (spell: Spell) => void;
  startTraining: (skill: SkillType) => void; 
  stopAction: () => void;
}

const SCHOOL_THEMES: Record<MagicSchool, { color: string, icon: string, bg: string }> = {
    [MagicSchool.PYROMANCY]: { color: 'text-red-400', icon: '🔥', bg: 'bg-red-900/20 border-red-500/30' },
    [MagicSchool.CRYOMANCY]: { color: 'text-cyan-300', icon: '❄️', bg: 'bg-cyan-900/20 border-cyan-500/30' },
    [MagicSchool.GEOMANCY]: { color: 'text-stone-400', icon: '⛰️', bg: 'bg-stone-800/40 border-stone-500/30' },
    [MagicSchool.AEROMANCY]: { color: 'text-sky-300', icon: '⚡', bg: 'bg-sky-900/20 border-sky-500/30' },
    [MagicSchool.ARCANE]: { color: 'text-purple-400', icon: '🔮', bg: 'bg-purple-900/20 border-purple-500/30' },
};

export const MagicView: React.FC<Props> = ({ gameState, castSpell, startTraining, stopAction }) => {
  const [activeSchool, setActiveSchool] = useState<MagicSchool>(MagicSchool.ARCANE);
  const isStudying = gameState.activeTask?.type === 'TRAINING' && gameState.activeTask?.id === SkillType.MAGIC;

  return (
      <div className="p-4 pb-24 animate-fade-in max-w-5xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg border border-indigo-900 mb-6 relative overflow-hidden shadow-lg">
               
               {/* Header */}
               <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 relative z-10 gap-4">
                   <div>
                       <h2 className="text-3xl font-bold text-indigo-400 flex items-center gap-3">
                           <span className="text-4xl">🔮</span> Grimoire
                       </h2>
                       <p className="text-gray-400 text-sm mt-1">Unlock secrets and train your magical prowess. Combat spells must be cast in the Dungeon.</p>
                   </div>
                   <div className="w-full md:w-auto">
                       <ActiveEffectsBar activeEffects={gameState.activeEffects} />
                   </div>
               </div>

               {/* Training Action */}
               <div className="mb-8 z-10 relative">
                   {isStudying ? (
                       <button onClick={stopAction} className="w-full bg-indigo-900/50 border border-indigo-500 text-indigo-300 py-3 rounded-lg animate-pulse font-bold shadow-lg">
                           Studying Ancient Texts... (Click to Stop)
                       </button>
                   ) : (
                       <button 
                           onClick={() => startTraining(SkillType.MAGIC)}
                           disabled={!!gameState.activeTask}
                           className="w-full bg-gray-700 hover:bg-gray-600 text-gray-200 py-3 rounded-lg border border-gray-600 font-bold disabled:opacity-50 transition-colors shadow"
                        >
                           Study in Library (+XP/s)
                       </button>
                   )}
               </div>

               {/* School Tabs */}
               <div className="flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-thin scrollbar-thumb-gray-700">
                   {Object.values(MagicSchool).map(school => (
                       <button
                           key={school}
                           onClick={() => setActiveSchool(school)}
                           className={`px-4 py-2 rounded-full border text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                               activeSchool === school 
                               ? 'bg-gray-100 text-gray-900 border-white scale-105' 
                               : 'bg-gray-900 text-gray-500 border-gray-700 hover:text-gray-300'
                           }`}
                       >
                           <span className="mr-2">{SCHOOL_THEMES[school].icon}</span>
                           {school}
                       </button>
                   ))}
               </div>

               {/* Spells Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
                   {SPELLS.filter(s => s.school === activeSchool).map(spell => {
                       const locked = gameState.skills[SkillType.MAGIC].level < spell.levelReq;
                       const manaCost = spell.manaCost;
                       const hasMana = gameState.mana.current >= manaCost;
                       const theme = SCHOOL_THEMES[spell.school];
                       
                       // Check if spell is purely non-combat utility (Like XP Boost or Speed Boost)
                       // We treat Speed Boost as utility for gathering
                       const isUtility = spell.effect?.type === EffectType.XP_MULT || spell.effect?.type === EffectType.SPEED_MULT;
                       
                       // Cooldown Logic
                       const now = Date.now();
                       const cdExpires = gameState.spellCooldowns[spell.id] || 0;
                       const isOnCooldown = cdExpires > now;
                       const timeLeft = Math.ceil((cdExpires - now) / 1000);

                       return (
                           <div key={spell.id} className={`relative overflow-hidden p-4 rounded-xl border transition-all flex flex-col justify-between ${locked ? 'bg-gray-900/50 border-gray-800 opacity-60' : `${theme.bg} bg-gray-800`}`}>
                               <div>
                                   <div className="flex justify-between items-start mb-2">
                                       <div className="flex items-center gap-2">
                                           <span className={`font-bold text-lg ${locked ? 'text-gray-500' : theme.color}`}>{spell.name}</span>
                                       </div>
                                       {locked ? (
                                           <span className="text-[10px] bg-red-900/20 text-red-500 border border-red-900/30 px-2 py-0.5 rounded font-mono">Lvl {spell.levelReq}</span>
                                       ) : (
                                           <span className="text-[10px] bg-blue-900/20 text-blue-300 border border-blue-900/30 px-2 py-0.5 rounded font-mono">{manaCost} MP</span>
                                       )}
                                   </div>
                                   <p className="text-xs text-gray-400 mb-4 h-10 leading-snug">{spell.description}</p>
                                   
                                   {/* Stats Tags */}
                                   <div className="flex gap-2 mb-4 flex-wrap">
                                       {spell.damage && <span className="text-[9px] bg-black/30 text-gray-300 px-1.5 py-0.5 rounded">Dmg: {spell.damage}</span>}
                                       <span className="text-[9px] bg-black/30 text-gray-300 px-1.5 py-0.5 rounded">CD: {spell.cooldown}s</span>
                                       <span className="text-[9px] bg-black/30 text-gray-300 px-1.5 py-0.5 rounded">{spell.target === 'ENEMY' ? 'Offensive' : 'Buff'}</span>
                                   </div>
                               </div>

                               {/* Only show Cast button for Utility spells. Combat spells are informational only here. */}
                               {isUtility && !locked && (
                                   <button 
                                      onClick={() => castSpell(spell)}
                                      disabled={locked || !hasMana || isOnCooldown}
                                      className={`w-full py-2 rounded-lg text-sm font-bold shadow-lg transition-all active:scale-95 ${
                                          isOnCooldown ? 'bg-gray-700 text-gray-400 cursor-wait' :
                                          !hasMana && !locked ? 'bg-gray-700 text-gray-500 cursor-not-allowed' : 
                                          locked ? 'invisible' :
                                          'bg-indigo-600 hover:bg-indigo-500 text-white'
                                      }`}
                                   >
                                       {isOnCooldown ? `Ready in ${timeLeft}s` : locked ? 'Locked' : !hasMana ? 'No Mana' : 'Cast'}
                                   </button>
                               )}
                           </div>
                       )
                   })}
                   {SPELLS.filter(s => s.school === activeSchool).length === 0 && (
                       <div className="col-span-full py-12 text-center text-gray-500 italic">
                           You have not yet discovered spells of this school.
                       </div>
                   )}
               </div>
          </div>
      </div>
  );
};
