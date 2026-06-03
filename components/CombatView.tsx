
import React, { useState, useEffect } from 'react';
import { GameState, SkillType, EffectType, Spell, MagicSchool } from '../types';
import { getPlayerStats, getXpRequired } from '../utils/mechanics';
import { ActiveEffectsBar } from './ActiveEffectsBar';
import { Scene } from './Scene';
import { SPELLS } from '../constants';

interface Props {
  gameState: GameState;
  startCombat: (level?: number) => void;
  stopAction: () => void;
  castSpell: (spell: Spell) => void;
}

const SCHOOL_ICONS: Record<MagicSchool, string> = {
    [MagicSchool.PYROMANCY]: '🔥',
    [MagicSchool.CRYOMANCY]: '❄️',
    [MagicSchool.GEOMANCY]: '⛰️',
    [MagicSchool.AEROMANCY]: '⚡',
    [MagicSchool.ARCANE]: '🔮',
};

const SCHOOL_COLORS: Record<MagicSchool, string> = {
    [MagicSchool.PYROMANCY]: 'red',
    [MagicSchool.CRYOMANCY]: 'cyan',
    [MagicSchool.GEOMANCY]: 'stone',
    [MagicSchool.AEROMANCY]: 'sky',
    [MagicSchool.ARCANE]: 'purple',
};

