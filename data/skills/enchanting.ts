
import { Item, ItemType, GatheringNodeDef } from '../../types';

export const ENCHANTING_ITEMS: Record<string, Item> = {
  'essence_weak': { id: 'essence_weak', name: 'Weak Essence', type: ItemType.RESOURCE, value: 5, description: 'Faintly magical dust.' },
  'essence_faint': { id: 'essence_faint', name: 'Faint Essence', type: ItemType.RESOURCE, value: 10, description: 'Small spark of magic.' },
  'essence_glowing': { id: 'essence_glowing', name: 'Glowing Essence', type: ItemType.RESOURCE, value: 25, description: 'Emits a soft light.' },
  'essence_radiant': { id: 'essence_radiant', name: 'Radiant Essence', type: ItemType.RESOURCE, value: 50, description: 'Brightly shining magic.' },
  'essence_void': { id: 'essence_void', name: 'Void Essence', type: ItemType.RESOURCE, value: 100, description: 'Absorbs light.' },
  'essence_cosmic': { id: 'essence_cosmic', name: 'Cosmic Essence', type: ItemType.RESOURCE, value: 250, description: 'The stuff of stars.' },
};

export const ENCHANTING_NODES: GatheringNodeDef[] = [
  { id: 'siphon_1', name: 'Mana Wisp', levelReq: 1, reqMagicLevel: 1, item: 'essence_weak', xp: 5, interval: 2000 },
  { id: 'siphon_2', name: 'Arcane Dust', levelReq: 5, reqMagicLevel: 3, item: 'essence_weak', xp: 8, interval: 2200 },
  { id: 'siphon_3', name: 'Faint Rune', levelReq: 10, reqMagicLevel: 5, item: 'essence_weak', xp: 12, interval: 2400 },
  
  { id: 'siphon_4', name: 'Leyline Leak', levelReq: 15, reqMagicLevel: 10, item: 'essence_faint', xp: 20, interval: 3000 },
  { id: 'siphon_5', name: 'Magic Residue', levelReq: 20, reqMagicLevel: 12, item: 'essence_faint', xp: 25, interval: 3200 },
  { id: 'siphon_6', name: 'Glowing Orb', levelReq: 25, reqMagicLevel: 15, item: 'essence_faint', xp: 30, interval: 3500 },

  { id: 'siphon_7', name: 'Spirit Wisp', levelReq: 30, reqMagicLevel: 20, item: 'essence_glowing', xp: 45, interval: 4000 },
  { id: 'siphon_8', name: 'Arcane Rift', levelReq: 35, reqMagicLevel: 25, item: 'essence_glowing', xp: 55, interval: 4200 },
  { id: 'siphon_9', name: 'Radiant Pool', levelReq: 40, reqMagicLevel: 30, item: 'essence_glowing', xp: 65, interval: 4500 },

  { id: 'siphon_10', name: 'Star Shard', levelReq: 45, reqMagicLevel: 35, item: 'essence_radiant', xp: 85, interval: 5500 },
  { id: 'siphon_11', name: 'Solar Flare', levelReq: 50, reqMagicLevel: 40, item: 'essence_radiant', xp: 100, interval: 6000 },
  { id: 'siphon_12', name: 'Pure Energy', levelReq: 55, reqMagicLevel: 45, item: 'essence_radiant', xp: 120, interval: 6500 },

  { id: 'siphon_13', name: 'Void Trace', levelReq: 60, reqMagicLevel: 50, item: 'essence_void', xp: 150, interval: 8000 },
  { id: 'siphon_14', name: 'Dark Fissure', levelReq: 65, reqMagicLevel: 55, item: 'essence_void', xp: 180, interval: 8500 },
  { id: 'siphon_15', name: 'Eldritch Whisper', levelReq: 70, reqMagicLevel: 60, item: 'essence_void', xp: 220, interval: 9000 },

  { id: 'siphon_16', name: 'Cosmic Tear', levelReq: 75, reqMagicLevel: 70, item: 'essence_cosmic', xp: 300, interval: 12000 },
  { id: 'siphon_17', name: 'Reality Glitch', levelReq: 80, reqMagicLevel: 80, item: 'essence_cosmic', xp: 400, interval: 14000 },
  { id: 'siphon_18', name: 'Source Tap', levelReq: 90, reqMagicLevel: 90, item: 'essence_cosmic', xp: 600, interval: 18000 },
];
