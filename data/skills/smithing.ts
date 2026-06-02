
import { Item, ItemType, Recipe, SkillType, SlotType } from '../../types';

export const SMITHING_ITEMS: Record<string, Item> = {
  // Bars & Parts
  'metal_scraps': { id: 'metal_scraps', name: 'Metal Scraps', type: ItemType.RESOURCE, value: 1, description: 'Junk metal.' },
  'bronze_bar': { id: 'bronze_bar', name: 'Bronze Bar', type: ItemType.RESOURCE, value: 5, description: 'Alloy of copper and tin.' },
  'bronze_nails': { id: 'bronze_nails', name: 'Bronze Nails', type: ItemType.RESOURCE, value: 1, description: 'Basic fasteners.' },
  'bronze_wire': { id: 'bronze_wire', name: 'Bronze Wire', type: ItemType.RESOURCE, value: 2, description: 'Thin metal string.' },
  'iron_bar': { id: 'iron_bar', name: 'Iron Bar', type: ItemType.RESOURCE, value: 15, description: 'Standard iron.' },
  'iron_studs': { id: 'iron_studs', name: 'Iron Studs', type: ItemType.RESOURCE, value: 5, description: 'For reinforcing leather.' },
  'silver_bar': { id: 'silver_bar', name: 'Silver Bar', type: ItemType.RESOURCE, value: 40, description: 'Used for jewelry.' },
  'steel_bar': { id: 'steel_bar', name: 'Steel Bar', type: ItemType.RESOURCE, value: 30, description: 'Refined iron with coal.' },
  'arrowtips': { id: 'arrowtips', name: 'Steel Arrowtips', type: ItemType.RESOURCE, value: 5, description: 'Pointy.' },
  'gold_bar': { id: 'gold_bar', name: 'Gold Bar', type: ItemType.RESOURCE, value: 100, description: 'Pure wealth.' },
  'mithril_bar': { id: 'mithril_bar', name: 'Mithril Bar', type: ItemType.RESOURCE, value: 150, description: 'Light blue metal bar.' },
  'adamant_bar': { id: 'adamant_bar', name: 'Adamant Bar', type: ItemType.RESOURCE, value: 300, description: 'Dark green metal bar.' },
  'rune_bar': { id: 'rune_bar', name: 'Rune Bar', type: ItemType.RESOURCE, value: 800, description: 'Glowing cyan metal bar.' },
  'titanium_bar': { id: 'titanium_bar', name: 'Titanium Bar', type: ItemType.RESOURCE, value: 1500, description: 'Space age metal.' },

  // Bronze
  'bronze_dagger': { id: 'bronze_dagger', name: 'Bronze Dagger', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 20, stats: { power: 4, speed: 1.1 }, description: 'Simple blade.' },
  'bronze_mace': { id: 'bronze_mace', name: 'Bronze Mace', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 30, stats: { power: 5 }, description: 'Crushing weapon.' },
  'bronze_sword': { id: 'bronze_sword', name: 'Bronze Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 40, stats: { power: 6 }, description: 'Standard issue.' },
  'bronze_helm': { id: 'bronze_helm', name: 'Bronze Helm', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 50, stats: { defense: 2 }, description: 'Protects the head.' },
  'bronze_plate': { id: 'bronze_plate', name: 'Bronze Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 100, stats: { defense: 5 }, description: 'Chest protection.' },
  'bronze_legs': { id: 'bronze_legs', name: 'Bronze Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 80, stats: { defense: 4 }, description: 'Leg protection.' },

  // Iron
  'iron_dagger': { id: 'iron_dagger', name: 'Iron Dagger', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 50, stats: { power: 8, speed: 1.1 }, description: 'Sturdy sidearm.' },
  'iron_sword': { id: 'iron_sword', name: 'Iron Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 100, stats: { power: 12 }, description: 'A soldier\'s trusty weapon.' },
  'iron_helmet': { id: 'iron_helmet', name: 'Iron Helmet', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 150, stats: { defense: 5 }, description: 'Soldier\'s helm.' },
  'iron_plate': { id: 'iron_plate', name: 'Iron Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 300, stats: { defense: 12 }, description: 'Standard knight issue.' },
  'iron_legs': { id: 'iron_legs', name: 'Iron Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 250, stats: { defense: 10 }, description: 'Standard greaves.' },
  'iron_boots': { id: 'iron_boots', name: 'Iron Boots', type: ItemType.EQUIPMENT, slot: SlotType.FEET, value: 200, stats: { defense: 4 }, description: 'Heavy boots.' },
  'iron_gauntlets': { id: 'iron_gauntlets', name: 'Iron Gauntlets', type: ItemType.EQUIPMENT, slot: SlotType.HANDS, value: 200, stats: { defense: 3 }, description: 'Armored hands.' },
  'iron_pauldrons': { id: 'iron_pauldrons', name: 'Iron Pauldrons', type: ItemType.EQUIPMENT, slot: SlotType.SHOULDERS, value: 250, stats: { defense: 5 }, description: 'Shoulder protection.' },

  // Steel
  'steel_dagger': { id: 'steel_dagger', name: 'Steel Dagger', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 200, stats: { power: 15, speed: 1.1 }, description: 'Sharp and quick.' },
  'steel_sword': { id: 'steel_sword', name: 'Steel Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 400, stats: { power: 22 }, description: 'Sharp, durable, deadly.' },
  'steel_helm': { id: 'steel_helm', name: 'Steel Helmet', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 500, stats: { defense: 10 }, description: 'Heavy duty helm.' },
  'steel_plate': { id: 'steel_plate', name: 'Steel Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 1000, stats: { defense: 25 }, description: 'Excellent protection.' },
  'steel_legs': { id: 'steel_legs', name: 'Steel Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 800, stats: { defense: 20 }, description: 'Steel greaves.' },

  // Mithril
  'mithril_sword': { id: 'mithril_sword', name: 'Mithril Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 2000, stats: { power: 35 }, description: 'Lightweight and deadly.' },
  'mithril_plate': { id: 'mithril_plate', name: 'Mithril Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 3000, stats: { defense: 40 }, description: 'Lightweight grandeur.' },
  'mithril_legs': { id: 'mithril_legs', name: 'Mithril Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 2500, stats: { defense: 35 }, description: 'Light legs.' },

  // Adamant
  'adamant_sword': { id: 'adamant_sword', name: 'Adamant Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 5000, stats: { power: 55 }, description: 'Green legendary blade.' },
  'adamant_plate': { id: 'adamant_plate', name: 'Adamant Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 8000, stats: { defense: 60 }, description: 'Imposing green armor.' },
  'adamant_legs': { id: 'adamant_legs', name: 'Adamant Legs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 6000, stats: { defense: 50 }, description: 'Imposing green legs.' },

  // Rune
  'rune_sword': { id: 'rune_sword', name: 'Rune Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 12000, stats: { power: 80 }, description: 'Forged from runite.' },
  'rune_plate': { id: 'rune_plate', name: 'Rune Platebody', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 20000, stats: { defense: 90 }, description: 'Legendary protection.' },
  'rune_legs': { id: 'rune_legs', name: 'Rune Platelegs', type: ItemType.EQUIPMENT, slot: SlotType.LEGS, value: 15000, stats: { defense: 80 }, description: 'Legendary legs.' },
  
  // Jewelry
  'copper_ring': { id: 'copper_ring', name: 'Copper Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 20, description: 'A cheap ring.' },
  'silver_ring': { id: 'silver_ring', name: 'Silver Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 100, stats: { power: 1 }, description: 'A simple band.' },
  'gold_ring': { id: 'gold_ring', name: 'Gold Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 300, stats: { power: 3 }, description: 'Shiny and valuable.' },
  'sapphire_ring': { id: 'sapphire_ring', name: 'Sapphire Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 600, stats: { power: 2, manaRestore: 2 }, description: 'Imbued with magic.' },
  'emerald_ring': { id: 'emerald_ring', name: 'Emerald Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 1200, stats: { power: 4, speed: 1.05 }, description: 'Wind energy.' },
  'ruby_ring': { id: 'ruby_ring', name: 'Ruby Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 2500, stats: { power: 8 }, description: 'Fire energy.' },
  'diamond_ring': { id: 'diamond_ring', name: 'Diamond Ring', type: ItemType.EQUIPMENT, slot: SlotType.RING_1, value: 5000, stats: { defense: 10 }, description: 'Unbreakable.' },
  
  'amulet_accuracy': { id: 'amulet_accuracy', name: 'Amulet of Accuracy', type: ItemType.EQUIPMENT, slot: SlotType.NECK, value: 250, stats: { power: 4 }, description: 'Helps you hit true.' },
  'amulet_defense': { id: 'amulet_defense', name: 'Amulet of Defense', type: ItemType.EQUIPMENT, slot: SlotType.NECK, value: 250, stats: { defense: 4 }, description: 'Magical protection.' },
  'amulet_power': { id: 'amulet_power', name: 'Amulet of Power', type: ItemType.EQUIPMENT, slot: SlotType.NECK, value: 1500, stats: { power: 10, defense: 10 }, description: 'Great power.' },
};

export const SMITHING_RECIPES: Recipe[] = [
  // Smelting
  { id: 'smelt_bronze', skill: SkillType.SMITHING, levelReq: 1, xpReward: 10, inputs: [{ itemId: 'copper_ore', count: 1 }, { itemId: 'tin_ore', count: 1 }], output: { itemId: 'bronze_bar', count: 1 }, duration: 3 },
  { id: 'smelt_iron', skill: SkillType.SMITHING, levelReq: 15, xpReward: 25, inputs: [{ itemId: 'iron_ore', count: 1 }], output: { itemId: 'iron_bar', count: 1 }, duration: 5 },
  { id: 'smelt_silver', skill: SkillType.SMITHING, levelReq: 20, xpReward: 30, inputs: [{ itemId: 'silver_ore', count: 1 }], output: { itemId: 'silver_bar', count: 1 }, duration: 6 },
  { id: 'smelt_steel', skill: SkillType.SMITHING, levelReq: 30, xpReward: 40, inputs: [{ itemId: 'iron_ore', count: 1 }, { itemId: 'coal', count: 2 }], output: { itemId: 'steel_bar', count: 1 }, duration: 8 },
  { id: 'smelt_gold', skill: SkillType.SMITHING, levelReq: 40, xpReward: 50, inputs: [{ itemId: 'gold_ore', count: 1 }], output: { itemId: 'gold_bar', count: 1 }, duration: 10 },
  { id: 'smelt_mithril', skill: SkillType.SMITHING, levelReq: 50, xpReward: 70, inputs: [{ itemId: 'mithril_ore', count: 1 }, { itemId: 'coal', count: 4 }], output: { itemId: 'mithril_bar', count: 1 }, duration: 12 },
  { id: 'smelt_adamant', skill: SkillType.SMITHING, levelReq: 70, xpReward: 100, inputs: [{ itemId: 'adamant_ore', count: 1 }, { itemId: 'coal', count: 6 }], output: { itemId: 'adamant_bar', count: 1 }, duration: 15 },
  { id: 'smelt_rune', skill: SkillType.SMITHING, levelReq: 85, xpReward: 150, inputs: [{ itemId: 'rune_ore', count: 1 }, { itemId: 'coal', count: 8 }], output: { itemId: 'rune_bar', count: 1 }, duration: 20 },

  // Misc
  { id: 'recycle_metal', skill: SkillType.SMITHING, levelReq: 1, xpReward: 5, inputs: [{ itemId: 'gravel', count: 2 }], output: { itemId: 'metal_scraps', count: 1 }, duration: 3 },
  { id: 'forge_nails_bronze', skill: SkillType.SMITHING, levelReq: 1, xpReward: 10, inputs: [{ itemId: 'bronze_bar', count: 1 }], output: { itemId: 'bronze_nails', count: 5 }, duration: 3 },
  { id: 'forge_wire_bronze', skill: SkillType.SMITHING, levelReq: 2, xpReward: 12, inputs: [{ itemId: 'bronze_bar', count: 1 }], output: { itemId: 'bronze_wire', count: 2 }, duration: 3 },
  
  // Bronze
  { id: 'forge_dagger_bronze', skill: SkillType.SMITHING, levelReq: 1, xpReward: 20, inputs: [{ itemId: 'bronze_bar', count: 1 }], output: { itemId: 'bronze_dagger', count: 1 }, duration: 5 },
  { id: 'forge_mace_bronze', skill: SkillType.SMITHING, levelReq: 3, xpReward: 30, inputs: [{ itemId: 'bronze_bar', count: 2 }], output: { itemId: 'bronze_mace', count: 1 }, duration: 6 },
  { id: 'forge_sword_bronze', skill: SkillType.SMITHING, levelReq: 5, xpReward: 40, inputs: [{ itemId: 'bronze_bar', count: 2 }], output: { itemId: 'bronze_sword', count: 1 }, duration: 8 },
  { id: 'forge_helm_bronze', skill: SkillType.SMITHING, levelReq: 7, xpReward: 50, inputs: [{ itemId: 'bronze_bar', count: 3 }], output: { itemId: 'bronze_helm', count: 1 }, duration: 10 },
  { id: 'forge_legs_bronze', skill: SkillType.SMITHING, levelReq: 9, xpReward: 60, inputs: [{ itemId: 'bronze_bar', count: 4 }], output: { itemId: 'bronze_legs', count: 1 }, duration: 12 },
  { id: 'forge_plate_bronze', skill: SkillType.SMITHING, levelReq: 11, xpReward: 80, inputs: [{ itemId: 'bronze_bar', count: 5 }], output: { itemId: 'bronze_plate', count: 1 }, duration: 15 },

  // Iron
  { id: 'forge_iron_studs', skill: SkillType.SMITHING, levelReq: 14, xpReward: 40, inputs: [{ itemId: 'iron_bar', count: 1 }], output: { itemId: 'iron_studs', count: 4 }, duration: 8 },
  { id: 'forge_dagger_iron', skill: SkillType.SMITHING, levelReq: 15, xpReward: 50, inputs: [{ itemId: 'iron_bar', count: 1 }], output: { itemId: 'iron_dagger', count: 1 }, duration: 10 },
  { id: 'forge_sword_iron', skill: SkillType.SMITHING, levelReq: 18, xpReward: 80, inputs: [{ itemId: 'iron_bar', count: 2 }], output: { itemId: 'iron_sword', count: 1 }, duration: 15 },
  { id: 'forge_helm_iron', skill: SkillType.SMITHING, levelReq: 20, xpReward: 100, inputs: [{ itemId: 'iron_bar', count: 3 }], output: { itemId: 'iron_helmet', count: 1 }, duration: 18 },
  { id: 'forge_legs_iron', skill: SkillType.SMITHING, levelReq: 22, xpReward: 120, inputs: [{ itemId: 'iron_bar', count: 4 }], output: { itemId: 'iron_legs', count: 1 }, duration: 20 },
  { id: 'forge_plate_iron', skill: SkillType.SMITHING, levelReq: 25, xpReward: 150, inputs: [{ itemId: 'iron_bar', count: 5 }], output: { itemId: 'iron_plate', count: 1 }, duration: 25 },
  
  // Steel
  { id: 'forge_arrowtips', skill: SkillType.SMITHING, levelReq: 28, xpReward: 80, inputs: [{ itemId: 'steel_bar', count: 1 }], output: { itemId: 'arrowtips', count: 10 }, duration: 10 },
  { id: 'forge_dagger_steel', skill: SkillType.SMITHING, levelReq: 30, xpReward: 100, inputs: [{ itemId: 'steel_bar', count: 1 }], output: { itemId: 'steel_dagger', count: 1 }, duration: 20 },
  { id: 'forge_sword_steel', skill: SkillType.SMITHING, levelReq: 33, xpReward: 150, inputs: [{ itemId: 'steel_bar', count: 2 }], output: { itemId: 'steel_sword', count: 1 }, duration: 25 },
  { id: 'forge_helm_steel', skill: SkillType.SMITHING, levelReq: 35, xpReward: 200, inputs: [{ itemId: 'steel_bar', count: 3 }], output: { itemId: 'steel_helm', count: 1 }, duration: 30 },
  { id: 'forge_legs_steel', skill: SkillType.SMITHING, levelReq: 37, xpReward: 250, inputs: [{ itemId: 'steel_bar', count: 4 }], output: { itemId: 'steel_legs', count: 1 }, duration: 35 },
  { id: 'forge_plate_steel', skill: SkillType.SMITHING, levelReq: 40, xpReward: 300, inputs: [{ itemId: 'steel_bar', count: 5 }], output: { itemId: 'steel_plate', count: 1 }, duration: 40 },

  // Jewelry
  { id: 'forge_ring_copper', skill: SkillType.SMITHING, levelReq: 5, xpReward: 30, inputs: [{ itemId: 'copper_ore', count: 2 }], output: { itemId: 'copper_ring', count: 1 }, duration: 8 },
  { id: 'forge_ring_silver', skill: SkillType.SMITHING, levelReq: 22, xpReward: 80, inputs: [{ itemId: 'silver_bar', count: 1 }], output: { itemId: 'silver_ring', count: 1 }, duration: 10 },
  { id: 'forge_ring_gold', skill: SkillType.SMITHING, levelReq: 42, xpReward: 120, inputs: [{ itemId: 'gold_bar', count: 1 }], output: { itemId: 'gold_ring', count: 1 }, duration: 15 },
  { id: 'forge_ring_sapphire', skill: SkillType.SMITHING, levelReq: 45, xpReward: 150, inputs: [{ itemId: 'gold_bar', count: 1 }, { itemId: 'uncut_sapphire', count: 1 }], output: { itemId: 'sapphire_ring', count: 1 }, duration: 20 },
  { id: 'forge_ring_emerald', skill: SkillType.SMITHING, levelReq: 50, xpReward: 200, inputs: [{ itemId: 'gold_bar', count: 1 }, { itemId: 'uncut_emerald', count: 1 }], output: { itemId: 'emerald_ring', count: 1 }, duration: 25 },

  // Mithril
  { id: 'forge_sword_mithril', skill: SkillType.SMITHING, levelReq: 53, xpReward: 300, inputs: [{ itemId: 'mithril_bar', count: 2 }], output: { itemId: 'mithril_sword', count: 1 }, duration: 50 },
  { id: 'forge_plate_mithril', skill: SkillType.SMITHING, levelReq: 58, xpReward: 500, inputs: [{ itemId: 'mithril_bar', count: 5 }], output: { itemId: 'mithril_plate', count: 1 }, duration: 60 },

  // Adamant
  { id: 'forge_sword_adamant', skill: SkillType.SMITHING, levelReq: 73, xpReward: 600, inputs: [{ itemId: 'adamant_bar', count: 2 }], output: { itemId: 'adamant_sword', count: 1 }, duration: 80 },
  { id: 'forge_plate_adamant', skill: SkillType.SMITHING, levelReq: 78, xpReward: 1000, inputs: [{ itemId: 'adamant_bar', count: 5 }], output: { itemId: 'adamant_plate', count: 1 }, duration: 100 },

  // Rune
  { id: 'forge_sword_rune', skill: SkillType.SMITHING, levelReq: 88, xpReward: 1500, inputs: [{ itemId: 'rune_bar', count: 2 }], output: { itemId: 'rune_sword', count: 1 }, duration: 150 },
  { id: 'forge_plate_rune', skill: SkillType.SMITHING, levelReq: 95, xpReward: 3000, inputs: [{ itemId: 'rune_bar', count: 5 }], output: { itemId: 'rune_plate', count: 1 }, duration: 200 },
];