export const CombatView: React.FC<Props> = ({ gameState, startCombat, stopAction, castSpell }) => {
  const { combat, activeTask } = gameState;
  const stats = getPlayerStats(gameState);
  
  const isFighting = activeTask?.type === 'COMBAT';
  const enemy = combat.enemy;

  const sceneMode: 'idle' | 'travel' | 'gather' | 'combat' =
    !isFighting ? 'idle' : enemy ? 'combat' : 'travel';

  const skillData = gameState.skills[SkillType.COMBAT];
  const xpReq = getXpRequired(skillData.level);
  const progress = Math.min(100, (skillData.xp / xpReq) * 100);

  // Dungeon Level Selection
  const maxFloor = combat.maxDungeonLevel || 1;
  const [selectedLevel, setSelectedLevel] = useState(maxFloor);

  // Ensure selection is valid if max floor updates
  useEffect(() => {
      if (!isFighting && selectedLevel > maxFloor) {
          setSelectedLevel(maxFloor);
      }
  }, [maxFloor, isFighting, selectedLevel]);

  // Spellbook State
  const [activeSchool, setActiveSchool] = useState<MagicSchool>(MagicSchool.PYROMANCY);
  const unlockedSpells = SPELLS.filter(s => s.school === activeSchool && gameState.skills[SkillType.MAGIC].level >= s.levelReq);
  
  return (
      <div className="p-6 md:p-10 pb-32 animate-fade-in w-full max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-6 gap-2">
            <div>
                <h2 className="text-3xl font-bold text-red-500 flex items-center gap-3">
                    <span className="text-4xl">⚔️</span> The Dungeon
                </h2>
                <div className="text-xs text-gray-400 font-mono mt-1">
                    Combat Level <span className="text-red-400 font-bold">{skillData.level}</span>
                </div>
            </div>
            <div className="w-full sm:w-auto">
                <ActiveEffectsBar activeEffects={gameState.activeEffects} />
            </div>
          </div>

          {/* XP Bar */}
          <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden shadow-inner border border-gray-700 mb-6">
             <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
             />
             <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow-md">
                {Math.floor(skillData.xp).toLocaleString()} / {xpReq.toLocaleString()} XP
             </div>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 md:p-8 border shadow-2xl relative overflow-hidden mb-6 transition-colors duration-500 border-red-900/30">
              {/* Background Art Effect */}
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-colors duration-500 bg-red-900/10" />
              
              {/* Player Stats */}
              <div className="flex justify-center gap-8 mb-8 relative z-10 bg-gray-900/50 p-4 rounded-xl border border-gray-700">
                  <div className="text-center">
                      <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Attack</div>
                      <div className="text-2xl font-black text-red-400">{stats.power}</div>
                  </div>
                  <div className="w-px bg-gray-700" />
                  <div className="text-center">
                      <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Defense</div>
                      <div className="text-2xl font-black text-blue-400">{stats.defense}</div>
                  </div>
                  <div className="w-px bg-gray-700" />
                  <div className="text-center">
                      <div className="text-xs text-gray-500 uppercase tracking-widest font-bold mb-1">Speed</div>
                      <div className="text-2xl font-black text-yellow-400 flex items-center gap-1 justify-center">
                         {stats.attackSpeed.toFixed(1)} <span className="text-[10px] text-gray-500 font-normal">/s</span>
                      </div>
                  </div>
              </div>

              {/* Viewport */}
              <div className="aspect-video w-full bg-black/60 rounded-xl border border-gray-700 relative overflow-hidden mb-8 shadow-inner">
                  <Scene biome="cave" mode={sceneMode} attackProgress={combat.playerAttackProgress} />

                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                  {/* COMBAT VIEW */}
                  {isFighting ? (
                      enemy ? (
                          <div className="text-center w-full px-8 animate-in fade-in zoom-in duration-300">
                              <div className="inline-block text-red-400 font-bold text-lg mb-2 font-serif tracking-wide bg-black/30 px-3 py-0.5 rounded drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">{enemy.name}</div>

                              <div className="relative w-full max-w-[170px] mx-auto h-2.5 bg-gray-900/80 rounded-full border border-gray-700 overflow-hidden mb-1">
                                  <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300 ease-out" style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }}></div>
                              </div>
                              <p className="text-xs font-mono text-gray-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">HP: {Math.ceil(enemy.hp)} / {enemy.maxHp}</p>
                              
                              {/* Enemy Debuffs Bar */}
                              {enemy.activeDebuffs && enemy.activeDebuffs.length > 0 && (
                                  <div className="flex justify-center gap-2 mt-4">
                                      {enemy.activeDebuffs.map((debuff, idx) => (
                                          <div key={idx} className={`text-xs px-2 py-1 rounded border font-bold flex items-center gap-1 ${
                                              debuff.type === EffectType.BURN_DOT ? 'bg-orange-900/50 border-orange-500 text-orange-400' :
                                              debuff.type === EffectType.FREEZE_SLOW ? 'bg-cyan-900/50 border-cyan-500 text-cyan-400' :
                                              debuff.type === EffectType.STUN ? 'bg-yellow-900/50 border-yellow-500 text-yellow-200' :
                                              'bg-gray-800 border-gray-600'
                                          }`}>
                                              <span>
                                                {debuff.type === EffectType.BURN_DOT ? '🔥' :
                                                 debuff.type === EffectType.FREEZE_SLOW ? '❄️' : '⚠️'}
                                              </span>
                                              {debuff.type === EffectType.BURN_DOT ? 'Burning' : debuff.type === EffectType.FREEZE_SLOW ? 'Frozen' : 'Stunned'}
                                          </div>
                                      ))}
                                  </div>
                              )}

                              <div className="mt-6 flex justify-center gap-4 text-xs text-gray-500 uppercase">
                                 <span className="bg-gray-900 px-2 py-1 rounded border border-gray-800">ATK: {enemy.attack}</span>
                                 <span className="bg-gray-900 px-2 py-1 rounded border border-gray-800">SPD: {enemy.attackSpeed.toFixed(1)}/s</span>
                                 <span className="bg-gray-900 px-2 py-1 rounded border border-gray-800 text-yellow-500">Gold: {enemy.gold}</span>
                              </div>
                          </div>
                      ) : (
                          <div className="flex flex-col items-center gap-4">
                              <div className="w-12 h-12 border-4 border-t-red-500 border-r-transparent border-b-red-900 border-l-transparent rounded-full animate-spin"></div>
                              <span className="text-red-500/80 font-mono text-sm tracking-widest animate-pulse">HUNTING FOR PREY...</span>
                          </div>
                      )
                  ) : (
                      <div className="text-center opacity-50">
                          <span className="text-gray-600 block text-6xl mb-4">🏰</span>
                          <span className="text-gray-400 text-lg">The Dungeon is quiet.</span>
                      </div>
                  )}

                  {/* Indicators */}
                  {isFighting && (
                    <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur border border-gray-700 px-3 py-1 rounded text-xs font-mono text-gray-400">
                        Floor {combat.dungeonLevel}
                    </div>
                  )}
                  </div>
              </div>

              {/* Attack Speed Visualizer */}
              {isFighting && enemy && (
                 <div className="mb-6 grid grid-cols-2 gap-4">
                    <div className="bg-gray-900 rounded p-2 border border-gray-700">
                       <div className="text-[10px] text-gray-400 mb-1 uppercase text-center">Your Turn</div>
                       <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400 transition-all duration-1000" style={{ width: `${Math.min(100, combat.playerAttackProgress * 100)}%` }}></div>
                       </div>
                    </div>
                    <div className="bg-gray-900 rounded p-2 border border-gray-700">
                       <div className="text-[10px] text-gray-400 mb-1 uppercase text-center">Enemy Turn</div>
                       <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                          <div className="h-full bg-red-400 transition-all duration-1000" style={{ width: `${Math.min(100, combat.enemyAttackProgress * 100)}%` }}></div>
                       </div>
                    </div>
                 </div>
              )}

              {/* Action Bar */}
              <div className="grid grid-cols-1 gap-4">
                {activeTask ? (
                    <button onClick={stopAction} className="w-full bg-red-900/20 hover:bg-red-900/40 text-red-200 font-bold py-4 rounded-xl border border-red-800 uppercase tracking-widest text-sm transition-all hover:scale-[1.01] active:scale-[0.99]">
                        Stop Action
                    </button>
                ) : (
                    <div className="flex gap-2">
                        {/* Floor Selector */}
                        <div className="flex flex-col w-1/3">
                            <div className="text-[10px] text-gray-500 uppercase font-bold mb-1 text-center">Floor</div>
                            <div className="flex items-center bg-gray-900 rounded-lg border border-gray-700 h-full">
                                <button 
                                    onClick={() => setSelectedLevel(Math.max(1, selectedLevel - 1))}
                                    className="w-8 h-full text-gray-400 hover:text-white hover:bg-gray-800 rounded-l-lg disabled:opacity-30"
                                    disabled={selectedLevel <= 1}
                                >
                                    -
                                </button>
                                <div className="flex-1 text-center font-mono font-bold text-white">{selectedLevel}</div>
                                <button 
                                    onClick={() => setSelectedLevel(Math.min(maxFloor, selectedLevel + 1))}
                                    className="w-8 h-full text-gray-400 hover:text-white hover:bg-gray-800 rounded-r-lg disabled:opacity-30"
                                    disabled={selectedLevel >= maxFloor}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                        
                        <button onClick={() => startCombat(selectedLevel)} className="flex-1 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 rounded-xl border-b-4 border-red-900 shadow-lg uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all hover:-translate-y-1 active:translate-y-0 active:border-b-0">
                           <span>⚔️</span> Enter
                        </button>
                    </div>
                )}
              </div>
          </div>

          {/* SPELLBOOK INTERFACE */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-indigo-900/50 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-indigo-300 text-lg flex items-center gap-2">
                      <span className="text-xl">📖</span> Battle Spells
                  </h3>
                  <div className="text-xs text-indigo-400 font-mono">
                      Mana: {Math.floor(gameState.mana.current)}/{gameState.mana.max}
                  </div>
              </div>

              {/* School Tabs */}
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                  {Object.values(MagicSchool).map(school => (
                      <button
                          key={school}
                          onClick={() => setActiveSchool(school)}
                          className={`p-2 rounded-lg border transition-all flex items-center justify-center min-w-[40px] ${
                              activeSchool === school 
                              ? `bg-${SCHOOL_COLORS[school]}-900/50 border-${SCHOOL_COLORS[school]}-500 text-white shadow-inner` 
                              : 'bg-gray-900 border-gray-700 text-gray-500 hover:bg-gray-750'
                          }`}
                          title={school}
                      >
                          <span className="text-lg">{SCHOOL_ICONS[school]}</span>
                      </button>
                  ))}
              </div>

              {/* Spell Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                  {unlockedSpells.length === 0 && (
                      <div className="col-span-full text-center py-8 text-gray-500 text-sm italic">
                          No {activeSchool} spells unlocked. <br/> Train Magic in Grimoire.
                      </div>
                  )}
                  
                  {unlockedSpells.map(spell => {
                      const now = Date.now();
                      const cdExpires = gameState.spellCooldowns[spell.id] || 0;
                      const isOnCooldown = cdExpires > now;
                      const hasMana = gameState.mana.current >= spell.manaCost;
                      const timeLeft = Math.ceil((cdExpires - now) / 1000);
                      const color = SCHOOL_COLORS[spell.school];

                      return (
                          <button
                              key={spell.id}
                              onClick={() => castSpell(spell)}
                              disabled={isOnCooldown || !hasMana}
                              className={`relative group flex flex-col items-start p-2 rounded-lg border text-left transition-all active:scale-95 ${
                                  isOnCooldown 
                                  ? 'bg-gray-900 border-gray-800 cursor-wait' 
                                  : !hasMana 
                                    ? 'bg-gray-900/50 border-gray-700 opacity-50 cursor-not-allowed'
                                    : `bg-gray-900 hover:bg-${color}-900/20 border-${color}-900/50 hover:border-${color}-500`
                              }`}
                          >
                              {/* Cooldown Overlay */}
                              {isOnCooldown && (
                                  <div className="absolute inset-0 bg-black/60 rounded-lg flex items-center justify-center z-10 backdrop-blur-[1px]">
                                      <span className="font-bold text-white text-lg font-mono">{timeLeft}</span>
                                  </div>
                              )}

                              <div className="font-bold text-gray-200 text-xs mb-1 truncate w-full">{spell.name}</div>
                              <div className="flex justify-between w-full text-[10px] text-gray-500">
                                  <span className="text-blue-400 font-mono">{spell.manaCost} MP</span>
                                  <span>{spell.cooldown}s</span>
                              </div>
                              
                              {/* Tooltip */}
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 bg-gray-950 border border-gray-600 p-2 rounded z-20 shadow-xl pointer-events-none">
                                  <div className={`font-bold text-xs text-${color}-400 mb-1`}>{spell.name}</div>
                                  <div className="text-[10px] text-gray-300">{spell.description}</div>
                                  <div className="mt-1 text-[9px] text-gray-500">
                                      {spell.damage ? `Damage: ${spell.damage}` : 'Buff/Debuff'}
                                  </div>
                              </div>
                          </button>
                      )
                  })}
              </div>
          </div>
      </div>
  );
};
