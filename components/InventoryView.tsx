
import React from 'react';
import { GameState, ItemType, SlotType } from '../types';
import { ITEMS, ENCHANTMENTS } from '../constants';
import { getPlayerStats } from '../utils/mechanics';

interface Props {
  gameState: GameState;
  equipItem: (itemId: string) => void;
  consumeItem: (itemId: string) => void;
}

// Map slots to Icons and Labels
const SLOT_CONFIG: Record<SlotType, { label: string; icon: string; gridArea: string }> = {
  [SlotType.HEAD]: { label: 'Head', icon: '🪖', gridArea: 'head' },
  [SlotType.NECK]: { label: 'Neck', icon: '📿', gridArea: 'neck' },
  [SlotType.SHOULDERS]: { label: 'Shoulders', icon: '🦾', gridArea: 'shld' },
  [SlotType.BACK]: { label: 'Back', icon: '🎒', gridArea: 'back' },
  [SlotType.BODY]: { label: 'Chest', icon: '🥋', gridArea: 'body' },
  [SlotType.MAIN_HAND]: { label: 'Main Hand', icon: '⚔️', gridArea: 'main' },
  [SlotType.OFF_HAND]: { label: 'Off Hand', icon: '🛡️', gridArea: 'offh' },
  [SlotType.HANDS]: { label: 'Hands', icon: '🧤', gridArea: 'hand' },
  [SlotType.LEGS]: { label: 'Legs', icon: '👖', gridArea: 'legs' },
  [SlotType.FEET]: { label: 'Feet', icon: '🥾', gridArea: 'feet' },
  [SlotType.RING_1]: { label: 'Ring 1', icon: '💍', gridArea: 'rng1' },
  [SlotType.RING_2]: { label: 'Ring 2', icon: '💍', gridArea: 'rng2' },
  [SlotType.NONE]: { label: 'None', icon: '❌', gridArea: 'none' } // Should not occur in grid
};

