
import React from 'react';
import { ViewState } from '../App';
import { GameState, SkillType } from '../types';
import { getTotalLevel } from '../utils/mechanics';

interface Props {
  isOpen: boolean;
  activeView: ViewState;
  setActiveView: (view: ViewState) => void;
  gameState: GameState;
}

export const Sidebar: React.FC<Props> = ({ isOpen, activeView, setActiveView, gameState }) => {
  const hpPct = (gameState.combat.currentHp / gameState.combat.maxHp) * 100;
  const mpPct = (gameState.mana.current / gameState.mana.max) * 100;
  const totalLevel = getTotalLevel(gameState);

  const NavItem = ({ view, label, icon }: { view: ViewState, label: string, icon: string }) => {
    const isActive = activeView === view;
    
    return (
      <button
        onClick={() => setActiveView(view)}
        className={`w-full flex items-center gap-3 px-4 py-2 text-sm font-medium transition-all duration-200 border-l-[3px] group rounded-r-md my-0.5 ${
          isActive 
            ? 'bg-gray-800 border-cyan-500 text-white' 
            : 'border-transparent text-gray-400 hover:bg-gray-800/30 hover:text-gray-200 hover:border-gray-700'
        }`}
      >
        <span className={`text-xl transition-all duration-200 ${isActive ? 'scale-110 opacity-100' : 'opacity-70 group-hover:opacity-100 group-hover:scale-105'}`}>
          {icon}
        </span>
        <span className="flex-1 text-left">{label}</span>
      </button>
    );
  };

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <div className="px-4 mt-6 mb-2 text-[10px] font-black uppercase tracking-widest text-gray-600 flex items-center gap-2">
      <div className="h-px bg-gray-800 flex-1"></div>
      <span>{children}</span>
      <div className="h-px bg-gray-800 flex-1"></div>
    </div>
  );

  return (
    <aside className={`fixed md:static inset-y-0 left-0 w-48 bg-[#0a0f16] border-r border-gray-800/80 flex flex-col z-50 transition-transform duration-300 ease-in-out shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
      {/* Brand */}
      <div className="h-16 flex items-center px-4 border-b border-gray-800 bg-gray-900/30 backdrop-blur-sm">
         <div className="w-7 h-7 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-lg flex items-center justify-center mr-2.5 shadow-[0_0_15px_rgba(6,182,212,0.3)] border border-white/10 shrink-0">
            <span className="text-white font-black text-lg italic">R</span>
         </div>
         <div className="flex flex-col">
            <h1 className="font-bold text-gray-100 tracking-tight leading-none text-base">Realm Idle</h1>
         </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-2 space-y-1 scrollbar-thin scrollbar-thumb-gray-800 pr-1">
        
        <div className="mt-2"></div>
        <NavItem view="BASE_CAMP" label="Base Camp" icon="⛺" />
        <NavItem view="MAGIC" label="Grimoire" icon="🔮" />
        <NavItem view="TOWN" label="Town" icon="🏘️" />
        <NavItem view="INVENTORY" label="Inventory" icon="🎒" />
        
        <SectionTitle>Activities</SectionTitle>
        <NavItem view="COMBAT" label="Dungeon" icon="⚔️" />
        <NavItem view={SkillType.EXPLORATION} label="Exploration" icon="🗺️" />

        <SectionTitle>Gathering</SectionTitle>
        <NavItem view={SkillType.WOODCUTTING} label="Woodcutting" icon="🪓" />
        <NavItem view={SkillType.MINING} label="Mining" icon="⛏️" />
        <NavItem view={SkillType.FISHING} label="Fishing" icon="🎣" />
        <NavItem view={SkillType.FARMING} label="Farming" icon="🌾" />
        <NavItem view={SkillType.GATHERING} label="Foraging" icon="🌿" />
        <NavItem view={SkillType.HUNTING} label="Hunting" icon="🏹" />

        <SectionTitle>Crafting</SectionTitle>
        <NavItem view={SkillType.WOODWORKING} label="Woodworking" icon="🪵" />
        <NavItem view={SkillType.SMITHING} label="Smithing" icon="⚒️" />
        <NavItem view={SkillType.LEATHERWORKING} label="Leatherwork" icon="🧥" />
        <NavItem view={SkillType.COOKING} label="Cooking" icon="🍳" />
        <NavItem view={SkillType.ALCHEMY} label="Alchemy" icon="⚗️" />
        <NavItem view={SkillType.ENCHANTING} label="Enchanting" icon="✨" />
        
        <div className="h-8"></div> {/* Spacer */}
      </div>

      {/* Footer Status */}
      <div className="p-3 bg-[#080c12] border-t border-gray-800 relative">
         <div className="space-y-2">
             {/* HP */}
             <div className="group">
                <div className="flex justify-between text-[9px] text-gray-400 mb-1 font-mono uppercase tracking-wider">
                    <span className="group-hover:text-red-400 transition-colors">HP</span>
                    <span>{Math.ceil(gameState.combat.currentHp)}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                    <div className="h-full bg-red-600 transition-all duration-300" style={{ width: `${hpPct}%` }} />
                </div>
             </div>
             {/* MP */}
             <div className="group">
                <div className="flex justify-between text-[9px] text-gray-400 mb-1 font-mono uppercase tracking-wider">
                    <span className="group-hover:text-blue-400 transition-colors">MP</span>
                    <span>{Math.floor(gameState.mana.current)}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden border border-gray-700">
                    <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${mpPct}%` }} />
                </div>
             </div>
             
             {/* Total Level Display */}
             <div className="mt-3 pt-2 border-t border-gray-800/50 flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-widest text-gray-500 font-bold">Total Lvl</span>
                <span className="text-sm font-mono font-bold text-amber-500">{totalLevel}</span>
             </div>
         </div>
      </div>
    </aside>
  );
};
