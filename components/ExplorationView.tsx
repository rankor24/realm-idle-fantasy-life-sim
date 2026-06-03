
import React, { useState } from 'react';
import { GameState, SkillType, EffectType, Spell, MagicSchool } from '../types';
import { getPlayerStats, getXpRequired } from '../utils/mechanics';
import { ActiveEffectsBar } from './ActiveEffectsBar';
import { Scene } from './Scene';
import { SPELLS, GATHERING_NODES } from '../constants';

interface Props {
  gameState: GameState;
  startExploration: () => void;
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

export const ExplorationView: React.FC<Props> = ({ gameState, startExploration, stopAction, castSpell }) => {
  const { combat, activeTask, exploration } = gameState;
  const stats = getPlayerStats(gameState);
  const enemy = combat.enemy;
  const isExploring = activeTask?.type === 'EXPLORATION';
  const isCombat = isExploring && exploration.status === 'COMBAT';

  const sceneMode: 'idle' | 'travel' | 'gather' | 'combat' =
    !isExploring ? 'idle'
    : exploration.status === 'SEARCHING' ? 'travel'
    : exploration.status === 'GATHERING' ? 'gather'
    : exploration.status === 'COMBAT' ? 'combat'
    : 'idle';

  const skillData = gameState.skills[SkillType.EXPLORATION];
  const xpReq = getXpRequired(skillData.level);
  const progress = Math.min(100, (skillData.xp / xpReq) * 100);

  // Spellbook
  const [activeSchool, setActiveSchool] = useState<MagicSchool>(MagicSchool.PYROMANCY);
  const unlockedSpells = SPELLS.filter(s => s.school === activeSchool && gameState.skills[SkillType.MAGIC].level >= s.levelReq);

  const getCurrentNodeName = () => {
      if (exploration.status === 'GATHERING' && exploration.currentNodeId) {
          for(const list of Object.values(GATHERING_NODES)) {
              const node = list.find(n => n.id === exploration.currentNodeId);
              if (node) return node.name;
          }
      }
      return 'Unknown Resource';
  };

  return (
      <div className="p-6 md:p-10 pb-32 animate-fade-in w-full max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-6 gap-2">
            <div>
                <h2 className="text-3xl font-bold text-green-500 flex items-center gap-3">
                    <span className="text-4xl">🌲</span> Wilderness
                </h2>
                <div className="text-xs text-gray-400 font-mono mt-1">
                    Exploration Level <span className="text-green-400 font-bold">{skillData.level}</span>
                </div>
            </div>
            <div className="w-full sm:w-auto">
                <ActiveEffectsBar activeEffects={gameState.activeEffects} />
            </div>
          </div>

          {/* XP Bar */}
          <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden shadow-inner border border-gray-700 mb-6">
             <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-600 to-emerald-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
             />
             <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow-md">
                {Math.floor(skillData.xp).toLocaleString()} / {xpReq.toLocaleString()} XP
             </div>
          </div>
          
          <div className="bg-gray-800 rounded-2xl p-6 md:p-8 border border-green-900/50 shadow-2xl relative overflow-hidden mb-6">
              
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
                  <Scene biome="woods" mode={sceneMode} attackProgress={combat.playerAttackProgress} />

                  <div className="absolute inset-0 z-10 flex items-center justify-center">
                  {isExploring && exploration.status === 'SEARCHING' && (
                      <div className="text-center animate-fade-in">
                          <div className="text-6xl mb-4 animate-bounce">🌲</div>
                          <h3 className="text-green-400 font-bold text-xl tracking-widest uppercase">Exploring...</h3>
                          <p className="text-gray-500 text-sm mt-2">Traveling through the wilds.</p>
                      </div>
                  )}

                  {isExploring && exploration.status === 'GATHERING' && (
                      <div className="text-center animate-fade-in">
                          <div className="text-6xl mb-4 animate-pulse">⛏️</div>
                          <h3 className="text-amber-400 font-bold text-xl tracking-widest uppercase">Gathering</h3>
                          <p className="text-gray-300 font-bold mt-1">{getCurrentNodeName()}</p>
                          <div className="w-48 h-2 bg-gray-800 rounded-full mt-4 mx-auto overflow-hidden">
                              <div className="h-full bg-amber-500 animate-progress" style={{ animationDuration: '2s' }}></div>
                          </div>
                      </div>
                  )}

                  {isExploring && exploration.status === 'LOOTING' && (
                      <div className="text-center animate-fade-in">
                          <div className="text-6xl mb-4 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]">💰</div>
                          <h3 className="text-yellow-400 font-bold text-xl tracking-widest uppercase">Treasure Found!</h3>
                          <p className="text-white font-mono mt-2 bg-yellow-900/30 px-4 py-1 rounded border border-yellow-700/50 inline-block">
                              {exploration.currentLoot}
                          </p>
                      </div>
                  )}

                  {isCombat && enemy ? (
                      <div className="text-center w-full px-8 animate-in fade-in zoom-in duration-300">
                          <div className="inline-block text-red-400 font-bold text-lg mb-2 font-serif tracking-wide bg-black/30 px-3 py-0.5 rounded drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]">{enemy.name}</div>

                          <div className="relative w-full max-w-[170px] mx-auto h-2.5 bg-gray-900/80 rounded-full border border-gray-700 overflow-hidden mb-1">
                              <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300 ease-out" style={{ width: `${(enemy.hp / enemy.maxHp) * 100}%` }}></div>
                          </div>
                          <p className="text-xs font-mono text-gray-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">HP: {Math.ceil(enemy.hp)} / {enemy.maxHp}</p>
                          
                          {/* Enemy Debuffs */}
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
                                      </div>
                                  ))}
                              </div>
                          )}

                          <div className="mt-6 flex justify-center gap-4 text-xs text-gray-500 uppercase">
                             <span className="bg-gray-900 px-2 py-1 rounded border border-gray-800">ATK: {enemy.attack}</span>
                             <span className="bg-gray-900 px-2 py-1 rounded border border-gray-800 text-yellow-500">Gold: {enemy.gold}</span>
                          </div>
                      </div>
                  ) : null}

                  {!isExploring && (
                      <div className="text-center opacity-50">
                          <span className="text-gray-600 block text-6xl mb-4">🗺️</span>
                          <span className="text-gray-400 text-lg">The wilds await your discovery.</span>
                      </div>
                  )}
                  </div>
              </div>

              {/* Attack Speed Visualizer (Combat Only) */}
              {isCombat && enemy && (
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

              {/* Controls */}
              {isExploring ? (
                  <button onClick={stopAction} className="w-full bg-red-900/20 hover:bg-red-900/40 text-red-200 font-bold py-4 rounded-xl border border-red-800 uppercase tracking-widest text-sm transition-all">
                      Stop Exploration
                  </button>
              ) : (
                  <button onClick={startExploration} className="w-full bg-gradient-to-r from-green-700 to-green-600 hover:from-green-600 hover:to-green-500 text-white font-bold py-4 rounded-xl border-b-4 border-green-900 shadow-lg uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all hover:-translate-y-1 active:translate-y-0 active:border-b-0">
                     <span>🌲</span> Explore Wilderness
                  </button>
              )}
          </div>

          {/* Battle Spells (Available during combat phases of exploration) */}
          {isCombat && (
              <div className="bg-gray-800 rounded-2xl p-6 border border-indigo-900/50 shadow-xl animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex justify-between items-center mb-4">
                      <h3 className="font-bold text-indigo-300 text-lg flex items-center gap-2">
                          <span className="text-xl">📖</span> Battle Spells
                      </h3>
                      <div className="text-xs text-indigo-400 font-mono">
                          Mana: {Math.floor(gameState.mana.current)}/{gameState.mana.max}
                      </div>
                  </div>

                  <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                      {Object.values(MagicSchool).map(school => (
                          <button
                              key={school}
                              onClick={() => setActiveSchool(school)}
                              className={`p-2 rounded-lg border transition-all flex items-center justify-center min-w-[40px] ${
                                  activeSchool === school 
                                  ? 'bg-gray-700 border-gray-500 text-white' 
                                  : 'bg-gray-900 border-gray-700 text-gray-500'
                              }`}
                          >
                              <span className="text-lg">{SCHOOL_ICONS[school]}</span>
                          </button>
                      ))}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                      {unlockedSpells.map(spell => {
                          const now = Date.now();
                          const cdExpires = gameState.spellCooldowns[spell.id] || 0;
                          const isOnCooldown = cdExpires > now;
                          const hasMana = gameState.mana.current >= spell.manaCost;
                          
                          return (
                              <button
                                  key={spell.id}
                                  onClick={() => castSpell(spell)}
                                  disabled={isOnCooldown || !hasMana}
                                  className={`p-2 rounded-lg border text-left flex flex-col ${
                                      isOnCooldown || !hasMana ? 'opacity-50 cursor-not-allowed bg-gray-900' : 'bg-gray-800 hover:bg-gray-700 border-gray-600'
                                  }`}
                              >
                                  <span className="text-xs font-bold text-gray-300">{spell.name}</span>
                                  <span className="text-[10px] text-blue-400">{spell.manaCost} MP</span>
                              </button>
                          )
                      })}
                  </div>
              </div>
          )}
      </div>
  );
};
