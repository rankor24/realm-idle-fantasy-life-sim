import React, { useState, useEffect } from 'react';
import { useGameEngine } from './hooks/useGameEngine';
import { Sidebar } from './components/Sidebar';
import { SkillPage } from './components/SkillPage';
import { CombatView } from './components/CombatView';
import { ExplorationView } from './components/ExplorationView';
import { InventoryView } from './components/InventoryView';
import { TownView } from './components/TownView';
import { MagicView } from './components/MagicView';
import { BaseCampView } from './components/BaseCampView';
import { EnchantingView } from './components/EnchantingView';
import { SkillType } from './types';
import { FloatingText } from './components/FloatingText';
import { BuildBadge } from './components/BuildBadge';

export type ViewState = 
  | 'COMBAT' 
  | 'INVENTORY' 
  | 'TOWN' 
  | 'MAGIC'
  | 'BASE_CAMP'
  | SkillType;

export default function App() {
  const { gameState, logs, actions } = useGameEngine();
  const [activeView, setActiveView] = useState<ViewState>('BASE_CAMP');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [recentLogs, setRecentLogs] = useState(logs);

  // Sync logs for floating text triggers
  useEffect(() => {
    setRecentLogs(logs);
  }, [logs]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Define specialized views that should NOT use the generic SkillPage
  const hasSpecialView = (view: ViewState) => 
    view === 'COMBAT' || 
    view === 'MAGIC' || 
    view === 'INVENTORY' || 
    view === 'TOWN' || 
    view === 'BASE_CAMP' || 
    view === SkillType.ENCHANTING || 
    view === SkillType.EXPLORATION;

  return (
    <div className="flex h-screen bg-[#0b101a] text-gray-100 overflow-hidden font-sans selection:bg-emerald-500/30">
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        activeView={activeView} 
        setActiveView={(view) => {
          setActiveView(view);
          setIsSidebarOpen(false);
        }}
        gameState={gameState}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full relative w-full transition-all duration-300">
        
        {/* Mobile Header */}
        <header className="h-16 bg-gray-900/90 border-b border-gray-800 flex items-center justify-between px-4 md:hidden z-30 backdrop-blur-md">
          <button onClick={toggleSidebar} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-500">Realm Idle</span>
          <div className="w-6" /> {/* Spacer */}
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth relative">
           
           {/* Active Task Indicator (Global) */}
           {gameState.activeTask && (
             <div className="absolute top-4 right-4 z-20 pointer-events-none">
                <div className="bg-gray-900/90 border border-green-500/30 text-green-400 text-xs px-4 py-2 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.15)] flex items-center gap-3 backdrop-blur-md animate-pulse">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                  <span className="font-mono font-bold tracking-wider uppercase">
                    {gameState.activeTask.type === 'SKILL' ? 'Gathering' : 
                     gameState.activeTask.type === 'IDLE' ? 'Crafting' :
                     gameState.activeTask.type === 'COMBAT' ? 'Fighting' : 
                     gameState.activeTask.type === 'EXPLORATION' ? 'Exploring' : 
                     gameState.activeTask.type === 'GUILD' ? 'Guild Work' : 
                     gameState.activeTask.type === 'REST' ? 'Resting' : 
                     gameState.activeTask.type === 'THIEVING' ? 'Thieving' : 'Training'}
                  </span>
                </div>
             </div>
           )}

           <div className="max-w-5xl mx-auto w-full min-h-full">
            
            {/* Generic Skill Page (Gathering & Crafting) */}
            {!hasSpecialView(activeView) && Object.values(SkillType).includes(activeView as SkillType) && (
              <SkillPage 
                skill={activeView as SkillType} 
                gameState={gameState} 
                actions={actions} 
              />
            )}

            {/* Specialized Views */}
            {activeView === SkillType.ENCHANTING && (
                <EnchantingView gameState={gameState} actions={actions} />
            )}

            {activeView === 'COMBAT' && (
              <CombatView
                gameState={gameState}
                startCombat={actions.startCombat}
                stopAction={actions.stopAction}
                castSpell={actions.castSpell}
              />
            )}

            {activeView === SkillType.EXPLORATION && (
              <ExplorationView 
                gameState={gameState} 
                startExploration={actions.startExploration}
                stopAction={actions.stopAction}
                castSpell={actions.castSpell}
              />
            )}
            
            {activeView === 'MAGIC' && (
              <MagicView gameState={gameState} castSpell={actions.castSpell} startTraining={actions.startTraining} stopAction={actions.stopAction} />
            )}

            {activeView === 'INVENTORY' && (
              <InventoryView gameState={gameState} equipItem={actions.equipItem} consumeItem={actions.consumeItem} />
            )}

            {activeView === 'TOWN' && (
              <TownView 
                gameState={gameState} 
                joinGuild={actions.joinGuild} 
                startGuildTask={actions.startGuildTask} 
                sellItem={actions.sellItem} 
                onAcceptQuest={actions.acceptQuest} 
                actions={actions}
              />
            )}

            {activeView === 'BASE_CAMP' && (
              <BaseCampView 
                gameState={gameState} 
                upgradeBaseCamp={actions.upgradeBaseCamp} 
                startTraining={actions.startTraining}
                startResting={actions.startResting}
                stopAction={actions.stopAction}
                onNavigate={setActiveView}
              />
            )}
           </div>
        </main>

        {/* Global Floating Text Layer */}
        <FloatingText logs={recentLogs} />

        {/* Build hash in corner — small, monospace, low opacity */}
        <BuildBadge />
      </div>
    </div>
  );
}