
import React, { useState } from 'react';
import { GameState, SkillType, SlotType } from '../types';
import { GATHERING_NODES, ITEMS, ENCHANTMENTS } from '../constants';
import { getXpRequired } from '../utils/mechanics';
import { ActiveEffectsBar } from './ActiveEffectsBar';

interface Props {
  gameState: GameState;
  actions: any;
}

export const EnchantingView: React.FC<Props> = ({ gameState, actions }) => {
  const [activeTab, setActiveTab] = useState<'SIPHON' | 'ENCHANT'>('SIPHON');
  const [selectedSlot, setSelectedSlot] = useState<SlotType | null>(null);

  const skillData = gameState.skills[SkillType.ENCHANTING];
  const magicLevel = gameState.skills[SkillType.MAGIC].level;
  const xpReq = getXpRequired(skillData.level);
  const progress = Math.min(100, (skillData.xp / xpReq) * 100);

  const nodes = GATHERING_NODES[SkillType.ENCHANTING];

  // Helper to format slot name
  const formatSlot = (slot: string) => slot.replace('_', ' ');

  return (
    <div className="p-4 md:p-8 animate-fade-in pb-32 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6 bg-gray-900/50 p-4 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm sticky top-0 z-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-3 gap-2">
          <div>
            <h2 className="text-2xl font-black text-pink-400 tracking-tight flex items-center gap-2">
              <span className="text-3xl">🔮</span> Enchanting
            </h2>
            <div className="text-xs text-gray-400 font-mono mt-1">
              Level <span className="text-pink-300 font-bold">{skillData.level}</span>
            </div>
          </div>
          <ActiveEffectsBar activeEffects={gameState.activeEffects} />
        </div>
        
        {/* XP Bar */}
        <div className="relative h-4 bg-gray-900 rounded-full overflow-hidden shadow-inner border border-gray-700 mb-4">
           <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-pink-600 to-purple-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
           />
           <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white drop-shadow-md">
              {Math.floor(skillData.xp).toLocaleString()} / {xpReq.toLocaleString()} XP
           </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-950 p-1 rounded-lg border border-gray-800 w-fit">
            <button 
                onClick={() => setActiveTab('SIPHON')}
                className={`px-4 py-1.5 text-xs font-bold rounded transition-colors ${activeTab === 'SIPHON' ? 'bg-pink-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Siphon Energy
            </button>
            <button 
                onClick={() => setActiveTab('ENCHANT')}
                className={`px-4 py-1.5 text-xs font-bold rounded transition-colors ${activeTab === 'ENCHANT' ? 'bg-pink-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Enchant Items
            </button>
        </div>
      </div>

      {activeTab === 'SIPHON' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {nodes.map(node => {
                const isLevelLocked = skillData.level < node.levelReq;
                const isMagicLocked = magicLevel < (node.reqMagicLevel || 0);
                const isActive = gameState.activeTask?.id === node.id;
                const isLocked = isLevelLocked || isMagicLocked;

                return (
                    <button
                        key={node.id}
                        disabled={isLocked}
                        onClick={() => isActive ? actions.stopAction() : actions.startGathering(SkillType.ENCHANTING, node.id)}
                        className={`relative overflow-hidden text-left rounded-xl border transition-all duration-200 w-full p-4 ${
                            isActive 
                            ? 'bg-gray-800 border-pink-500 shadow-[0_0_20px_-5px_rgba(236,72,153,0.3)]' 
                            : isLocked 
                            ? 'bg-gray-900/40 border-gray-800 opacity-60 cursor-not-allowed'
                            : 'bg-gray-800 border-gray-700 hover:border-pink-400 hover:bg-gray-750'
                        }`}
                    >
                        {isActive && <div className="absolute inset-0 bg-pink-500/5 animate-pulse" />}
                         {/* Progress Bar */}
                        {isActive && (
                            <div className="absolute bottom-0 left-0 h-1 bg-gray-900 w-full z-10">
                                <div 
                                    className="h-full bg-pink-500 animate-progress origin-left" 
                                    style={{ animationDuration: `${node.interval}ms` }} 
                                />
                            </div>
                        )}

                        <div className="flex items-center gap-4 relative z-10">
                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-inner border ${isActive ? 'bg-gray-800 border-pink-500/30' : 'bg-gray-900 border-gray-800'}`}>
                                ✨
                            </div>
                            <div>
                                <h3 className={`font-bold text-sm ${isActive ? 'text-pink-300' : 'text-gray-200'}`}>{node.name}</h3>
                                <div className="flex gap-2 text-[10px] mt-1 text-gray-500">
                                    <span>{node.interval/1000}s</span>
                                    <span className="text-pink-400">+{node.xp} XP</span>
                                </div>
                                <div className="flex gap-2 mt-2">
                                    {isLevelLocked && <span className="text-[9px] text-red-500 border border-red-900/30 px-1 rounded">Enchant {node.levelReq}</span>}
                                    {isMagicLocked && <span className="text-[9px] text-blue-400 border border-blue-900/30 px-1 rounded">Magic {node.reqMagicLevel}</span>}
                                </div>
                            </div>
                        </div>
                    </button>
                )
            })}
        </div>
      )}

      {activeTab === 'ENCHANT' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Equipment Selection */}
              <div className="lg:col-span-1 bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">Select Item</h3>
                  <div className="space-y-2">
                      {Object.values(SlotType).filter(s => s !== SlotType.NONE).map(slot => {
                          const equippedId = gameState.equipment[slot];
                          const hasItem = !!equippedId;
                          const currentEnchantId = gameState.enchantments[slot];
                          const currentEnchant = currentEnchantId ? ENCHANTMENTS.find(e => e.id === currentEnchantId) : null;

                          return (
                              <button
                                key={slot}
                                onClick={() => setSelectedSlot(slot)}
                                className={`w-full flex items-center gap-3 p-2 rounded border transition-colors ${
                                    selectedSlot === slot 
                                    ? 'bg-pink-900/20 border-pink-500' 
                                    : 'bg-gray-900 border-gray-800 hover:border-gray-600'
                                }`}
                              >
                                  <div className={`w-8 h-8 rounded flex items-center justify-center text-lg ${hasItem ? 'bg-gray-800 text-white' : 'bg-gray-950 text-gray-700'}`}>
                                      {hasItem ? '🛡️' : '❌'}
                                  </div>
                                  <div className="text-left flex-1 min-w-0">
                                      <div className="text-xs font-bold text-gray-300">{formatSlot(slot)}</div>
                                      <div className="text-[10px] text-gray-500 truncate">{hasItem ? ITEMS[equippedId!].name : 'Empty'}</div>
                                  </div>
                                  {currentEnchant && (
                                      <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_#ec4899]" title={currentEnchant.name}></div>
                                  )}
                              </button>
                          );
                      })}
                  </div>
              </div>

              {/* Enchantment List */}
              <div className="lg:col-span-2 bg-gray-800 rounded-xl p-4 border border-gray-700">
                  <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4 border-b border-gray-700 pb-2">
                      {selectedSlot ? `Enchantments for ${formatSlot(selectedSlot)}` : 'Select a slot to view enchantments'}
                  </h3>
                  
                  {!selectedSlot ? (
                      <div className="text-center py-20 text-gray-600 italic">No slot selected.</div>
                  ) : !gameState.equipment[selectedSlot] ? (
                       <div className="text-center py-20 text-red-400 italic">You must equip an item in this slot to enchant it.</div>
                  ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {ENCHANTMENTS.filter(e => e.validSlots.includes(selectedSlot)).map(ench => {
                              const isLevelLocked = skillData.level < ench.levelReq;
                              const canAfford = ench.cost.every(c => (gameState.inventory[c.itemId] || 0) >= c.count);
                              const isApplied = gameState.enchantments[selectedSlot] === ench.id;

                              return (
                                  <div key={ench.id} className={`p-4 rounded border flex flex-col justify-between ${
                                      isApplied ? 'bg-pink-900/10 border-pink-500' :
                                      isLevelLocked ? 'bg-gray-900/50 border-gray-800 opacity-60' : 'bg-gray-900 border-gray-700'
                                  }`}>
                                      <div>
                                          <div className="flex justify-between">
                                              <h4 className={`font-bold ${isApplied ? 'text-pink-400' : 'text-gray-200'}`}>{ench.name}</h4>
                                              {isLevelLocked && <span className="text-[10px] text-red-500">Lvl {ench.levelReq}</span>}
                                          </div>
                                          <p className="text-xs text-gray-400 mt-1">{ench.description}</p>
                                          
                                          {/* Cost */}
                                          <div className="mt-3 space-y-1">
                                              {ench.cost.map((c, i) => {
                                                  const have = gameState.inventory[c.itemId] || 0;
                                                  return (
                                                      <div key={i} className="flex justify-between text-[10px]">
                                                          <span className="text-gray-500">{ITEMS[c.itemId].name}</span>
                                                          <span className={have >= c.count ? 'text-gray-400' : 'text-red-400'}>{have}/{c.count}</span>
                                                      </div>
                                                  )
                                              })}
                                          </div>
                                      </div>

                                      <button 
                                          disabled={isLevelLocked || !canAfford || isApplied}
                                          onClick={() => actions.enchantItem(selectedSlot, ench.id)}
                                          className={`mt-4 w-full py-2 rounded text-xs font-bold uppercase tracking-wide transition-all ${
                                              isApplied ? 'bg-transparent text-pink-500 cursor-default border border-pink-500' :
                                              isLevelLocked ? 'bg-gray-800 text-gray-600 cursor-not-allowed' :
                                              canAfford ? 'bg-pink-700 hover:bg-pink-600 text-white shadow-lg active:scale-95' :
                                              'bg-gray-800 text-gray-500 cursor-not-allowed'
                                          }`}
                                      >
                                          {isApplied ? 'Active' : isLevelLocked ? 'Locked' : 'Enchant'}
                                      </button>
                                  </div>
                              )
                          })}
                          {ENCHANTMENTS.filter(e => e.validSlots.includes(selectedSlot)).length === 0 && (
                              <div className="col-span-full text-center py-10 text-gray-500">No enchantments available for this slot type.</div>
                          )}
                      </div>
                  )}
              </div>
          </div>
      )}
    </div>
  );
};
