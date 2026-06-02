

import { GuildDef, SkillType } from '../types';

export const GUILDS: Record<string, GuildDef> = {
  'battle': {
    id: 'battle',
    name: "Iron Vanguard",
    description: "The Battle Guild. We hone our bodies to steel.",
    focus: "Combat & Defense",
    perkDescription: "Combat XP Boost (+Bonus%)",
    requirements: {
        skill: SkillType.COMBAT,
        level: 5,
        gold: 100
    },
    ranks: [
      { reqRep: 0, title: 'Recruit', bonus: 0.0 },
      { reqRep: 100, title: 'Squire', bonus: 0.05 },
      { reqRep: 500, title: 'Knight', bonus: 0.1 },
      { reqRep: 1000, title: 'Commander', bonus: 0.2 },
    ],
    tasks: [
      { id: 'task_bat_1', description: 'Basic Drills', duration: 15, rewardRep: 10, rewardGold: 10, levelReq: 1 },
      { id: 'task_bat_2', description: 'Weapon Maintenance', duration: 60, rewardRep: 25, rewardGold: 40, levelReq: 5 },
      { id: 'task_bat_3', description: 'Sparring Session', duration: 180, rewardRep: 60, rewardGold: 100, levelReq: 15 },
      { id: 'task_bat_4', description: 'Dungeon Clearance', duration: 600, rewardRep: 150, rewardGold: 500, levelReq: 30 },
    ]
  },
  'magic': {
    id: 'magic',
    name: "Arcane Circle",
    description: "Seekers of hidden knowledge and raw power.",
    focus: "Magic & Alchemy",
    perkDescription: "Magic & Alchemy XP Boost (+Bonus%)",
    requirements: {
        skill: SkillType.MAGIC,
        level: 3,
        gold: 200
    },
    ranks: [
      { reqRep: 0, title: 'Novice', bonus: 0.0 },
      { reqRep: 100, title: 'Adept', bonus: 0.05 },
      { reqRep: 500, title: 'Magus', bonus: 0.1 },
      { reqRep: 1000, title: 'Archmage', bonus: 0.2 },
    ],
    tasks: [
      { id: 'task_mag_1', description: 'Sort Reagents', duration: 15, rewardRep: 10, rewardGold: 10, levelReq: 1 },
      { id: 'task_mag_2', description: 'Transcribe Scrolls', duration: 60, rewardRep: 25, rewardGold: 40, levelReq: 5 },
      { id: 'task_mag_3', description: 'Brew Bulk Potions', duration: 180, rewardRep: 60, rewardGold: 120, levelReq: 15 },
      { id: 'task_mag_4', description: 'Ritual Assistance', duration: 600, rewardRep: 150, rewardGold: 600, levelReq: 30 },
    ]
  },
  'thieves': {
    id: 'thieves',
    name: "The Unseen Hand",
    description: "We do what we must to survive. And thrive.",
    focus: "Thieving",
    perkDescription: "Thieving XP Boost (+Bonus%)",
    requirements: {
        skill: SkillType.EXPLORATION,
        level: 3,
        gold: 50
    },
    ranks: [
      { reqRep: 0, title: 'Pickpocket', bonus: 0.0 },
      { reqRep: 100, title: 'Burglar', bonus: 0.05 },
      { reqRep: 500, title: 'Shadow', bonus: 0.1 },
      { reqRep: 1000, title: 'Master Thief', bonus: 0.2 },
    ],
    tasks: [
      { id: 'task_thf_1', description: 'Scout Locations', duration: 15, rewardRep: 10, rewardGold: 15, levelReq: 1 },
      { id: 'task_thf_2', description: 'Fence Stolen Goods', duration: 60, rewardRep: 25, rewardGold: 50, levelReq: 5 },
      { id: 'task_thf_3', description: 'Create Distraction', duration: 120, rewardRep: 50, rewardGold: 100, levelReq: 15 },
      { id: 'task_thf_4', description: 'Heist Planning', duration: 600, rewardRep: 150, rewardGold: 800, levelReq: 30 },
    ]
  },
  'traders': {
    id: 'traders',
    name: "Golden Scale",
    description: "Everything has a price. We find the best one.",
    focus: "Crafting & Commerce",
    perkDescription: "Better Sell Prices (Passive +Bonus%)",
    requirements: {
        skill: SkillType.EXPLORATION,
        level: 5,
        gold: 500
    },
    ranks: [
      { reqRep: 0, title: 'Peddler', bonus: 0.0 },
      { reqRep: 100, title: 'Merchant', bonus: 0.02 },
      { reqRep: 500, title: 'Magnate', bonus: 0.05 },
      { reqRep: 1000, title: 'Tycoon', bonus: 0.1 },
    ],
    tasks: [
      { id: 'task_trd_1', description: 'Stock Shelves', duration: 15, rewardRep: 10, rewardGold: 5, levelReq: 1 },
      { id: 'task_trd_2', description: 'Calculate Taxes', duration: 60, rewardRep: 25, rewardGold: 30, levelReq: 5 },
      { id: 'task_trd_3', description: 'Caravan Guard', duration: 300, rewardRep: 60, rewardGold: 150, levelReq: 15 },
      { id: 'task_trd_4', description: 'Negotiate Contract', duration: 600, rewardRep: 150, rewardGold: 1000, levelReq: 40 },
    ]
  },
};