
import { ThievingNodeDef } from '../../types';

export const THIEVING_NODES: ThievingNodeDef[] = [
  { 
    id: 'thief_beggar', 
    name: 'Pickpocket Beggar', 
    levelReq: 1, 
    xp: 8, 
    interval: 2000, 
    goldReward: { min: 1, max: 3 }, 
    successChance: 0.75, 
    stunDamage: 1 
  },
  { 
    id: 'thief_stall', 
    name: 'Steal from Stall', 
    levelReq: 10, 
    xp: 25, 
    interval: 3000, 
    goldReward: { min: 5, max: 15 }, 
    successChance: 0.65, 
    stunDamage: 5 
  },
  { 
    id: 'thief_bakery', 
    name: 'Raid Bakery', 
    levelReq: 20, 
    xp: 45, 
    interval: 3500, 
    goldReward: { min: 10, max: 25 }, 
    successChance: 0.60, 
    stunDamage: 8 
  },
  { 
    id: 'thief_guard', 
    name: 'Pickpocket Guard', 
    levelReq: 30, 
    xp: 70, 
    interval: 4000, 
    goldReward: { min: 20, max: 40 }, 
    successChance: 0.55, 
    stunDamage: 15 
  },
  { 
    id: 'thief_merchant', 
    name: 'Rob Merchant', 
    levelReq: 40, 
    xp: 100, 
    interval: 5000, 
    goldReward: { min: 40, max: 80 }, 
    successChance: 0.50, 
    stunDamage: 25 
  },
  { 
    id: 'thief_knight', 
    name: 'Pickpocket Knight', 
    levelReq: 50, 
    xp: 150, 
    interval: 6000, 
    goldReward: { min: 80, max: 150 }, 
    successChance: 0.45, 
    stunDamage: 40 
  },
  { 
    id: 'thief_noble', 
    name: 'Rob Nobleman', 
    levelReq: 60, 
    xp: 250, 
    interval: 7000, 
    goldReward: { min: 150, max: 300 }, 
    successChance: 0.40, 
    stunDamage: 60 
  },
  { 
    id: 'thief_chest', 
    name: 'King\'s Chest', 
    levelReq: 75, 
    xp: 400, 
    interval: 9000, 
    goldReward: { min: 300, max: 600 }, 
    successChance: 0.35, 
    stunDamage: 80 
  },
  { 
    id: 'thief_hoard', 
    name: 'Dragon Hoard', 
    levelReq: 90, 
    xp: 800, 
    interval: 12000, 
    goldReward: { min: 800, max: 2000 }, 
    successChance: 0.25, 
    stunDamage: 150 
  },
];
