import React, { useState } from 'react';
import { GameState, SkillType, ItemType, SlotType } from '../types';
import { GATHERING_NODES, RECIPES, ITEMS } from '../constants';
import { getXpRequired } from '../utils/mechanics';
import { ActiveEffectsBar } from './ActiveEffectsBar';

interface Props {
  skill: SkillType;
  gameState: GameState;
  actions: any;
}

const SKILL_EMOJIS: Record<SkillType, string> = {
  [SkillType.WOODCUTTING]: '🪓',
  [SkillType.MINING]: '⛏️',
  [SkillType.FISHING]: '🎣',
  [SkillType.FARMING]: '🌾',
  [SkillType.GATHERING]: '🌿',
  [SkillType.HUNTING]: '🏹',
  [SkillType.WOODWORKING]: '🪚',
  [SkillType.SMITHING]: '⚒️',
  [SkillType.LEATHERWORKING]: '🧵',
  [SkillType.COOKING]: '🍳',
  [SkillType.ALCHEMY]: '⚗️',
  [SkillType.COMBAT]: '⚔️',
  [SkillType.MAGIC]: '🔮',
  [SkillType.ENCHANTING]: '✨',
  [SkillType.EXPLORATION]: '🗺️',
  [SkillType.THIEVING]: '🎭',
};