export const InventoryView: React.FC<Props> = ({ gameState, equipItem, consumeItem }) => {
  const stats = getPlayerStats(gameState);
  const usedSlots = Object.keys(gameState.inventory).length;

  const EquipmentSlot = ({ slot }: { slot: SlotType }) => {
    const config = SLOT_CONFIG[slot];
    const itemId = gameState.equipment[slot];
    const item = itemId ? ITEMS[itemId] : null;
    const enchantId = gameState.enchantments[slot];
    const enchantment = enchantId ? ENCHANTMENTS.find(e => e.id === enchantId) : null;

    return (
      <div 
        className={`relative group bg-gray-900 rounded-lg flex items-center justify-center transition-all aspect-square border-2 ${item ? 'border-gray-600 bg-gray-800' : 'border-gray-800 border-dashed hover:border-gray-600'}`}
        style={{ gridArea: config.gridArea }}
      >
        {/* Placeholder Icon */}
        <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity ${item ? 'opacity-5' : 'opacity-20 grayscale'}`}>
           <div className="text-4xl select-none">
             {config.icon}
           </div>
        </div>

        {/* Item Render */}
        {item ? (
          <div className="relative z-10 flex flex-col items-center p-1 w-full h-full justify-center">
            <div className="text-3xl filter drop-shadow-md hover:scale-110 transition-transform cursor-help select-none">
               {config.icon}
            </div>
            {/* Enchantment Glow Indicator */}
            {enchantment && (
                <div className="absolute bottom-1 right-1 w-2 h-2 bg-pink-500 rounded-full shadow-[0_0_8px_#ec4899] animate-pulse"></div>
            )}
          </div>
        ) : null}

        {/* Tooltip */}
        <div className="absolute z-50 bottom-full mb-2 hidden group-hover:block w-56 bg-gray-950 border border-gray-600 rounded shadow-xl p-3 pointer-events-none left-1/2 -translate-x-1/2 z-[100]">
           {item ? (
             <>
                <div className="font-bold text-white text-sm border-b border-gray-700 pb-1 mb-1">{item.name}</div>
                <div className="text-xs text-gray-400 italic mb-2">{item.description}</div>
                
                {item.stats && (
                  <div className="grid grid-cols-2 gap-1 text-[10px] text-gray-300 mb-2">
                     {item.stats.power && <span>ATK: <span className="text-red-400">+{item.stats.power}</span></span>}
                     {item.stats.defense && <span>DEF: <span className="text-blue-400">+{item.stats.defense}</span></span>}
                     {item.stats.speed && <span>SPD: <span className="text-yellow-400">x{item.stats.speed}</span></span>}
                     {item.stats.inventorySlots && <span>SLOTS: <span className="text-amber-400">+{item.stats.inventorySlots}</span></span>}
                  </div>
                )}

                {enchantment && (
                    <div className="bg-pink-900/20 border border-pink-500/30 rounded p-1.5 mt-1">
                        <div className="text-[10px] font-bold text-pink-400 uppercase tracking-wider flex items-center gap-1">
                            <span>✨</span> {enchantment.name}
                        </div>
                        <div className="text-[9px] text-pink-200 mt-0.5">{enchantment.description}</div>
                    </div>
                )}
             </>
           ) : (
             <div className="text-center text-xs text-gray-500 font-bold uppercase tracking-wider">Empty {config.label}</div>
           )}
           <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-950"></div>
        </div>
      </div>
    );
  };

  return (
      <div className="p-4 pb-24 animate-fade-in max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
               
               {/* Equipment View - Left Column */}
               <div className="lg:col-span-1 bg-gray-900 p-6 rounded-xl border border-gray-700 shadow-2xl relative flex flex-col">
                   <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
                       <h3 className="font-bold text-gray-200 flex items-center gap-2 text-lg uppercase tracking-wider">⚔️ Equipment</h3>
                   </div>

                   {/* Stats Summary */}
                   <div className="flex justify-between gap-2 mb-8 px-2">
                        <div className="text-center">
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Attack</div>
                            <div className="text-2xl font-black text-red-500">{stats.power}</div>
                        </div>
                        <div className="w-px bg-gray-800"></div>
                        <div className="text-center">
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Defense</div>
                            <div className="text-2xl font-black text-blue-500">{stats.defense}</div>
                        </div>
                        <div className="w-px bg-gray-800"></div>
                        <div className="text-center">
                            <div className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Slots</div>
                            <div className="text-2xl font-black text-amber-500">{stats.inventorySlots}</div>
                        </div>
                   </div>
                   
                   {/* Visual Grid Layout */}
                   <div className="flex-1 flex items-center justify-center w-full">
                       <div className="grid gap-3 w-full max-w-[300px]" style={{
                           gridTemplateAreas: `
                               ".    head ."
                               "shld neck back"
                               "main body offh"
                               "hand legs feet"
                               "rng1 .    rng2"
                           `,
                           gridTemplateColumns: '1fr 1fr 1fr',
                           gridTemplateRows: 'repeat(5, 1fr)'
                       }}>
                           <EquipmentSlot slot={SlotType.HEAD} />
                           
                           <EquipmentSlot slot={SlotType.SHOULDERS} />
                           <EquipmentSlot slot={SlotType.NECK} />
                           <EquipmentSlot slot={SlotType.BACK} />
                           
                           <EquipmentSlot slot={SlotType.MAIN_HAND} />
                           <EquipmentSlot slot={SlotType.BODY} />
                           <EquipmentSlot slot={SlotType.OFF_HAND} />
                           
                           <EquipmentSlot slot={SlotType.HANDS} />
                           <EquipmentSlot slot={SlotType.LEGS} />
                           <EquipmentSlot slot={SlotType.FEET} />
                           
                           <EquipmentSlot slot={SlotType.RING_1} />
                           <EquipmentSlot slot={SlotType.RING_2} />
                       </div>
                   </div>
               </div>

               {/* Bag View - Right Column (Expanded) */}
               <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl border border-gray-600 shadow-lg flex flex-col min-h-[500px]">
                   <div className="flex justify-between items-center mb-4 border-b border-gray-700 pb-4">
                       <h3 className="font-bold text-gray-300 flex items-center gap-2 text-lg">🎒 Backpack</h3>
                       <span className={`text-xs px-3 py-1 rounded font-mono font-bold ${usedSlots >= stats.inventorySlots ? 'bg-red-900 text-red-300' : 'bg-gray-900 text-gray-400 border border-gray-700'}`}>
                           {usedSlots} / {stats.inventorySlots} Slots
                       </span>
                   </div>
                   
                   <div className="flex-1 grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-3 content-start overflow-y-auto pr-2 custom-scrollbar">
                       {Object.entries(gameState.inventory).map(([id, count]) => {
                           const item = ITEMS[id];
                           return (
                               <div key={id} className="relative group bg-gray-900 aspect-square rounded-lg border border-gray-700 flex flex-col items-center justify-center cursor-pointer hover:border-gray-500 hover:bg-gray-800 transition-all shadow-sm">
                                   <span className="text-3xl mb-1 filter drop-shadow-sm select-none">
                                       {item.type === ItemType.RESOURCE ? '🪵' : 
                                        item.type === ItemType.CONSUMABLE ? '🧪' : '📦'}
                                   </span>
                                   <span className="absolute top-1 right-1 text-[10px] font-bold bg-gray-950/80 px-1.5 rounded text-white min-w-[18px] text-center border border-gray-700 shadow">{count}</span>
                                   
                                   {/* Context Menu / Tooltip Overlay */}
                                   <div className="absolute inset-0 bg-gray-950/95 hidden group-hover:flex flex-col items-center justify-center p-1 rounded-lg z-20 border border-gray-500 animate-in fade-in duration-100">
                                       <div className="text-[9px] text-gray-300 text-center font-bold leading-tight mb-1 line-clamp-2">{item.name}</div>
                                       
                                       <div className="flex gap-1 w-full px-1">
                                          {item.type === ItemType.EQUIPMENT && (
                                            <button onClick={() => equipItem(id)} className="flex-1 text-[9px] bg-blue-600 hover:bg-blue-500 text-white py-1 rounded font-bold shadow-sm">Equip</button>
                                          )}
                                          {item.type === ItemType.CONSUMABLE && (
                                            <button onClick={() => consumeItem(id)} className="flex-1 text-[9px] bg-emerald-600 hover:bg-emerald-500 text-white py-1 rounded font-bold shadow-sm">Use</button>
                                          )}
                                       </div>
                                   </div>
                               </div>
                           );
                       })}
                       
                       {/* Empty Slots Filler */}
                       {Array.from({ length: Math.max(0, stats.inventorySlots - usedSlots) }).map((_, i) => (
                           <div key={`empty-${i}`} className="bg-gray-900/30 rounded-lg border border-dashed border-gray-800 aspect-square flex items-center justify-center opacity-50">
                              <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
                           </div>
                       ))}
                   </div>
               </div>
          </div>
      </div>
  );
};
