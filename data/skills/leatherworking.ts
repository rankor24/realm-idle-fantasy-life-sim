
import { Item, ItemType, Recipe, SkillType, SlotType } from '../../types';

export const LEATHERWORKING_ITEMS: Record<string, Item> = {
  'hide_scraps': { id: 'hide_scraps', name: 'Hide Scraps', type: ItemType.RESOURCE, value: 1, description: 'Leftovers.' },
  'leather_scraps': { id: 'leather_scraps', name: 'Leather Scraps', type: ItemType.RESOURCE, value: 1, description: 'Bits and pieces.' },
  'cured_hide': { id: 'cured_hide', name: 'Cured Hide', type: ItemType.RESOURCE, value: 3, description: 'Rough leather.' },
  'leather': { id: 'leather', name: 'Leather', type: ItemType.RESOURCE, value: 5, description: 'Tanned hide.' },
  'leather_strips': { id: 'leather_strips', name: 'Leather Strips', type: ItemType.RESOURCE, value: 5, description: 'Cut for binding.' },
  'leather_padding': { id: 'leather_padding', name: 'Leather Padding', type: ItemType.RESOURCE, value: 6, description: 'Softens blows.' },
  'frog_leather': { id: 'frog_leather', name: 'Frog Leather', type: ItemType.RESOURCE, value: 8, description: 'Waterproof skin.' },
  'hard_leather': { id: 'hard_leather', name: 'Hard Leather', type: ItemType.RESOURCE, value: 15, description: 'Cured for armor.' },
  'wolf_leather': { id: 'wolf_leather', name: 'Wolf Leather', type: ItemType.RESOURCE, value: 30, description: 'Grey tough leather.' },
  'bear_leather': { id: 'bear_leather', name: 'Bear Leather', type: ItemType.RESOURCE, value: 60, description: 'Thick heavy leather.' },
  'dragon_leather': { id: 'dragon_leather', name: 'Dragon Leather', type: ItemType.RESOURCE, value: 300, description: 'Tough as scales.' },
  
  'cloth': { id: 'cloth', name: 'Cotton Cloth', type: ItemType.RESOURCE, value: 5, description: 'Woven cotton.' },
  'canvas': { id: 'canvas', name: 'Canvas', type: ItemType.RESOURCE, value: 10, description: 'Heavy duty fabric.' },
  'silk': { id: 'silk', name: 'Silk', type: ItemType.RESOURCE, value: 40, description: 'Luxury fabric.' },

  // Leather Gear
  'leather_belt': { id: 'leather_belt', name: 'Leather Belt', type: ItemType.EQUIPMENT, slot: SlotType.RING_2, value: 15, stats: { defense: 1 }, description: 'Holds pants up.' },
  'leather_cowl': { id: 'leather_cowl', name: 'Leather Cowl', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 10, stats: { defense: 1 }, description: 'Simple hood.' },
  'leather_boots': { id: 'leather_boots', name: 'Leather Boots', type: ItemType.EQUIPMENT, slot: SlotType.FEET, value: 20, stats: { defense: 1, speed: 1.02 }, description: 'Basic footwear.' },
  'leather_gloves': { id: 'leather_gloves', name: 'Leather Gloves', type: ItemType.EQUIPMENT, slot: SlotType.HANDS, value: 20, stats: { defense: 1 }, description: 'Basic hand protection.' },
  'leather_coif': { id: 'leather_coif', name: 'Leather Coif', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 30, stats: { defense: 2 }, description: 'Head protection.' },
  'leather_tunic': { id: 'leather_tunic', name: 'Leather Tunic', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 50, stats: { defense: 3 }, description: 'Basic body armor.' },
  'leather_chaps': { id: 'leather_chaps', name: 'Leather Chaps', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 40, stats: { defense: 2 }, description: 'Leg protection.' },
  'leather_vambraces': { id: 'leather_vambraces', name: 'Leather Vambraces', type: ItemType.EQUIPMENT, slot: SlotType.HANDS, value: 60, stats: { defense: 2, power: 1 }, description: 'Archer gloves.' },
  
  // Frog Leather
  'frog_boots': { id: 'frog_boots', name: 'Frog Boots', type: ItemType.EQUIPMENT, slot: SlotType.FEET, value: 80, stats: { defense: 3, speed: 1.05 }, description: 'Slimy but fast.' },
  'frog_tunic': { id: 'frog_tunic', name: 'Frog Tunic', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 120, stats: { defense: 6 }, description: 'Resistant to water.' },

  // Hard Leather
  'hard_leather_body': { id: 'hard_leather_body', name: 'Hard Leather Body', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 150, stats: { defense: 8 }, description: 'Boiled leather.' },
  'hard_leather_legs': { id: 'hard_leather_legs', name: 'Hard Leather Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 120, stats: { defense: 6 }, description: 'Stiff leggings.' },
  
  // Wolf
  'wolf_body': { id: 'wolf_body', name: 'Wolfskin Tunic', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 400, stats: { defense: 15 }, description: 'Warm and tough.' },
  'wolf_legs': { id: 'wolf_legs', name: 'Wolfskin Chaps', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 300, stats: { defense: 12 }, description: 'Fur lined.' },
  
  // Bear
  'bear_body': { id: 'bear_body', name: 'Bearskin Body', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 1000, stats: { defense: 25 }, description: 'Very heavy leather.' },
  
  // Dragon
  'dragon_hide_body': { id: 'dragon_hide_body', name: 'Dragonhide Body', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 5000, stats: { defense: 45 }, description: 'Light and impenetrable.' },

  // Bags
  'small_pouch': { id: 'small_pouch', name: 'Small Pouch', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 50, stats: { inventorySlots: 2 }, description: 'Tiny storage.' },
  'leather_sack': { id: 'leather_sack', name: 'Leather Sack', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 100, stats: { inventorySlots: 5 }, description: 'Adds 5 inventory slots.' },
  'canvas_backpack': { id: 'canvas_backpack', name: 'Canvas Backpack', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 300, stats: { inventorySlots: 10 }, description: 'Adds 10 inventory slots.' },
  'adventurers_pack': { id: 'adventurers_pack', name: 'Adventurer Pack', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 1000, stats: { inventorySlots: 20, defense: 2 }, description: 'Adds 20 slots.' },
  
  // Capes
  'linen_cape': { id: 'linen_cape', name: 'Linen Cape', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 50, stats: { defense: 1 }, description: 'Basic cape.' },
  'silk_cape': { id: 'silk_cape', name: 'Silk Cloak', type: ItemType.EQUIPMENT, slot: SlotType.BACK, value: 500, stats: { defense: 3, manaRestore: 2 }, description: 'Magical weave.' },
};

export const LEATHERWORKING_RECIPES: Recipe[] = [
  // Processing
  { id: 'make_scraps', skill: SkillType.LEATHERWORKING, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'rat_tail', count: 1 }], output: { itemId: 'leather_scraps', count: 2 }, duration: 2 },
  { id: 'weave_cotton', skill: SkillType.LEATHERWORKING, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'cotton_boll', count: 2 }], output: { itemId: 'cloth', count: 1 }, duration: 2 },
  { id: 'cure_hide', skill: SkillType.LEATHERWORKING, levelReq: 2, xpReward: 6, inputs: [{ itemId: 'animal_hide', count: 1 }], output: { itemId: 'cured_hide', count: 1 }, duration: 3 },
  { id: 'tan_leather', skill: SkillType.LEATHERWORKING, levelReq: 3, xpReward: 8, inputs: [{ itemId: 'cured_hide', count: 1 }], output: { itemId: 'leather', count: 1 }, duration: 3 },
  { id: 'cut_strips', skill: SkillType.LEATHERWORKING, levelReq: 4, xpReward: 5, inputs: [{ itemId: 'leather', count: 1 }], output: { itemId: 'leather_strips', count: 2 }, duration: 2 },
  { id: 'make_padding', skill: SkillType.LEATHERWORKING, levelReq: 6, xpReward: 10, inputs: [{ itemId: 'leather_scraps', count: 4 }], output: { itemId: 'leather_padding', count: 1 }, duration: 4 },
  
  { id: 'weave_canvas', skill: SkillType.LEATHERWORKING, levelReq: 10, xpReward: 15, inputs: [{ itemId: 'hemp_fiber', count: 3 }], output: { itemId: 'canvas', count: 1 }, duration: 4 },
  { id: 'craft_hard_leather', skill: SkillType.LEATHERWORKING, levelReq: 15, xpReward: 20, inputs: [{ itemId: 'leather', count: 2 }], output: { itemId: 'hard_leather', count: 1 }, duration: 5 },
  { id: 'tan_wolf', skill: SkillType.LEATHERWORKING, levelReq: 25, xpReward: 30, inputs: [{ itemId: 'wolf_pelt', count: 1 }], output: { itemId: 'wolf_leather', count: 1 }, duration: 6 },
  { id: 'weave_silk', skill: SkillType.LEATHERWORKING, levelReq: 35, xpReward: 50, inputs: [{ itemId: 'silk_cocoons', count: 2 }], output: { itemId: 'silk', count: 1 }, duration: 8 },
  { id: 'tan_bear', skill: SkillType.LEATHERWORKING, levelReq: 45, xpReward: 60, inputs: [{ itemId: 'bear_fur', count: 1 }], output: { itemId: 'bear_leather', count: 1 }, duration: 10 },
  { id: 'tan_dragon', skill: SkillType.LEATHERWORKING, levelReq: 80, xpReward: 150, inputs: [{ itemId: 'dragon_scale', count: 2 }], output: { itemId: 'dragon_leather', count: 1 }, duration: 20 },

  // Crafting
  { id: 'craft_cowl', skill: SkillType.LEATHERWORKING, levelReq: 1, xpReward: 10, inputs: [{ itemId: 'leather_scraps', count: 3 }], output: { itemId: 'leather_cowl', count: 1 }, duration: 3 },
  { id: 'craft_belt', skill: SkillType.LEATHERWORKING, levelReq: 2, xpReward: 12, inputs: [{ itemId: 'leather_strips', count: 2 }], output: { itemId: 'leather_belt', count: 1 }, duration: 3 },
  { id: 'craft_pouch', skill: SkillType.LEATHERWORKING, levelReq: 3, xpReward: 15, inputs: [{ itemId: 'leather_scraps', count: 5 }, { itemId: 'cloth', count: 1 }], output: { itemId: 'small_pouch', count: 1 }, duration: 5 },
  { id: 'craft_gloves', skill: SkillType.LEATHERWORKING, levelReq: 4, xpReward: 15, inputs: [{ itemId: 'leather', count: 1 }], output: { itemId: 'leather_gloves', count: 1 }, duration: 5 },
  { id: 'craft_boots', skill: SkillType.LEATHERWORKING, levelReq: 5, xpReward: 18, inputs: [{ itemId: 'leather', count: 1 }], output: { itemId: 'leather_boots', count: 1 }, duration: 5 },
  { id: 'craft_coif', skill: SkillType.LEATHERWORKING, levelReq: 6, xpReward: 20, inputs: [{ itemId: 'leather', count: 2 }], output: { itemId: 'leather_coif', count: 1 }, duration: 8 },
  { id: 'craft_tunic', skill: SkillType.LEATHERWORKING, levelReq: 8, xpReward: 30, inputs: [{ itemId: 'leather', count: 4 }], output: { itemId: 'leather_tunic', count: 1 }, duration: 12 },
  { id: 'craft_chaps', skill: SkillType.LEATHERWORKING, levelReq: 10, xpReward: 25, inputs: [{ itemId: 'leather', count: 3 }], output: { itemId: 'leather_chaps', count: 1 }, duration: 10 },
  
  { id: 'craft_sack', skill: SkillType.LEATHERWORKING, levelReq: 12, xpReward: 50, inputs: [{ itemId: 'leather', count: 5 }, { itemId: 'cloth', count: 2 }], output: { itemId: 'leather_sack', count: 1 }, duration: 15 },
  
  // Frog Gear
  { id: 'craft_frog_boots', skill: SkillType.LEATHERWORKING, levelReq: 14, xpReward: 55, inputs: [{ itemId: 'frog_leather', count: 2 }], output: { itemId: 'frog_boots', count: 1 }, duration: 12 },
  { id: 'craft_frog_tunic', skill: SkillType.LEATHERWORKING, levelReq: 16, xpReward: 70, inputs: [{ itemId: 'frog_leather', count: 4 }], output: { itemId: 'frog_tunic', count: 1 }, duration: 18 },

  { id: 'craft_hard_legs', skill: SkillType.LEATHERWORKING, levelReq: 18, xpReward: 60, inputs: [{ itemId: 'hard_leather', count: 3 }], output: { itemId: 'hard_leather_legs', count: 1 }, duration: 15 },
  { id: 'craft_hard_body', skill: SkillType.LEATHERWORKING, levelReq: 22, xpReward: 80, inputs: [{ itemId: 'hard_leather', count: 5 }], output: { itemId: 'hard_leather_body', count: 1 }, duration: 20 },
  
  { id: 'craft_backpack', skill: SkillType.LEATHERWORKING, levelReq: 25, xpReward: 150, inputs: [{ itemId: 'canvas', count: 8 }, { itemId: 'hard_leather', count: 2 }], output: { itemId: 'canvas_backpack', count: 1 }, duration: 30 },
  
  { id: 'craft_wolf_legs', skill: SkillType.LEATHERWORKING, levelReq: 30, xpReward: 120, inputs: [{ itemId: 'wolf_leather', count: 3 }], output: { itemId: 'wolf_legs', count: 1 }, duration: 25 },
  { id: 'craft_wolf_body', skill: SkillType.LEATHERWORKING, levelReq: 35, xpReward: 180, inputs: [{ itemId: 'wolf_leather', count: 5 }], output: { itemId: 'wolf_body', count: 1 }, duration: 35 },
  
  { id: 'craft_silk_cape', skill: SkillType.LEATHERWORKING, levelReq: 40, xpReward: 200, inputs: [{ itemId: 'silk', count: 5 }], output: { itemId: 'silk_cape', count: 1 }, duration: 40 },
  
  { id: 'craft_bear_body', skill: SkillType.LEATHERWORKING, levelReq: 50, xpReward: 300, inputs: [{ itemId: 'bear_leather', count: 5 }], output: { itemId: 'bear_body', count: 1 }, duration: 50 },
  
  { id: 'craft_adv_pack', skill: SkillType.LEATHERWORKING, levelReq: 60, xpReward: 500, inputs: [{ itemId: 'bear_leather', count: 5 }, { itemId: 'canvas', count: 10 }], output: { itemId: 'adventurers_pack', count: 1 }, duration: 60 },
  
  { id: 'craft_dragon_body', skill: SkillType.LEATHERWORKING, levelReq: 90, xpReward: 2000, inputs: [{ itemId: 'dragon_leather', count: 5 }], output: { itemId: 'dragon_hide_body', count: 1 }, duration: 120 },
];
