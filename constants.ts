
import { ITEMS } from './data/items';
import { RECIPES } from './data/recipes';
import { GATHERING_NODES } from './data/nodes';
import { MONSTERS } from './data/enemies';
import { SPELLS } from './data/spells';
import { GUILDS } from './data/guilds';
import { ENCHANTMENTS } from './data/enchantments';
import { THIEVING_NODES } from './data/skills/thieving';
import { BaseCampDef } from './types';

export { ITEMS, RECIPES, GATHERING_NODES, MONSTERS, SPELLS, GUILDS, ENCHANTMENTS, THIEVING_NODES };

export const XP_TABLE = (level: number) => Math.floor(100 * Math.pow(1.15, level - 1));

export const TAVERN_NPCS = [
    { id: 'npc_1', name: 'Old Man Jenkins', role: 'Gossip', greeting: "I've seen things in the dungeon no man should see..." },
    { id: 'npc_2', name: 'Captain Aeliana', role: 'News', greeting: "The roads are dangerous lately. Keep your blade sharp." },
    { id: 'npc_3', name: 'Mysterious Stranger', role: 'Secrets', greeting: "For the right price, I know where the treasures are buried." },
    { id: 'npc_4', name: 'Barkeep Thorne', role: 'Host', greeting: "Drink or get out. Actually, buy a drink, then get out." },
    { id: 'npc_5', name: 'Mistress Velvet', role: 'Socialite', greeting: "Care to share a bottle? I find adventurers so... fascinating." },
];

export const BASE_CAMP_UPGRADES: BaseCampDef[] = [
  {
    level: 0,
    name: "Campfire",
    description: "A simple fire to keep the wolves at bay. It's not much, but it's home.",
    reqTotalLevel: 0,
    cost: []
  },
  {
    level: 1,
    name: "Canvas Tent",
    description: "A basic shelter from the wind and rain. You can finally rest properly.",
    reqTotalLevel: 20,
    cost: [
      { itemId: 'wood_log', count: 20 },
      { itemId: 'cloth', count: 5 }
    ]
  },
  {
    level: 2,
    name: "Wooden Shack",
    description: "Sturdy wooden walls and a roof. A true permanent residence.",
    reqTotalLevel: 50,
    cost: [
      { itemId: 'plank', count: 50 },
      { itemId: 'stone', count: 30 },
      { itemId: 'iron_bar', count: 5 }
    ]
  },
  {
    level: 3,
    name: "Stone Cottage",
    description: "Built to last. Warm in the winter, cool in the summer.",
    reqTotalLevel: 100,
    cost: [
      { itemId: 'oak_plank', count: 100 },
      { itemId: 'stone', count: 200 },
      { itemId: 'steel_bar', count: 20 }
    ]
  },
  {
    level: 4,
    name: "Manor House",
    description: "A large home befitting a local hero. Needs servants to maintain.",
    reqTotalLevel: 200,
    cost: [
      { itemId: 'willow_plank', count: 200 },
      { itemId: 'gold_bar', count: 20 },
      { itemId: 'mithril_bar', count: 20 },
      { itemId: 'leather', count: 50 }
    ]
  },
  {
    level: 5,
    name: "Fortified Castle",
    description: "A fortress of solitude. You are the lord of this realm.",
    reqTotalLevel: 400,
    cost: [
      { itemId: 'magic_plank', count: 100 },
      { itemId: 'rune_bar', count: 50 },
      { itemId: 'dragon_scale', count: 10 }
    ]
  }
];
