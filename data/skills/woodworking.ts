
import { Item, ItemType, Recipe, SkillType, SlotType } from '../../types';

export const WOODWORKING_ITEMS: Record<string, Item> = {
  // Parts & Materials
  'wood_shavings': { id: 'wood_shavings', name: 'Wood Shavings', type: ItemType.RESOURCE, value: 0, description: 'Byproduct.' },
  'wooden_dowel': { id: 'wooden_dowel', name: 'Wooden Dowel', type: ItemType.RESOURCE, value: 1, description: 'Cylindrical stick.' },
  'plank': { id: 'plank', name: 'Pine Plank', type: ItemType.RESOURCE, value: 5, description: 'Processed wood.' },
  'beech_plank': { id: 'beech_plank', name: 'Beech Plank', type: ItemType.RESOURCE, value: 6, description: 'Pale plank.' },
  'birch_plank': { id: 'birch_plank', name: 'Birch Plank', type: ItemType.RESOURCE, value: 8, description: 'White plank.' },
  'ash_plank': { id: 'ash_plank', name: 'Ash Plank', type: ItemType.RESOURCE, value: 10, description: 'Sturdy plank.' },
  'oak_plank': { id: 'oak_plank', name: 'Oak Plank', type: ItemType.RESOURCE, value: 15, description: 'Strong plank.' },
  'willow_plank': { id: 'willow_plank', name: 'Willow Plank', type: ItemType.RESOURCE, value: 20, description: 'Flexible plank.' },
  'teak_plank': { id: 'teak_plank', name: 'Teak Plank', type: ItemType.RESOURCE, value: 30, description: 'Durable plank.' },
  'maple_plank': { id: 'maple_plank', name: 'Maple Plank', type: ItemType.RESOURCE, value: 45, description: 'Hardwood plank.' },
  'mahogany_plank': { id: 'mahogany_plank', name: 'Mahogany Plank', type: ItemType.RESOURCE, value: 65, description: 'Premium plank.' },
  'yew_plank': { id: 'yew_plank', name: 'Yew Plank', type: ItemType.RESOURCE, value: 90, description: 'Masterwork plank.' },
  'magic_plank': { id: 'magic_plank', name: 'Magic Plank', type: ItemType.RESOURCE, value: 200, description: 'Glowing plank.' },
  
  'arrow_shaft': { id: 'arrow_shaft', name: 'Arrow Shaft', type: ItemType.RESOURCE, value: 1, description: 'Prepared stick.' },
  'bowstring': { id: 'bowstring', name: 'Bowstring', type: ItemType.RESOURCE, value: 10, description: 'Spun flax.' },

  // Weapons & Items
  'carved_totem': { id: 'carved_totem', name: 'Small Totem', type: ItemType.EQUIPMENT, slot: SlotType.OFF_HAND, value: 8, stats: { manaRestore: 1 }, description: 'Crude carving.' },
  'wooden_club': { id: 'wooden_club', name: 'Wooden Club', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 10, stats: { power: 2 }, description: 'A heavy branch.' },
  'wooden_shield': { id: 'wooden_shield', name: 'Wooden Shield', type: ItemType.EQUIPMENT, slot: SlotType.OFF_HAND, value: 15, stats: { defense: 2 }, description: 'Basic protection.' },
  'training_sword': { id: 'training_sword', name: 'Training Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 25, stats: { power: 3 }, description: 'For beginners.' },
  'torch': { id: 'torch', name: 'Torch', type: ItemType.EQUIPMENT, slot: SlotType.OFF_HAND, value: 20, stats: { power: 1 }, description: 'Light the way.' },

  'shortbow': { id: 'shortbow', name: 'Shortbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 50, stats: { power: 5 }, description: 'Basic ranged weapon.' },
  'beech_bow': { id: 'beech_bow', name: 'Beech Bow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 80, stats: { power: 8 }, description: 'Decent starter bow.' },
  'birch_bow': { id: 'birch_bow', name: 'Birch Bow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 120, stats: { power: 12 }, description: 'Lightweight bow.' },
  'ash_bow': { id: 'ash_bow', name: 'Ash Bow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 200, stats: { power: 16 }, description: 'Hard hitting bow.' },
  'oak_bow': { id: 'oak_bow', name: 'Oak Longbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 350, stats: { power: 22 }, description: 'Strong draw weight.' },
  'willow_bow': { id: 'willow_bow', name: 'Willow Comp. Bow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 600, stats: { power: 30 }, description: 'Flexible and fast.' },
  'teak_bow': { id: 'teak_bow', name: 'Teak Shortbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 1000, stats: { power: 42 }, description: 'Exotic wood bow.' },
  'maple_bow': { id: 'maple_bow', name: 'Maple Longbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 1800, stats: { power: 55 }, description: 'Precision engineering.' },
  'mahogany_bow': { id: 'mahogany_bow', name: 'Mahogany Bow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 3000, stats: { power: 70 }, description: 'Rich wood, powerful shot.' },
  'yew_bow': { id: 'yew_bow', name: 'Yew Longbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 5000, stats: { power: 90 }, description: 'Master archer\'s choice.' },
  'magic_bow': { id: 'magic_bow', name: 'Magic Shortbow', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 12000, stats: { power: 120 }, description: 'Arrows fly true.' },

  // Staves
  'novice_staff': { id: 'novice_staff', name: 'Novice Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 200, stats: { power: 5, manaRestore: 1 }, description: 'Helps focus arcane energy.' },
  'apprentice_staff': { id: 'apprentice_staff', name: 'Apprentice Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 800, stats: { power: 15, manaRestore: 2 }, description: 'Standard issue for mages.' },
  'adept_staff': { id: 'adept_staff', name: 'Adept Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 1800, stats: { power: 25, manaRestore: 3 }, description: 'Better focusing crystal.' },
  'mystic_staff': { id: 'mystic_staff', name: 'Mystic Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 4000, stats: { power: 40, manaRestore: 5 }, description: 'Crackles with power.' },
  'ancient_staff': { id: 'ancient_staff', name: 'Ancient Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 10000, stats: { power: 70, manaRestore: 8 }, description: 'Old magic lives within.' },
};

export const WOODWORKING_RECIPES: Recipe[] = [
  // Planks & Materials
  { id: 'make_arrow_shaft', skill: SkillType.WOODWORKING, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'branch', count: 1 }], output: { itemId: 'arrow_shaft', count: 3 }, duration: 2 },
  { id: 'make_dowel', skill: SkillType.WOODWORKING, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'branch', count: 2 }], output: { itemId: 'wooden_dowel', count: 1 }, duration: 2 },
  { id: 'make_plank', skill: SkillType.WOODWORKING, levelReq: 2, xpReward: 10, inputs: [{ itemId: 'wood_log', count: 1 }], output: { itemId: 'plank', count: 1 }, duration: 2 },
  { id: 'make_bowstring', skill: SkillType.WOODWORKING, levelReq: 3, xpReward: 15, inputs: [{ itemId: 'flax', count: 2 }], output: { itemId: 'bowstring', count: 1 }, duration: 3 },
  { id: 'make_beech_plank', skill: SkillType.WOODWORKING, levelReq: 5, xpReward: 12, inputs: [{ itemId: 'beech_log', count: 1 }], output: { itemId: 'beech_plank', count: 1 }, duration: 2 },
  { id: 'make_birch_plank', skill: SkillType.WOODWORKING, levelReq: 10, xpReward: 15, inputs: [{ itemId: 'birch_log', count: 1 }], output: { itemId: 'birch_plank', count: 1 }, duration: 3 },
  { id: 'make_ash_plank', skill: SkillType.WOODWORKING, levelReq: 15, xpReward: 18, inputs: [{ itemId: 'ash_log', count: 1 }], output: { itemId: 'ash_plank', count: 1 }, duration: 3 },
  { id: 'make_oak_plank', skill: SkillType.WOODWORKING, levelReq: 20, xpReward: 22, inputs: [{ itemId: 'oak_log', count: 1 }], output: { itemId: 'oak_plank', count: 1 }, duration: 4 },
  { id: 'make_willow_plank', skill: SkillType.WOODWORKING, levelReq: 25, xpReward: 30, inputs: [{ itemId: 'willow_log', count: 1 }], output: { itemId: 'willow_plank', count: 1 }, duration: 4 },
  { id: 'make_teak_plank', skill: SkillType.WOODWORKING, levelReq: 35, xpReward: 40, inputs: [{ itemId: 'teak_log', count: 1 }], output: { itemId: 'teak_plank', count: 1 }, duration: 5 },
  { id: 'make_maple_plank', skill: SkillType.WOODWORKING, levelReq: 45, xpReward: 50, inputs: [{ itemId: 'maple_log', count: 1 }], output: { itemId: 'maple_plank', count: 1 }, duration: 5 },
  { id: 'make_mahogany_plank', skill: SkillType.WOODWORKING, levelReq: 55, xpReward: 65, inputs: [{ itemId: 'mahogany_log', count: 1 }], output: { itemId: 'mahogany_plank', count: 1 }, duration: 6 },
  { id: 'make_yew_plank', skill: SkillType.WOODWORKING, levelReq: 65, xpReward: 80, inputs: [{ itemId: 'yew_log', count: 1 }], output: { itemId: 'yew_plank', count: 1 }, duration: 7 },
  { id: 'make_magic_plank', skill: SkillType.WOODWORKING, levelReq: 80, xpReward: 120, inputs: [{ itemId: 'magic_log', count: 1 }], output: { itemId: 'magic_plank', count: 1 }, duration: 10 },

  // Weapons
  { id: 'carve_totem', skill: SkillType.WOODWORKING, levelReq: 1, xpReward: 10, inputs: [{ itemId: 'driftwood', count: 2 }], output: { itemId: 'carved_totem', count: 1 }, duration: 5 },
  { id: 'make_club', skill: SkillType.WOODWORKING, levelReq: 2, xpReward: 15, inputs: [{ itemId: 'wood_log', count: 1 }], output: { itemId: 'wooden_club', count: 1 }, duration: 3 },
  { id: 'make_wood_shield', skill: SkillType.WOODWORKING, levelReq: 3, xpReward: 20, inputs: [{ itemId: 'plank', count: 2 }], output: { itemId: 'wooden_shield', count: 1 }, duration: 5 },
  { id: 'make_train_sword', skill: SkillType.WOODWORKING, levelReq: 4, xpReward: 20, inputs: [{ itemId: 'plank', count: 1 }, { itemId: 'wooden_dowel', count: 1 }], output: { itemId: 'training_sword', count: 1 }, duration: 4 },
  { id: 'make_shortbow', skill: SkillType.WOODWORKING, levelReq: 5, xpReward: 25, inputs: [{ itemId: 'plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'shortbow', count: 1 }, duration: 5 },
  { id: 'make_torch', skill: SkillType.WOODWORKING, levelReq: 6, xpReward: 15, inputs: [{ itemId: 'branch', count: 2 }, { itemId: 'cloth', count: 1 }], output: { itemId: 'torch', count: 1 }, duration: 3 },
  
  { id: 'make_beech_bow', skill: SkillType.WOODWORKING, levelReq: 10, xpReward: 40, inputs: [{ itemId: 'beech_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'beech_bow', count: 1 }, duration: 8 },
  { id: 'make_birch_bow', skill: SkillType.WOODWORKING, levelReq: 15, xpReward: 60, inputs: [{ itemId: 'birch_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'birch_bow', count: 1 }, duration: 10 },
  { id: 'make_ash_bow', skill: SkillType.WOODWORKING, levelReq: 20, xpReward: 80, inputs: [{ itemId: 'ash_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'ash_bow', count: 1 }, duration: 12 },
  { id: 'make_oak_bow', skill: SkillType.WOODWORKING, levelReq: 25, xpReward: 110, inputs: [{ itemId: 'oak_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'oak_bow', count: 1 }, duration: 15 },
  { id: 'make_willow_bow', skill: SkillType.WOODWORKING, levelReq: 32, xpReward: 150, inputs: [{ itemId: 'willow_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'willow_bow', count: 1 }, duration: 18 },
  { id: 'make_teak_bow', skill: SkillType.WOODWORKING, levelReq: 42, xpReward: 200, inputs: [{ itemId: 'teak_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'teak_bow', count: 1 }, duration: 20 },
  { id: 'make_maple_bow', skill: SkillType.WOODWORKING, levelReq: 52, xpReward: 300, inputs: [{ itemId: 'maple_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'maple_bow', count: 1 }, duration: 25 },
  { id: 'make_mahogany_bow', skill: SkillType.WOODWORKING, levelReq: 62, xpReward: 400, inputs: [{ itemId: 'mahogany_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'mahogany_bow', count: 1 }, duration: 30 },
  { id: 'make_yew_bow', skill: SkillType.WOODWORKING, levelReq: 75, xpReward: 600, inputs: [{ itemId: 'yew_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'yew_bow', count: 1 }, duration: 40 },
  { id: 'make_magic_bow', skill: SkillType.WOODWORKING, levelReq: 90, xpReward: 1000, inputs: [{ itemId: 'magic_plank', count: 3 }, { itemId: 'bowstring', count: 1 }], output: { itemId: 'magic_bow', count: 1 }, duration: 60 },
  
  // Staves
  { id: 'make_staff', skill: SkillType.WOODWORKING, levelReq: 10, xpReward: 100, inputs: [{ itemId: 'plank', count: 5 }, { itemId: 'magic_dust', count: 5 }], output: { itemId: 'novice_staff', count: 1 }, duration: 15 },
  { id: 'make_staff_app', skill: SkillType.WOODWORKING, levelReq: 30, xpReward: 250, inputs: [{ itemId: 'willow_plank', count: 5 }, { itemId: 'magic_dust', count: 15 }], output: { itemId: 'apprentice_staff', count: 1 }, duration: 30 },
  { id: 'make_staff_adept', skill: SkillType.WOODWORKING, levelReq: 50, xpReward: 500, inputs: [{ itemId: 'maple_plank', count: 5 }, { itemId: 'magic_dust', count: 30 }], output: { itemId: 'adept_staff', count: 1 }, duration: 45 },
  { id: 'make_staff_myst', skill: SkillType.WOODWORKING, levelReq: 70, xpReward: 1000, inputs: [{ itemId: 'yew_plank', count: 5 }, { itemId: 'gold_bar', count: 2 }, { itemId: 'magic_dust', count: 50 }], output: { itemId: 'mystic_staff', count: 1 }, duration: 60 },
];
