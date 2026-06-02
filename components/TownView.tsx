
import React, { useState } from 'react';
import { GameState, SkillType } from '../types';
import { GUILDS, ITEMS, TAVERN_NPCS, THIEVING_NODES } from '../constants';
import { generateQuestFlavor, chatWithNPC } from '../services/geminiService';
import { ActiveEffectsBar } from './ActiveEffectsBar';

interface Props {
  gameState: GameState;
  joinGuild: (id: string) => void;
  startGuildTask: (guildId: string, task: any) => void;
  sellItem: (itemId: string) => void;
  onAcceptQuest: (questData: any) => void;
  actions: any;
}

type BuildingId = 'SQUARE' | 'BATTLE' | 'MAGIC' | 'THIEVES' | 'TRADERS' | 'TAVERN';

const SHOP_ITEMS = [
    'wood_log', 'iron_ore', 'coal', 'flour', 'water_flask', 
    'glass_vial', 'minor_rejuv', 'health_potion', 'mana_potion',
    'bronze_sword', 'bronze_helm', 'leather_gloves'
];

export const TownView: React.FC<Props> = ({ gameState, joinGuild, startGuildTask, sellItem, onAcceptQuest, actions }) => {
  const [activeBuilding, setActiveBuilding] = useState<BuildingId>('SQUARE');
  const [npcChat, setNpcChat] = useState<{ npcId: string, message: string }>({ npcId: '', message: '' });
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [questLoading, setQuestLoading] = useState(false);
  const [marketTab, setMarketTab] = useState<'BUY' | 'SELL' | 'TRENDS'>('SELL');

  // --- Logic ---
  const handleNewQuest = async () => {
    if (gameState.quest) return;
    setQuestLoading(true);
    const targetId = 'wood_log'; // Simplified logic
    const count = 10;
    
    // Flavor request
    const flavor = await generateQuestFlavor(ITEMS[targetId].name, count, gameState.skills[SkillType.COMBAT].level, 'Adventurer');
    
    const newQuest = {
        active: true,
        description: flavor.questDescription,
        name: flavor.questName,
        requirement: { itemId: targetId, count },
        progress: 0,
        rewardGold: count * ITEMS[targetId].value * 3
    };
    onAcceptQuest(newQuest);
    setQuestLoading(false);
  };

  const handleNpcChat = async (npc: any) => {
      if (!chatInput.trim()) return;
      setChatLoading(true);
      const reply = await chatWithNPC(npc.name, npc.role, chatInput);
      setNpcChat({ npcId: npc.id, message: reply });
      setChatLoading(false);
      setChatInput('');
  };

  // --- Components ---

  const BuildingCard = ({ id, icon, title, desc, theme }: { id: BuildingId, icon: string, title: string, desc: string, theme: 'red' | 'blue' | 'zinc' | 'yellow' | 'orange' }) => {
      const colorMap = {
          red: 'bg-red-950/30 border-red-900/50 hover:border-red-500 hover:bg-red-900/40 text-red-200',
          blue: 'bg-indigo-950/30 border-indigo-900/50 hover:border-indigo-500 hover:bg-indigo-900/40 text-indigo-200',
          zinc: 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-500 hover:bg-zinc-800 text-zinc-200',
          yellow: 'bg-yellow-950/30 border-yellow-900/50 hover:border-yellow-500 hover:bg-yellow-900/40 text-yellow-200',
          orange: 'bg-orange-950/30 border-orange-900/50 hover:border-orange-500 hover:bg-orange-900/40 text-orange-200',
      };

      return (
        <button 
            onClick={() => setActiveBuilding(id)}
            className={`group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 border ${colorMap[theme]} flex flex-col gap-4 h-full shadow-lg`}
        >
            <div className="flex items-start justify-between w-full">
                <div className="p-3 rounded-lg bg-black/20 text-3xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                    {icon}
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-bold uppercase tracking-widest border border-current px-2 py-1 rounded">
                    Enter
                </div>
            </div>
            <div>
                <h3 className="text-xl font-bold font-serif mb-1">{title}</h3>
                <p className="text-sm opacity-70 font-sans leading-relaxed">{desc}</p>
            </div>
        </button>
      );
  };

  const BackButton = () => (
      <button 
          onClick={() => setActiveBuilding('SQUARE')}
          className="flex items-center gap-2 text-gray-400 hover:text-amber-100 transition-colors mb-6 group"
      >
          <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-amber-900/50 border border-gray-700 group-hover:border-amber-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </div>
          <span className="font-bold text-sm uppercase tracking-wide font-serif">Back to Town Square</span>
      </button>
  );

  const GuildSection = ({ guildId }: { guildId: string }) => {
    const guild = GUILDS[guildId];
    const membership = gameState.guilds[guildId];
    const isMember = !!membership;
    const rank = isMember ? guild.ranks.filter(r => membership.reputation >= r.reqRep).pop()?.title || 'Initiate' : 'Non-Member';
    const rep = membership ? membership.reputation : 0;
    
    const req = guild.requirements;
    const hasSkill = !req.skill || gameState.skills[req.skill].level >= (req.level || 1);
    const hasGold = !req.gold || gameState.gold >= req.gold;
    const canJoin = hasSkill && hasGold;

    return (
        <div className="bg-gray-900/80 rounded-xl p-6 border border-gray-700 mb-8 backdrop-blur-sm">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-gray-800 pb-6">
                 <div>
                     <h3 className="text-2xl font-black text-white mb-1">{guild.name}</h3>
                     <p className="text-gray-400 italic mb-2">"{guild.description}"</p>
                     {!isMember && (
                         <div className="text-xs bg-black/40 p-2 rounded border border-gray-800 inline-block">
                             <div className="font-bold text-gray-500 uppercase tracking-wide mb-1">Entry Requirements</div>
                             <div className={`flex items-center gap-2 ${hasSkill ? 'text-green-400' : 'text-red-400'}`}>
                                 <span>• {req.skill ? `${req.skill} Level ${req.level}` : `Level ${req.level || 1}`}</span>
                                 {hasSkill ? '✓' : '✗'}
                             </div>
                             <div className={`flex items-center gap-2 ${hasGold ? 'text-green-400' : 'text-red-400'}`}>
                                 <span>• {req.gold || 0} Gold</span>
                                 {hasGold ? '✓' : '✗'}
                             </div>
                         </div>
                     )}
                 </div>
                 
                 {!isMember ? (
                     <button 
                        onClick={() => joinGuild(guildId)} 
                        disabled={!canJoin}
                        className={`px-6 py-2 rounded-lg font-bold text-sm uppercase tracking-wide shadow-lg transition-all ${canJoin ? 'bg-blue-600 hover:bg-blue-500 text-white hover:-translate-y-0.5' : 'bg-gray-700 text-gray-500 cursor-not-allowed opacity-50'}`}
                     >
                         Join Guild (-{req.gold}g)
                     </button>
                 ) : (
                     <div className="bg-black/30 px-4 py-2 rounded-lg border border-gray-700 flex gap-6">
                         <div>
                             <div className="text-[10px] uppercase font-bold text-gray-500">Rank</div>
                             <div className="text-blue-400 font-bold">{rank}</div>
                         </div>
                         <div>
                             <div className="text-[10px] uppercase font-bold text-gray-500">Reputation</div>
                             <div className="text-white font-mono">{rep}</div>
                         </div>
                     </div>
                 )}
             </div>

             {isMember ? (
                 <div>
                     <h4 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <span>📜</span> Available Contracts
                     </h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                         {guild.tasks.map(task => {
                             const skillType = guild.requirements.skill || SkillType.COMBAT; 
                             const isLocked = (gameState.skills[skillType].level < task.levelReq); 
                             const isActive = gameState.activeTask?.id === `${guildId}__${task.id}`;
                             
                             return (
                                 <button 
                                   key={task.id}
                                   disabled={isLocked || (!!gameState.activeTask && !isActive)}
                                   onClick={() => isActive ? {} : startGuildTask(guildId, task)}
                                   className={`p-4 rounded-xl border text-left transition-all ${
                                       isActive 
                                         ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]' 
                                         : isLocked
                                            ? 'bg-gray-900/50 border-gray-800 opacity-50 cursor-not-allowed'
                                            : 'bg-gray-800 border-gray-700 hover:bg-gray-750 hover:border-gray-500'
                                   }`}
                                 >
                                     <div className="flex justify-between items-center mb-2">
                                         <span className="font-bold text-gray-200">{task.description}</span>
                                         {isActive && <span className="px-2 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] rounded uppercase font-bold animate-pulse">Active</span>}
                                         {isLocked && <span className="text-xs text-red-500 font-bold">Lvl {task.levelReq}</span>}
                                     </div>
                                     <div className="flex items-center gap-4 text-xs text-gray-500">
                                         <span className="flex items-center gap-1">⏱️ {task.duration}s</span>
                                         <span className="flex items-center gap-1 text-yellow-500">💰 {task.rewardGold}</span>
                                         <span className="flex items-center gap-1 text-blue-400">⭐ {task.rewardRep}</span>
                                     </div>
                                 </button>
                             )
                         })}
                     </div>
                 </div>
             ) : (
                 <div className="text-center p-8 bg-black/20 rounded-xl border border-dashed border-gray-700 text-gray-500 italic">
                     Join the guild to access contracts and training.
                 </div>
             )}
        </div>
    );
  };

  const PaidTrainingCard = ({ skill, cost, label, sub }: { skill: SkillType, cost: number, label: string, sub: string }) => {
    const isTraining = gameState.activeTask?.type === 'TRAINING_PAID' && gameState.activeTask?.id === skill;
    return (
        <button 
           onClick={() => isTraining ? actions.stopAction() : actions.startPaidTraining(skill, cost)}
           className={`w-full p-4 rounded-xl border flex justify-between items-center transition-all group ${
               isTraining 
                 ? 'bg-amber-900/10 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.1)]' 
                 : 'bg-gray-800 border-gray-700 hover:border-gray-500 hover:bg-gray-750'
           }`}
        >
            <div className="text-left">
                <div className={`font-bold ${isTraining ? 'text-amber-400' : 'text-gray-200'}`}>{label}</div>
                <div className="text-xs text-gray-500">{sub}</div>
            </div>
            <div className="text-right">
                <div className="text-amber-400 font-bold font-mono">-{cost}g<span className="text-xs text-gray-500">/s</span></div>
                <div className="text-[10px] text-emerald-500 font-mono bg-emerald-900/20 px-1.5 py-0.5 rounded mt-1">+25 XP/s</div>
            </div>
        </button>
    )
  };

  // --- Views ---

  if (activeBuilding === 'SQUARE') {
      return (
          <div className="p-6 max-w-5xl mx-auto pb-32 animate-fade-in">
              {/* Header */}
              <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-amber-900/30 pb-6">
                 <div>
                    <h1 className="text-4xl font-bold text-amber-100 tracking-tight mb-2 font-serif">Town Square</h1>
                    <p className="text-amber-400/60 font-serif italic">The cobblestones are warm underfoot. Adventure awaits.</p>
                 </div>
                 <div className="bg-black/30 border border-amber-900/50 px-6 py-3 rounded-xl flex items-center gap-3 shadow-lg mt-4 md:mt-0">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">💰</div>
                    <span className="text-xl font-mono font-bold text-amber-100">{gameState.gold.toLocaleString()}</span>
                 </div>
              </div>

              {/* Notice Board */}
              <div className="mb-10 relative group">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-amber-900/20 blur-xl rounded-full opacity-20 group-hover:opacity-30 transition-opacity"></div>
                  
                  <div className="relative bg-[#2a221c] border-2 border-[#5c4d41] rounded-xl p-8 shadow-2xl overflow-hidden">
                      {/* Subtle wood grain pattern overlay */}
                      <div className="absolute top-0 left-0 w-full h-2 bg-[#1a1512]/50"></div>
                      
                      <div className="flex flex-col gap-6">
                          <div className="flex items-center justify-between">
                              <h3 className="text-2xl font-bold text-amber-500 font-serif tracking-wider flex items-center gap-3">
                                  <span className="text-3xl">📜</span> TOWN NOTICES
                              </h3>
                              <ActiveEffectsBar activeEffects={gameState.activeEffects} />
                          </div>
                          
                          <div className="min-h-[120px] flex items-center justify-center bg-[#1e1915] rounded-lg p-6 border border-[#3d3228] shadow-inner">
                              {gameState.quest ? (
                                  <div className="w-full max-w-2xl bg-[#eaddcf] text-[#2a221c] p-6 rounded shadow-md border border-[#c2b4a3] relative transform md:-rotate-1 transition-transform hover:rotate-0">
                                      {/* Pin Graphic */}
                                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#8b4513] shadow-sm border border-[#5c2e0e]"></div>
                                      
                                      <h4 className="font-bold text-xl mb-2 uppercase tracking-tight border-b border-[#c2b4a3] pb-2 border-dashed flex justify-between">
                                          <span>{gameState.quest.name}</span>
                                          <span className="text-[#8b4513] text-sm bg-[#d4c5b5] px-2 py-0.5 rounded">Reward: {gameState.quest.rewardGold}g</span>
                                      </h4>
                                      <p className="italic font-serif mb-6 text-lg leading-relaxed text-[#4a3b32]">"{gameState.quest.description}"</p>
                                      
                                      <div className="flex justify-between items-center text-sm font-bold bg-[#d4c5b5]/50 p-3 rounded border border-[#c2b4a3]">
                                          <span className="flex items-center gap-2">
                                              <span className="uppercase text-xs tracking-widest text-[#8b4513]">Requirement:</span>
                                              <span>{gameState.quest.requirement.count}x {ITEMS[gameState.quest.requirement.itemId].name}</span>
                                          </span>
                                          <span className="text-[#8b4513] text-lg">{gameState.quest.progress} / {gameState.quest.requirement.count}</span>
                                      </div>
                                  </div>
                              ) : (
                                  <div className="text-center">
                                      <p className="text-amber-200/60 italic mb-6 text-lg">The board is quiet today.</p>
                                      <button 
                                          onClick={handleNewQuest}
                                          disabled={questLoading}
                                          className="bg-amber-700 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg border-b-4 border-amber-900 active:border-b-0 active:translate-y-1 transition-all uppercase tracking-widest text-sm"
                                      >
                                          {questLoading ? 'Checking...' : 'Look for Work'}
                                      </button>
                                  </div>
                              )}
                          </div>
                      </div>
                  </div>
              </div>

              {/* Building Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <BuildingCard 
                      id="BATTLE" 
                      icon="⚔️" 
                      title="Iron Vanguard" 
                      desc="For those who live by the blade. Training and bounties available." 
                      theme="red"
                  />
                  <BuildingCard 
                      id="MAGIC" 
                      icon="🔮" 
                      title="Arcane Circle" 
                      desc="Unlock the mysteries of the cosmos through study and alchemy." 
                      theme="blue"
                  />
                  <BuildingCard 
                      id="THIEVES" 
                      icon="🗡️" 
                      title="The Unseen" 
                      desc="Shadows have ears, and pockets have openings. Tread carefully." 
                      theme="zinc"
                  />
                  <BuildingCard 
                      id="TRADERS" 
                      icon="⚖️" 
                      title="Marketplace" 
                      desc="The flow of coin drives the realm. Buy low, sell high." 
                      theme="yellow"
                  />
                  <BuildingCard 
                      id="TAVERN" 
                      icon="🍺" 
                      title="Rusty Tankard" 
                      desc="Warm fire, cold ale, and the latest rumors from travelers." 
                      theme="orange"
                  />
                  
                  {/* Decorative Filler / Info */}
                  <div className="rounded-xl p-6 border border-dashed border-gray-800 flex flex-col justify-center items-center text-center opacity-50">
                       <div className="text-4xl mb-2">🗺️</div>
                       <p className="text-sm text-gray-500">More locations discovered as you level up.</p>
                  </div>
              </div>
          </div>
      );
  }

  // --- Building Interiors ---

  return (
    <div className="p-4 md:p-8 animate-fade-in max-w-5xl mx-auto pb-32">
        <div className="flex justify-between items-center mb-6">
            <BackButton />
            <div className="bg-gray-900 border border-gray-800 px-4 py-1.5 rounded-full shadow text-sm">
                <span className="text-yellow-500 mr-2">💰</span>
                <span className="font-mono font-bold text-gray-200">{gameState.gold.toLocaleString()}</span>
            </div>
        </div>

        {activeBuilding === 'BATTLE' && (
            <div className="animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-red-900/30 rounded-2xl flex items-center justify-center text-4xl border border-red-500/30 shadow-lg shadow-red-900/20">⚔️</div>
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight">Iron Vanguard</h2>
                        <p className="text-red-400 font-bold uppercase tracking-wide text-xs mt-1">Combat Guild Headquarters</p>
                    </div>
                </div>

                <GuildSection guildId="battle" />

                {gameState.guilds['battle'] && (
                    <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <span>💪</span> Training Grounds
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <PaidTrainingCard skill={SkillType.COMBAT} cost={10} label="Sparring Pit" sub="Train Combat Skill" />
                        </div>
                    </div>
                )}
            </div>
        )}

        {activeBuilding === 'MAGIC' && (
            <div className="animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-indigo-900/30 rounded-2xl flex items-center justify-center text-4xl border border-indigo-500/30 shadow-lg shadow-indigo-900/20">🔮</div>
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight">Arcane Circle</h2>
                        <p className="text-indigo-400 font-bold uppercase tracking-wide text-xs mt-1">Tower of High Sorcery</p>
                    </div>
                </div>

                <GuildSection guildId="magic" />

                {gameState.guilds['magic'] && (
                    <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <span>📚</span> Study & Research
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <PaidTrainingCard skill={SkillType.MAGIC} cost={15} label="Grand Library" sub="Train Magic Skill" />
                            <PaidTrainingCard skill={SkillType.ALCHEMY} cost={15} label="Alchemy Lab" sub="Train Alchemy Skill" />
                        </div>
                    </div>
                )}
            </div>
        )}

        {activeBuilding === 'THIEVES' && (
             <div className="animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center text-4xl border border-zinc-600 shadow-lg shadow-black">🗡️</div>
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight">The Unseen Hand</h2>
                        <p className="text-zinc-400 font-bold uppercase tracking-wide text-xs mt-1">Thieves Guild Sanctuary</p>
                    </div>
                </div>

                <GuildSection guildId="thieves" />

                <div className="bg-black/40 rounded-xl p-6 border border-zinc-800">
                    <h3 className="text-lg font-bold text-gray-300 mb-6 flex items-center gap-2">
                        <span>💰</span> Targets of Opportunity
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {THIEVING_NODES.map(node => {
                            const isLocked = gameState.skills[SkillType.THIEVING].level < node.levelReq;
                            const isActive = gameState.activeTask?.id === node.id;
                            
                            return (
                                <button 
                                key={node.id}
                                disabled={isLocked}
                                onClick={() => isActive ? actions.stopAction() : actions.startThieving(node.id)}
                                className={`relative p-4 rounded-xl border text-left flex flex-col h-full transition-all group ${
                                    isActive 
                                    ? 'bg-zinc-900 border-zinc-400 ring-1 ring-zinc-500/50' 
                                    : isLocked 
                                    ? 'bg-black/60 border-zinc-900 opacity-40 cursor-not-allowed' 
                                    : 'bg-zinc-900/50 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-600'
                                }`}
                                >
                                    {isActive && <div className="absolute top-0 right-0 p-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div></div>}
                                    
                                    <div className="flex justify-between items-start mb-3">
                                        <span className={`font-bold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>{node.name}</span>
                                        {isLocked && <span className="text-[10px] text-red-500 font-mono bg-red-900/20 px-1.5 rounded">Lvl {node.levelReq}</span>}
                                    </div>
                                    
                                    <div className="mt-auto space-y-2">
                                        <div className="flex justify-between items-center text-xs bg-black/30 p-1.5 rounded">
                                            <span className="text-gray-500">Gold</span>
                                            <span className="text-yellow-500 font-mono font-bold">{node.goldReward.min}-{node.goldReward.max}</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs bg-black/30 p-1.5 rounded">
                                            <span className="text-gray-500">Success</span>
                                            <span className={`font-bold ${node.successChance > 0.6 ? 'text-green-400' : 'text-orange-400'}`}>{Math.round(node.successChance * 100)}%</span>
                                        </div>
                                        <div className="flex justify-between items-center text-xs bg-black/30 p-1.5 rounded">
                                            <span className="text-gray-500">Risk</span>
                                            <span className="text-red-400 font-bold">{node.stunDamage} dmg</span>
                                        </div>
                                    </div>
                                    
                                    {isActive && (
                                        <div className="absolute bottom-0 left-0 h-1 bg-zinc-500 animate-progress w-full rounded-b-xl" style={{ animationDuration: `${node.interval}ms` }}></div>
                                    )}
                                </button>
                            )
                        })}
                    </div>
                </div>
             </div>
        )}

        {activeBuilding === 'TRADERS' && (
             <div className="animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-yellow-900/30 rounded-2xl flex items-center justify-center text-4xl border border-yellow-500/30 shadow-lg shadow-yellow-900/20">⚖️</div>
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight">Golden Scale Market</h2>
                        <p className="text-yellow-500 font-bold uppercase tracking-wide text-xs mt-1">Commerce & Trade Center</p>
                    </div>
                </div>

                <GuildSection guildId="traders" />

                {/* Market Interface */}
                <div className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden shadow-2xl">
                    <div className="flex border-b border-gray-700">
                        <button 
                            onClick={() => setMarketTab('SELL')}
                            className={`flex-1 py-4 font-bold text-sm uppercase tracking-wide transition-colors ${marketTab === 'SELL' ? 'bg-gray-800 text-yellow-400 border-b-2 border-yellow-500' : 'text-gray-400 hover:bg-gray-800/50'}`}
                        >
                            Sell Items
                        </button>
                        <button 
                            onClick={() => setMarketTab('BUY')}
                            className={`flex-1 py-4 font-bold text-sm uppercase tracking-wide transition-colors ${marketTab === 'BUY' ? 'bg-gray-800 text-green-400 border-b-2 border-green-500' : 'text-gray-400 hover:bg-gray-800/50'}`}
                        >
                            Buy Goods
                        </button>
                        <button 
                            onClick={() => setMarketTab('TRENDS')}
                            className={`flex-1 py-4 font-bold text-sm uppercase tracking-wide transition-colors ${marketTab === 'TRENDS' ? 'bg-gray-800 text-blue-400 border-b-2 border-blue-500' : 'text-gray-400 hover:bg-gray-800/50'}`}
                        >
                            Market Trends
                        </button>
                    </div>

                    <div className="p-6 h-[500px] overflow-y-auto custom-scrollbar bg-gray-900/50">
                        {/* BUY TAB */}
                        {marketTab === 'BUY' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {SHOP_ITEMS.map(itemId => {
                                    const item = ITEMS[itemId];
                                    if(!item) return null;
                                    let price = Math.ceil(item.value * 2); // Markup
                                    if(gameState.marketTrends[itemId]) price = Math.ceil(price * gameState.marketTrends[itemId]);
                                    
                                    const canAfford = gameState.gold >= price;

                                    return (
                                        <div key={itemId} className="bg-gray-800 p-3 rounded-lg border border-gray-700 flex justify-between items-center group hover:border-gray-500 transition-colors">
                                            <div>
                                                <div className="font-bold text-gray-200 text-sm">{item.name}</div>
                                                <div className="text-[10px] text-gray-500">{item.description}</div>
                                            </div>
                                            <button 
                                                onClick={() => actions.buyItem(itemId, 1)}
                                                disabled={!canAfford}
                                                className={`px-3 py-1.5 rounded text-xs font-bold border transition-all ${
                                                    canAfford 
                                                    ? 'bg-green-900/30 border-green-700 text-green-400 hover:bg-green-800/50' 
                                                    : 'bg-gray-900 border-gray-800 text-gray-600 cursor-not-allowed'
                                                }`}
                                            >
                                                {price}g
                                            </button>
                                        </div>
                                    )
                                })}
                            </div>
                        )}

                        {/* SELL TAB */}
                        {marketTab === 'SELL' && (
                            <div className="space-y-2">
                                {Object.keys(gameState.inventory).length === 0 && (
                                    <div className="text-center py-20 text-gray-600 italic">Inventory is empty. Go gather some resources!</div>
                                )}
                                {Object.entries(gameState.inventory).map(([itemId, count]) => {
                                    const item = ITEMS[itemId];
                                    const trend = gameState.marketTrends[itemId] || 1.0;
                                    const basePrice = item.value;
                                    
                                    // Calculate Guild Bonus
                                    let bonus = 0;
                                    if(gameState.guilds['traders']) {
                                        const g = GUILDS['traders'];
                                        g.ranks.forEach(r => { if(gameState.guilds['traders'].reputation >= r.reqRep) bonus = r.bonus });
                                    }
                                    
                                    const finalPrice = Math.floor((basePrice * trend) * (1 + bonus));
                                    
                                    return (
                                        <div key={itemId} className="flex justify-between items-center p-3 bg-gray-800/50 rounded-lg border border-gray-700 hover:bg-gray-800 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center text-lg">{item.type === 'Equipment' ? '⚔️' : '📦'}</div>
                                                <div>
                                                    <div className="font-bold text-sm text-gray-300">{item.name}</div>
                                                    <div className="text-xs text-gray-500">x{count} Owned</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                {trend !== 1 && (
                                                    <span className={`text-xs font-mono ${trend > 1 ? 'text-green-500' : 'text-red-500'}`}>
                                                        {trend > 1 ? '▲' : '▼'} {Math.round(trend * 100)}%
                                                    </span>
                                                )}
                                                <button 
                                                    onClick={() => sellItem(itemId)}
                                                    className="px-6 py-2 bg-yellow-900/20 text-yellow-400 border border-yellow-800/30 rounded text-sm font-bold hover:bg-yellow-800/40 transition-colors shadow-sm"
                                                >
                                                    Sell {finalPrice}g
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}

                        {/* TRENDS TAB */}
                        {marketTab === 'TRENDS' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {Object.entries(gameState.marketTrends).map(([itemId, mult]) => (
                                    <div key={itemId} className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                                        <span className="font-bold text-gray-300">{ITEMS[itemId]?.name || itemId}</span>
                                        <div className={`px-3 py-1 rounded text-sm font-bold flex items-center gap-2 ${
                                            mult > 1 ? 'bg-green-900/20 text-green-400 border border-green-800' : 'bg-red-900/20 text-red-400 border border-red-800'
                                        }`}>
                                            <span>{mult > 1 ? '📈 High Demand' : '📉 Surplus'}</span>
                                            <span>{Math.round(mult * 100)}%</span>
                                        </div>
                                    </div>
                                ))}
                                {Object.keys(gameState.marketTrends).length === 0 && (
                                    <div className="col-span-full text-center py-20 text-gray-500">Market is currently stable. Check back later for fluctuations.</div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
             </div>
        )}

        {activeBuilding === 'TAVERN' && (
            <div className="animate-in slide-in-from-bottom-4 duration-300">
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-16 h-16 bg-orange-900/30 rounded-2xl flex items-center justify-center text-4xl border border-orange-500/30 shadow-lg shadow-orange-900/20">🍺</div>
                    <div>
                        <h2 className="text-4xl font-black text-white tracking-tight">The Rusty Tankard</h2>
                        <p className="text-orange-400 font-bold uppercase tracking-wide text-xs mt-1">Inn & Tavern</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[500px]">
                     {/* NPC List */}
                     <div className="md:col-span-4 bg-gray-900/50 rounded-xl border border-gray-800 p-4 flex flex-col gap-3 overflow-y-auto">
                        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Patrons</h3>
                        {TAVERN_NPCS.map(npc => (
                            <button 
                                key={npc.id}
                                onClick={() => setNpcChat({ npcId: npc.id, message: npc.greeting })}
                                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                                    npcChat.npcId === npc.id 
                                    ? 'bg-orange-900/20 border-orange-500/50 shadow-inner' 
                                    : 'bg-gray-800 border-gray-700 hover:bg-gray-750'
                                }`}
                            >
                                <div className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-lg shadow-inner border border-gray-700">👤</div>
                                <div>
                                    <div className="font-bold text-gray-200 text-sm">{npc.name}</div>
                                    <div className="text-[10px] text-orange-400 uppercase font-bold tracking-wide">{npc.role}</div>
                                </div>
                            </button>
                        ))}
                     </div>

                     {/* Chat Area */}
                     <div className="md:col-span-8 bg-[#1a1512] rounded-xl border border-gray-800 p-6 flex flex-col relative shadow-inner">
                        {/* Wood pattern bg */}
                        <div className="absolute inset-0 opacity-5 bg-repeat" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")'}}></div>
                        
                        <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2 custom-scrollbar relative z-10">
                            {npcChat.npcId ? (
                                <div className="animate-fade-in">
                                     <div className="flex gap-4">
                                         <div className="w-12 h-12 rounded-full bg-orange-900/20 border border-orange-700/50 flex items-center justify-center shrink-0 text-2xl">👤</div>
                                         <div className="flex-1">
                                             <div className="text-sm font-bold text-orange-400 mb-2">{TAVERN_NPCS.find(n => n.id === npcChat.npcId)?.name}</div>
                                             <div className="bg-gray-800/90 p-5 rounded-r-xl rounded-bl-xl text-gray-100 leading-relaxed shadow-lg border border-gray-700 text-lg font-serif italic">
                                                 "{npcChat.message}"
                                             </div>
                                         </div>
                                     </div>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-gray-600 opacity-50">
                                    <div className="text-6xl mb-4 grayscale">🍻</div>
                                    <p>Pull up a chair and talk to someone.</p>
                                </div>
                            )}
                        </div>

                        <div className="relative z-10 flex gap-2 mt-auto pt-4 border-t border-gray-800">
                             <input 
                                type="text"
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleNpcChat(TAVERN_NPCS.find(n => n.id === npcChat.npcId))}
                                placeholder={npcChat.npcId ? "Type your response..." : "Select an NPC to chat"}
                                disabled={!npcChat.npcId || chatLoading}
                                className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-gray-600 shadow-inner"
                             />
                             <button 
                                onClick={() => handleNpcChat(TAVERN_NPCS.find(n => n.id === npcChat.npcId))}
                                disabled={!npcChat.npcId || chatLoading || !chatInput}
                                className="px-6 py-3 bg-orange-700 hover:bg-orange-600 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-wide text-xs"
                             >
                                 {chatLoading ? '...' : 'Say'}
                             </button>
                        </div>
                     </div>
                </div>
            </div>
        )}
    </div>
  );
};
