
import React from 'react';
import { GameState, SkillType } from '../types';
import { BASE_CAMP_UPGRADES, ITEMS } from '../constants';
import { getTotalLevel } from '../utils/mechanics';
import { ActiveEffectsBar } from './ActiveEffectsBar';
import { ViewState } from '../App';

interface Props {
  gameState: GameState;
  upgradeBaseCamp: () => void;
  startTraining: (skill: SkillType) => void;
  startResting: () => void;
  stopAction: () => void;
  onNavigate: (view: ViewState) => void;
}

export const BaseCampView: React.FC<Props> = ({ gameState, upgradeBaseCamp, startTraining, startResting, stopAction, onNavigate }) => {
  const currentLevel = gameState.baseCampLevel || 0;
  const currentCamp = BASE_CAMP_UPGRADES[currentLevel];
  const nextLevel = currentLevel + 1;
  const nextCamp = nextLevel < BASE_CAMP_UPGRADES.length ? BASE_CAMP_UPGRADES[nextLevel] : null;
  const totalLevel = getTotalLevel(gameState);
  
  const isResting = gameState.activeTask?.type === 'REST';
  const isTraining = gameState.activeTask?.type === 'TRAINING' && gameState.activeTask?.id === SkillType.COMBAT;

  return (
    <div className="p-4 md:p-8 animate-fade-in pb-32 max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-6">
            <h2 className="text-3xl font-black text-orange-500 flex items-center gap-3">
                <span className="text-4xl">⛺</span> Base Camp
            </h2>
            <div className="px-4 py-1.5 bg-gray-900 border border-gray-700 rounded-full text-xs font-mono">
                Overall Level: <span className="text-amber-500 font-bold">{totalLevel}</span>
            </div>
        </div>
        
        <ActiveEffectsBar activeEffects={gameState.activeEffects} />

        <div className="grid grid-cols-1 gap-8">
            {/* Current Status */}
            <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl relative overflow-hidden text-center">
                 <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-600 to-amber-500"></div>
                 
                 <div className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">Current Tier</div>
                 <h3 className="text-4xl font-black text-white mb-4 drop-shadow-lg">{currentCamp.name}</h3>
                 <p className="text-gray-400 italic mb-8 max-w-lg mx-auto leading-relaxed">"{currentCamp.description}"</p>
                 
                 <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-900 rounded-full border-4 border-gray-700 shadow-inner mb-4">
                    <span className="text-5xl">
                        {currentLevel === 0 ? '🔥' : 
                         currentLevel === 1 ? '⛺' :
                         currentLevel === 2 ? '🛖' : 
                         currentLevel === 3 ? '🏡' :
                         currentLevel === 4 ? '🏰' : '🏯'}
                    </span>
                 </div>
            </div>

            {/* Camp Activities */}
            <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-700">
                <h4 className="text-lg font-bold text-gray-200 mb-4 flex items-center gap-2 uppercase tracking-wide">
                    <span>⛺</span> Camp Activities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Rest */}
                    <button 
                        onClick={() => isResting ? stopAction() : startResting()}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${
                            isResting 
                            ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
                            : 'bg-gray-800 border-gray-700 hover:bg-gray-750 hover:border-blue-400'
                        }`}
                    >
                        <div className="text-3xl">💤</div>
                        <div className="text-center">
                            <div className={`font-bold ${isResting ? 'text-blue-400' : 'text-gray-300'}`}>Rest by Fire</div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
                                {isResting ? 'Restoring HP/MP...' : 'Regen HP & MP'}
                            </div>
                        </div>
                    </button>

                    {/* Cooking Link */}
                    <button 
                        onClick={() => onNavigate(SkillType.COOKING)}
                        className="p-4 rounded-xl border border-gray-700 bg-gray-800 hover:bg-gray-750 hover:border-orange-400 flex flex-col items-center gap-3 transition-all"
                    >
                        <div className="text-3xl">🍳</div>
                        <div className="text-center">
                            <div className="font-bold text-gray-300">Cook Food</div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
                                Go to Kitchen
                            </div>
                        </div>
                    </button>

                    {/* Training Dummy */}
                    <button 
                        onClick={() => isTraining ? stopAction() : startTraining(SkillType.COMBAT)}
                        disabled={!!gameState.activeTask && !isTraining}
                        className={`p-4 rounded-xl border flex flex-col items-center gap-3 transition-all ${
                            isTraining 
                            ? 'bg-red-900/20 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
                            : gameState.activeTask 
                                ? 'bg-gray-800/50 border-gray-800 opacity-50 cursor-not-allowed'
                                : 'bg-gray-800 border-gray-700 hover:bg-gray-750 hover:border-red-400'
                        }`}
                    >
                        <div className="text-3xl">🪵</div>
                        <div className="text-center">
                            <div className={`font-bold ${isTraining ? 'text-red-400' : 'text-gray-300'}`}>Practice Dummy</div>
                            <div className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
                                {isTraining ? 'Training...' : 'Safe Combat XP'}
                            </div>
                        </div>
                    </button>
                </div>
            </div>

            {/* Upgrade Section */}
            {nextCamp ? (
                <div className="bg-gray-900 rounded-xl p-6 border border-gray-700 border-dashed relative">
                    <h4 className="text-xl font-bold text-gray-200 mb-6 flex items-center gap-2">
                        <span>🔨</span> Next Upgrade: <span className="text-orange-400">{nextCamp.name}</span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Costs */}
                        <div>
                            <h5 className="text-xs uppercase font-bold text-gray-500 mb-3">Material Requirements</h5>
                            <div className="space-y-2">
                                {nextCamp.cost.map((cost, idx) => {
                                    const have = gameState.inventory[cost.itemId] || 0;
                                    const hasEnough = have >= cost.count;
                                    return (
                                        <div key={idx} className="flex justify-between items-center bg-gray-800 p-2 rounded border border-gray-700">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xl">{ITEMS[cost.itemId].type === 'Resource' ? '🪵' : '🧱'}</span>
                                                <span className={`text-sm font-medium ${hasEnough ? 'text-gray-300' : 'text-gray-400'}`}>{ITEMS[cost.itemId].name}</span>
                                            </div>
                                            <span className={`text-xs font-mono font-bold ${hasEnough ? 'text-green-400' : 'text-red-400'}`}>
                                                {have} / {cost.count}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Level Requirement & Button */}
                        <div className="flex flex-col justify-between">
                            <div>
                                <h5 className="text-xs uppercase font-bold text-gray-500 mb-3">Skill Requirement</h5>
                                <div className={`flex justify-between items-center bg-gray-800 p-3 rounded border ${totalLevel >= nextCamp.reqTotalLevel ? 'border-green-900/50 bg-green-900/10' : 'border-gray-700'}`}>
                                    <span className="text-sm font-bold text-gray-300">Total Character Level</span>
                                    <span className={`text-sm font-mono font-bold ${totalLevel >= nextCamp.reqTotalLevel ? 'text-green-400' : 'text-red-400'}`}>
                                        {totalLevel} / {nextCamp.reqTotalLevel}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={upgradeBaseCamp}
                                disabled={totalLevel < nextCamp.reqTotalLevel || !nextCamp.cost.every(c => (gameState.inventory[c.itemId] || 0) >= c.count)}
                                className="w-full mt-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed bg-orange-600 hover:bg-orange-500 text-white shadow-lg shadow-orange-900/20"
                            >
                                Build Upgrade
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 text-center border border-gray-700">
                    <span className="text-6xl mb-4 block">👑</span>
                    <h3 className="text-2xl font-bold text-orange-400 mb-2">Maximum Level Reached</h3>
                    <p className="text-gray-400">You have constructed the grandest castle in the realm. Your legacy is secured.</p>
                </div>
            )}
        </div>
    </div>
  );
};
