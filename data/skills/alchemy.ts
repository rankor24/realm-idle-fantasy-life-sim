
import { Item, ItemType, Recipe, SkillType } from '../../types';

export const ALCHEMY_ITEMS: Record<string, Item> = {
  // Base Reagents
  'glass_vial': { id: 'glass_vial', name: 'Glass Vial', type: ItemType.RESOURCE, value: 1, description: 'Empty container for potions.' },
  'water_flask': { id: 'water_flask', name: 'Flask of Water', type: ItemType.RESOURCE, value: 1, description: 'Fresh spring water.' },
  'crushed_root': { id: 'crushed_root', name: 'Crushed Root', type: ItemType.RESOURCE, value: 2, description: 'Base for healing mixtures.' },
  'herb_paste': { id: 'herb_paste', name: 'Herbal Paste', type: ItemType.RESOURCE, value: 3, description: 'Thick medicinal goo.' },
  'charcoal': { id: 'charcoal', name: 'Charcoal', type: ItemType.RESOURCE, value: 2, description: 'Burnt wood, filters toxins.' },
  'ash': { id: 'ash', name: 'Ash', type: ItemType.RESOURCE, value: 1, description: 'Residue from fire.' },
  'salt': { id: 'salt', name: 'Salt', type: ItemType.RESOURCE, value: 2, description: 'Preservative and reactant.' },
  'sulfur': { id: 'sulfur', name: 'Sulfur', type: ItemType.RESOURCE, value: 5, description: 'Volatile yellow powder.' },
  
  // Potions
  'minor_rejuv': { id: 'minor_rejuv', name: 'Minor Rejuvenation', type: ItemType.CONSUMABLE, value: 15, stats: { heal: 10, manaRestore: 5 }, description: 'A weak restorative.' },
  'antidote': { id: 'antidote', name: 'Antidote', type: ItemType.CONSUMABLE, value: 25, description: 'Cures poisons.' },
  'health_potion': { id: 'health_potion', name: 'Health Potion', type: ItemType.CONSUMABLE, value: 50, stats: { heal: 50 }, description: 'Restores 50 HP.' },
  'mana_potion': { id: 'mana_potion', name: 'Mana Potion', type: ItemType.CONSUMABLE, value: 40, stats: { manaRestore: 30 }, description: 'Restores 30 Mana.' },
  'stamina_potion': { id: 'stamina_potion', name: 'Stamina Potion', type: ItemType.CONSUMABLE, value: 60, description: 'Restores energy.' },
  'swiftness_potion': { id: 'swiftness_potion', name: 'Swiftness Potion', type: ItemType.CONSUMABLE, value: 100, stats: { speed: 1.5 }, description: 'Action speed +50% (2 min).' },
  'wisdom_potion': { id: 'wisdom_potion', name: 'Wisdom Potion', type: ItemType.CONSUMABLE, value: 150, description: 'XP Gain +50% (2 min).' },
  'strength_potion': { id: 'strength_potion', name: 'Strength Potion', type: ItemType.CONSUMABLE, value: 200, stats: { power: 5 }, description: 'Damage +5 (2 min).' },
  'defense_potion': { id: 'defense_potion', name: 'Ironskin Potion', type: ItemType.CONSUMABLE, value: 200, stats: { defense: 10 }, description: 'Defense +10 (2 min).' },
  'magic_potion': { id: 'magic_potion', name: 'Magic Potion', type: ItemType.CONSUMABLE, value: 300, stats: { manaRestore: 100 }, description: 'Restores 100 Mana.' },
  'greater_health': { id: 'greater_health', name: 'Greater Health', type: ItemType.CONSUMABLE, value: 500, stats: { heal: 150 }, description: 'Restores 150 HP.' },
  'elixir_of_life': { id: 'elixir_of_life', name: 'Elixir of Life', type: ItemType.CONSUMABLE, value: 2000, stats: { heal: 500, manaRestore: 200 }, description: 'A legendary brew.' },
  'explosive_vial': { id: 'explosive_vial', name: 'Explosive Vial', type: ItemType.CONSUMABLE, value: 150, description: 'Volatile concoction.' },
};