export const SkillPage: React.FC<Props> = ({ skill, gameState, actions }) => {
  const [filterAvailable, setFilterAvailable] = useState(false);
  const [smithingTab, setSmithingTab] = useState<'ALL' | 'SMELT' | 'FORGE'>('ALL');

  const skillData = gameState.skills[skill];
  const xpReq = getXpRequired(skillData.level);
  const progress = Math.min(100, (skillData.xp / xpReq) * 100);

  // Determine if this is a gathering or crafting skill
  const gatheringNodes = GATHERING_NODES[skill] || [];
  const allRecipes = RECIPES.filter(r => r.skill === skill) || [];
  const isGathering = gatheringNodes.length > 0;

  // Filter Recipes Logic
  const filteredRecipes = allRecipes.filter(recipe => {
    // 1. Material Filter
    if (filterAvailable) {
      const canCraft = recipe.inputs.every(input => (gameState.inventory[input.itemId] || 0) >= input.count);
      if (!canCraft) return false;
    }

    // 2. Smithing Category Filter
    if (skill === SkillType.SMITHING) {
      const outputItem = ITEMS[recipe.output.itemId];
      const isSmelting = outputItem.type === ItemType.RESOURCE; // Smelting produces Resources (Bars)

      if (smithingTab === 'SMELT' && !isSmelting) return false;
      if (smithingTab === 'FORGE' && isSmelting) return false;
    }

    return true;
  });

  // Helper for dynamic recipe icons
  const getRecipeIcon = (itemId: string) => {
      const item = ITEMS[itemId];
      if (!item) return '📦';
      
      if (item.type === ItemType.EQUIPMENT) {
          switch(item.slot) {
              case SlotType.MAIN_HAND: return '⚔️';
              case SlotType.OFF_HAND: return '🛡️';
              case SlotType.BODY: return '👕';
              case SlotType.LEGS: return '👖';
              case SlotType.HEAD: return '🪖';
              case SlotType.FEET: return '🥾';
              case SlotType.HANDS: return '🧤';
              case SlotType.RING_1:
              case SlotType.RING_2: return '💍';
              case SlotType.NECK: return '📿';
              case SlotType.BACK: return '🎒';
              default: return '🛡️';
          }
      }
      if (item.type === ItemType.CONSUMABLE) {
          if (item.stats?.heal) return '🍗'; // Food
          if (item.stats?.manaRestore) return '🧪'; // Potion
          return '🍷';
      }
      // Resources
      if (skill === SkillType.SMITHING) return '🧱';
      if (skill === SkillType.WOODWORKING) return '🪵';
      if (skill === SkillType.ALCHEMY) return '⚗️';
      
      return '📦';
  };

  return (
    <div className="p-4 md:p-8 animate-fade-in pb-32 max-w-5xl mx-auto">
      
      {/* Header Section */}
      <div className="mb-6 bg-gray-900/50 p-4 rounded-2xl border border-gray-800 shadow-xl backdrop-blur-sm sticky top-0 z-20">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-3 gap-2">
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span className="text-3xl">{SKILL_EMOJIS[skill]}</span>
              {skill}
            </h2>
            <div className="text-xs text-gray-400 font-mono mt-1">
              Level <span className="text-white font-bold">{skillData.level}</span>
            </div>
          </div>
          <div className="w-full sm:w-auto text-right">
             <ActiveEffectsBar activeEffects={gameState.activeEffects} />
          </div>
        </div>

        {/* Big XP Bar */}
        <div className="relative h-6 bg-gray-900 rounded-full overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] border border-gray-700">
           <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-400 transition-all duration-500 ease-out box-border border-r border-white/20"
              style={{ width: `${progress}%` }}
           />
           <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md tracking-wider">
              {Math.floor(skillData.xp).toLocaleString()} / {xpReq.toLocaleString()} XP
           </div>
        </div>

        {/* Filters for Crafting Skills */}
        {!isGathering && (
          <div className="mt-4 pt-3 border-t border-gray-700/50 flex flex-wrap gap-3 items-center justify-between">
            {/* Smithing Tabs */}
            {skill === SkillType.SMITHING ? (
               <div className="flex bg-gray-950 p-1 rounded-lg border border-gray-800">
                  <button onClick={() => setSmithingTab('ALL')} className={`px-3 py-1 text-xs font-bold rounded transition-colors ${smithingTab === 'ALL' ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>All</button>
                  <button onClick={() => setSmithingTab('SMELT')} className={`px-3 py-1 text-xs font-bold rounded transition-colors ${smithingTab === 'SMELT' ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>Melting</button>
                  <button onClick={() => setSmithingTab('FORGE')} className={`px-3 py-1 text-xs font-bold rounded transition-colors ${smithingTab === 'FORGE' ? 'bg-gray-700 text-white shadow' : 'text-gray-500 hover:text-gray-300'}`}>Forging</button>
               </div>
            ) : <div />}

            {/* Availability Filter */}
            <label className="flex items-center gap-2 cursor-pointer bg-gray-900/60 px-3 py-1.5 rounded-lg border border-gray-700 hover:border-gray-500 transition-colors select-none">
               <input 
                  type="checkbox" 
                  checked={filterAvailable}
                  onChange={(e) => setFilterAvailable(e.target.checked)}
                  className="rounded bg-gray-800 border-gray-600 text-emerald-500 focus:ring-offset-gray-900 focus:ring-emerald-500 w-4 h-4" 
               />
               <span className="text-xs font-bold text-gray-300">Materials Available</span>
            </label>
          </div>
        )}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        
        {/* Render GATHERING Nodes */}
        {isGathering && gatheringNodes.map(node => {
           const isLocked = skillData.level < node.levelReq;
           const isActive = gameState.activeTask?.id === node.id;
           const isDangerous = !!node.riskDamage;
           const animKey = isActive ? `${node.id}-${gameState.activeTask?.startTime}` : node.id;

           return (
             <button
               key={node.id}
               disabled={isLocked}
               onClick={() => isActive ? actions.stopAction() : actions.startGathering(skill, node.id)}
               className={`relative overflow-hidden group text-left rounded-xl border transition-all duration-200 w-full ${
                 isActive 
                   ? 'bg-gray-800 border-emerald-500/50 shadow-[0_0_30px_-5px_rgba(16,185,129,0.3)] transform scale-[1.02]' 
                   : isLocked
                     ? 'bg-gray-900/40 border-gray-800 opacity-60 cursor-not-allowed grayscale'
                     : 'bg-gray-800 border-gray-700 hover:border-gray-500 hover:bg-gray-750 active:scale-95 hover:shadow-lg'
               }`}
             >
                {/* Active Background Pulse */}
                {isActive && <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />}

                {/* Progress Bar */}
                {isActive && (
                   <div className="absolute bottom-0 left-0 h-1.5 bg-gray-900 w-full z-10">
                       <div 
                         key={animKey}
                         className="h-full bg-gradient-to-r from-emerald-500 to-green-400 animate-progress origin-left" 
                         style={{ animationDuration: `${node.interval}ms` }} 
                       />
                   </div>
                )}

                <div className="p-4 relative z-10 flex flex-row items-center gap-4 h-full">
                   <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-2xl shadow-inner border ${isActive ? 'bg-gray-800 border-emerald-500/30' : 'bg-gray-900 border-gray-800'}`}>
                      {isLocked ? '🔒' : isActive ? '⚡' : SKILL_EMOJIS[skill]} 
                   </div>
                   
                   <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h3 className={`font-bold truncate ${isActive ? 'text-emerald-300' : 'text-gray-200'}`}>{node.name}</h3>
                        {isDangerous && (
                          <span className="ml-2 px-1.5 py-0.5 bg-red-900/40 border border-red-800/50 rounded text-[9px] text-red-400 font-bold uppercase">
                            Risk
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-3 mt-1 text-xs">
                         <span className="text-gray-500 bg-gray-900/50 px-1.5 rounded">{node.interval/1000}s</span>
                         <span className="text-cyan-500 font-mono">+{node.xp} XP</span>
                      </div>

                      {isLocked && <div className="mt-1 text-[10px] text-red-500 font-bold uppercase tracking-wide">Requires Lvl {node.levelReq}</div>}
                      {isActive && <div className="mt-1 text-[10px] text-emerald-400 font-bold uppercase tracking-wide animate-pulse">Gathering...</div>}
                   </div>
                </div>
             </button>
           );
        })}

        {/* Render CRAFTING Recipes */}
        {!isGathering && filteredRecipes.length === 0 && (
           <div className="col-span-full text-center py-10 text-gray-500 bg-gray-900/30 rounded-xl border border-dashed border-gray-800">
             {filterAvailable ? "No recipes match your available materials." : "No recipes found."}
           </div>
        )}

        {!isGathering && filteredRecipes.map(recipe => {
           const outputItem = ITEMS[recipe.output.itemId];
           const isLocked = skillData.level < recipe.levelReq;
           const isCrafting = gameState.activeTask?.id === `craft_${recipe.id}`;
           const canCraft = recipe.inputs.every(input => (gameState.inventory[input.itemId] || 0) >= input.count);
           const animKey = isCrafting ? `${recipe.id}-${gameState.activeTask?.startTime}` : recipe.id;
           const icon = getRecipeIcon(recipe.output.itemId);

           return (
             <button
                key={recipe.id}
                disabled={isLocked || (!canCraft && !isCrafting)}
                onClick={() => isCrafting ? actions.stopAction() : actions.craftItem(recipe)}
                className={`relative overflow-hidden group text-left rounded-xl border transition-all duration-200 w-full ${
                  isCrafting
                    ? 'bg-gray-800 border-orange-500/50 shadow-[0_0_30px_-5px_rgba(249,115,22,0.3)] transform scale-[1.02]' 
                    : isLocked
                      ? 'bg-gray-900/40 border-gray-800 opacity-50 cursor-not-allowed'
                      : !canCraft
                        ? 'bg-gray-800 border-gray-700 opacity-80 cursor-not-allowed'
                        : 'bg-gray-800 border-gray-700 hover:border-orange-400 hover:bg-gray-750 active:scale-95 hover:shadow-lg'
                }`}
             >
                 {/* Active Background Pulse */}
                 {isCrafting && <div className="absolute inset-0 bg-orange-500/5 animate-pulse" />}

                 {/* Progress Bar */}
                 {isCrafting && (
                   <div className="absolute bottom-0 left-0 h-1.5 bg-gray-900 w-full z-10">
                       <div 
                         key={animKey}
                         className="h-full bg-gradient-to-r from-orange-500 to-amber-400 animate-progress origin-left" 
                         style={{ animationDuration: `${recipe.duration}s` }} 
                       />
                   </div>
                )}

                <div className="p-4 relative z-10">
                   <div className="flex justify-between items-start mb-3">
                      <div className="flex gap-3 items-center">
                         <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-inner border relative ${isCrafting ? 'bg-orange-900/20 border-orange-500/30' : 'bg-gray-900 border-gray-800'}`}>
                            {icon}
                            {recipe.output.count > 1 && (
                                <span className="absolute -bottom-1 -right-1 bg-gray-950 border border-gray-700 text-[9px] text-white px-1 rounded-full font-bold shadow">
                                    {recipe.output.count}
                                </span>
                            )}
                         </div>
                         <div>
                            <h3 className={`font-bold text-sm leading-tight ${isCrafting ? 'text-orange-300' : 'text-gray-200'}`}>{outputItem.name}</h3>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-[10px] text-gray-500 bg-gray-900 px-1.5 rounded">{recipe.duration}s</span>
                                <span className="text-[10px] font-mono text-cyan-500">+{recipe.xpReward} XP</span>
                            </div>
                         </div>
                      </div>
                      {isLocked && <span className="text-[10px] text-red-500 font-bold bg-red-900/20 px-1.5 py-0.5 rounded border border-red-900/30">Lvl {recipe.levelReq}</span>}
                   </div>

                   {/* Ingredients */}
                   <div className="bg-gray-950/50 rounded-lg p-2 space-y-1 border border-white/5">
                      {recipe.inputs.map((input, idx) => {
                          const have = gameState.inventory[input.itemId] || 0;
                          const hasEnough = have >= input.count;
                          return (
                             <div key={idx} className="flex justify-between text-[10px]">
                                <span className="text-gray-400 truncate pr-2">{ITEMS[input.itemId].name}</span>
                                <span className={`font-mono ${hasEnough ? 'text-gray-300' : 'text-red-400 font-bold'}`}>
                                   {have}/{input.count}
                                </span>
                             </div>
                          )
                      })}
                   </div>
                   
                   <div className="mt-3">
                      {isCrafting ? (
                        <div className="text-center text-xs text-orange-400 font-bold uppercase tracking-widest animate-pulse">Crafting...</div>
                      ) : !isLocked && canCraft ? (
                        <div className="text-center text-xs text-gray-500 group-hover:text-white uppercase tracking-widest font-bold transition-colors">Start</div>
                      ) : null}
                   </div>
                </div>
             </button>
           )
        })}
      </div>
    </div>
  );
};