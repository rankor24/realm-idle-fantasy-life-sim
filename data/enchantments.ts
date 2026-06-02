
import { Enchantment, SlotType } from '../types';

export const ENCHANTMENTS: Enchantment[] = [
  // ==========================================
  // WEAPON ENCHANTMENTS (Main Hand)
  // ==========================================
  {
    id: 'ench_wep_weak', name: 'Weak Striking', description: '+2 Power', levelReq: 1,
    cost: [{ itemId: 'essence_weak', count: 5 }],
    stats: { power: 2 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_lesser', name: 'Lesser Striking', description: '+5 Power', levelReq: 15,
    cost: [{ itemId: 'essence_faint', count: 5 }],
    stats: { power: 5 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_std', name: 'Striking', description: '+12 Power', levelReq: 30,
    cost: [{ itemId: 'essence_glowing', count: 5 }],
    stats: { power: 12 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_greater', name: 'Greater Striking', description: '+25 Power', levelReq: 50,
    cost: [{ itemId: 'essence_radiant', count: 5 }],
    stats: { power: 25 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_master', name: 'Master Striking', description: '+45 Power', levelReq: 70,
    cost: [{ itemId: 'essence_void', count: 5 }],
    stats: { power: 45 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_cosmic', name: 'Cosmic Power', description: '+100 Power', levelReq: 90,
    cost: [{ itemId: 'essence_cosmic', count: 5 }],
    stats: { power: 100 },
    validSlots: [SlotType.MAIN_HAND]
  },
  
  // Speed Variants (Weapon)
  {
    id: 'ench_wep_haste_1', name: 'Minor Haste', description: '+5% Atk Speed', levelReq: 25,
    cost: [{ itemId: 'essence_glowing', count: 5 }],
    stats: { speed: 1.05 },
    validSlots: [SlotType.MAIN_HAND]
  },
  {
    id: 'ench_wep_haste_2', name: 'Major Haste', description: '+15% Atk Speed', levelReq: 60,
    cost: [{ itemId: 'essence_radiant', count: 8 }],
    stats: { speed: 1.15 },
    validSlots: [SlotType.MAIN_HAND]
  },

  // ==========================================
  // ARMOR ENCHANTMENTS (Body, Legs, Head, Shield)
  // ==========================================
  {
    id: 'ench_def_1', name: 'Minor Warding', description: '+3 Defense', levelReq: 1,
    cost: [{ itemId: 'essence_weak', count: 5 }],
    stats: { defense: 3 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },
  {
    id: 'ench_def_2', name: 'Lesser Warding', description: '+8 Defense', levelReq: 15,
    cost: [{ itemId: 'essence_faint', count: 5 }],
    stats: { defense: 8 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },
  {
    id: 'ench_def_3', name: 'Warding', description: '+18 Defense', levelReq: 35,
    cost: [{ itemId: 'essence_glowing', count: 8 }],
    stats: { defense: 18 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },
  {
    id: 'ench_def_4', name: 'Greater Warding', description: '+35 Defense', levelReq: 55,
    cost: [{ itemId: 'essence_radiant', count: 10 }],
    stats: { defense: 35 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },
  {
    id: 'ench_def_5', name: 'Master Warding', description: '+60 Defense', levelReq: 75,
    cost: [{ itemId: 'essence_void', count: 10 }],
    stats: { defense: 60 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },
  {
    id: 'ench_def_6', name: 'Titan Warding', description: '+150 Defense', levelReq: 95,
    cost: [{ itemId: 'essence_cosmic', count: 10 }],
    stats: { defense: 150 },
    validSlots: [SlotType.BODY, SlotType.LEGS, SlotType.HEAD, SlotType.OFF_HAND]
  },

  // ==========================================
  // UTILITY ENCHANTMENTS
  // ==========================================
  // Boots - Speed
  {
    id: 'ench_boot_1', name: 'Runner\'s Grace', description: '+5% Move Speed', levelReq: 20,
    cost: [{ itemId: 'essence_faint', count: 10 }],
    stats: { speed: 1.05 },
    validSlots: [SlotType.FEET]
  },
  {
    id: 'ench_boot_2', name: 'Windstep', description: '+15% Move Speed', levelReq: 50,
    cost: [{ itemId: 'essence_radiant', count: 10 }],
    stats: { speed: 1.15 },
    validSlots: [SlotType.FEET]
  },
  
  // Backpack / Legs - Inventory
  {
    id: 'ench_bag_1', name: 'Expansion', description: '+2 Inv Slots', levelReq: 10,
    cost: [{ itemId: 'essence_weak', count: 20 }],
    stats: { inventorySlots: 2 },
    validSlots: [SlotType.BACK, SlotType.LEGS]
  },
  {
    id: 'ench_bag_2', name: 'Deep Pockets', description: '+5 Inv Slots', levelReq: 40,
    cost: [{ itemId: 'essence_glowing', count: 20 }],
    stats: { inventorySlots: 5 },
    validSlots: [SlotType.BACK, SlotType.LEGS]
  },
  {
    id: 'ench_bag_3', name: 'Void Storage', description: '+10 Inv Slots', levelReq: 80,
    cost: [{ itemId: 'essence_void', count: 20 }],
    stats: { inventorySlots: 10 },
    validSlots: [SlotType.BACK, SlotType.LEGS]
  },

  // ==========================================
  // JEWELRY ENCHANTMENTS (Rings/Neck)
  // ==========================================
  {
    id: 'ench_jew_1', name: 'Minor Shine', description: '+2 All Stats', levelReq: 10,
    cost: [{ itemId: 'essence_weak', count: 10 }],
    stats: { power: 2, defense: 2 },
    validSlots: [SlotType.RING_1, SlotType.RING_2, SlotType.NECK]
  },
  {
    id: 'ench_jew_2', name: 'Radiance', description: '+5 All Stats', levelReq: 30,
    cost: [{ itemId: 'essence_glowing', count: 10 }],
    stats: { power: 5, defense: 5 },
    validSlots: [SlotType.RING_1, SlotType.RING_2, SlotType.NECK]
  },
  {
    id: 'ench_jew_3', name: 'Luminescence', description: '+15 All Stats', levelReq: 60,
    cost: [{ itemId: 'essence_radiant', count: 10 }],
    stats: { power: 15, defense: 15 },
    validSlots: [SlotType.RING_1, SlotType.RING_2, SlotType.NECK]
  },
  {
    id: 'ench_jew_4', name: 'Starlight', description: '+35 All Stats', levelReq: 90,
    cost: [{ itemId: 'essence_cosmic', count: 5 }],
    stats: { power: 35, defense: 35 },
    validSlots: [SlotType.RING_1, SlotType.RING_2, SlotType.NECK]
  },
  {
    id: 'ench_jew_reg', name: 'Regeneration', description: '+5 Heal On Use', levelReq: 45,
    cost: [{ itemId: 'essence_glowing', count: 20 }],
    stats: { heal: 5 },
    validSlots: [SlotType.NECK]
  },
  {
    id: 'ench_jew_mana', name: 'Mind Flow', description: '+5 Mana Restore', levelReq: 45,
    cost: [{ itemId: 'essence_glowing', count: 20 }],
    stats: { manaRestore: 5 },
    validSlots: [SlotType.NECK]
  }
];