export const ALCHEMY_RECIPES: Recipe[] = [
  // Basics & Components
  { id: 'make_charcoal', skill: SkillType.ALCHEMY, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'wood_log', count: 1 }], output: { itemId: 'charcoal', count: 2 }, duration: 2 },
  { id: 'make_vial', skill: SkillType.ALCHEMY, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'sand', count: 2 }], output: { itemId: 'glass_vial', count: 1 }, duration: 3 },
  { id: 'crush_roots', skill: SkillType.ALCHEMY, levelReq: 2, xpReward: 6, inputs: [{ itemId: 'ginger', count: 1 }], output: { itemId: 'crushed_root', count: 2 }, duration: 2 },
  { id: 'mix_paste', skill: SkillType.ALCHEMY, levelReq: 3, xpReward: 8, inputs: [{ itemId: 'herb_green', count: 1 }, { itemId: 'water_flask', count: 1 }], output: { itemId: 'herb_paste', count: 1 }, duration: 3 },
  
  // Early Potions
  { id: 'brew_minor', skill: SkillType.ALCHEMY, levelReq: 1, xpReward: 10, inputs: [{ itemId: 'wild_flower', count: 1 }, { itemId: 'water_flask', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'minor_rejuv', count: 1 }, duration: 3 },
  { id: 'brew_antidote', skill: SkillType.ALCHEMY, levelReq: 5, xpReward: 18, inputs: [{ itemId: 'herb_green', count: 1 }, { itemId: 'charcoal', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'antidote', count: 1 }, duration: 5 },
  { id: 'brew_health', skill: SkillType.ALCHEMY, levelReq: 8, xpReward: 25, inputs: [{ itemId: 'herb_paste', count: 1 }, { itemId: 'wheat', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'health_potion', count: 1 }, duration: 6 },
  
  // Utility
  { id: 'brew_stamina', skill: SkillType.ALCHEMY, levelReq: 12, xpReward: 30, inputs: [{ itemId: 'honey_comb', count: 1 }, { itemId: 'water_flask', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'stamina_potion', count: 1 }, duration: 6 },
  { id: 'brew_mana', skill: SkillType.ALCHEMY, levelReq: 15, xpReward: 35, inputs: [{ itemId: 'herb_blue', count: 1 }, { itemId: 'cotton_boll', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'mana_potion', count: 1 }, duration: 8 },
  
  // Buffs
  { id: 'brew_swiftness', skill: SkillType.ALCHEMY, levelReq: 20, xpReward: 50, inputs: [{ itemId: 'herb_yellow', count: 1 }, { itemId: 'redberries', count: 3 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'swiftness_potion', count: 1 }, duration: 10 },
  { id: 'brew_defense', skill: SkillType.ALCHEMY, levelReq: 25, xpReward: 60, inputs: [{ itemId: 'herb_red', count: 1 }, { itemId: 'clay', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'defense_potion', count: 1 }, duration: 15 },
  { id: 'brew_explosive', skill: SkillType.ALCHEMY, levelReq: 30, xpReward: 70, inputs: [{ itemId: 'sulfur', count: 1 }, { itemId: 'charcoal', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'explosive_vial', count: 1 }, duration: 15 },
  { id: 'brew_strength', skill: SkillType.ALCHEMY, levelReq: 35, xpReward: 80, inputs: [{ itemId: 'herb_red', count: 2 }, { itemId: 'rat_tail', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'strength_potion', count: 1 }, duration: 20 },
  
  // High Level
  { id: 'brew_wisdom', skill: SkillType.ALCHEMY, levelReq: 50, xpReward: 150, inputs: [{ itemId: 'herb_purple', count: 1 }, { itemId: 'magic_dust', count: 1 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'wisdom_potion', count: 1 }, duration: 25 },
  { id: 'brew_magic', skill: SkillType.ALCHEMY, levelReq: 60, xpReward: 200, inputs: [{ itemId: 'herb_black', count: 1 }, { itemId: 'magic_dust', count: 3 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'magic_potion', count: 1 }, duration: 30 },
  { id: 'brew_great_hp', skill: SkillType.ALCHEMY, levelReq: 75, xpReward: 300, inputs: [{ itemId: 'herb_black', count: 2 }, { itemId: 'snape_grass', count: 2 }, { itemId: 'glass_vial', count: 1 }], output: { itemId: 'greater_health', count: 1 }, duration: 35 },
  { id: 'brew_elixir', skill: SkillType.ALCHEMY, levelReq: 90, xpReward: 1000, inputs: [{ itemId: 'herb_black', count: 5 }, { itemId: 'gold_ore', count: 1 }, { itemId: 'dragon_scale', count: 1 }], output: { itemId: 'elixir_of_life', count: 1 }, duration: 60 },
];
