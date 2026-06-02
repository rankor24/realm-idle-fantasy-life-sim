

// Enums for strongly typed keys
export enum SkillType {
  WOODCUTTING = 'Woodcutting',
  MINING = 'Mining',
  FISHING = 'Fishing',
  FARMING = 'Farming',
  GATHERING = 'Gathering', 
  HUNTING = 'Hunting',
  THIEVING = 'Thieving', 
  EXPLORATION = 'Exploration', // New Skill
  ENCHANTING = 'Enchanting',
  COMBAT = 'Combat',
  WOODWORKING = 'Woodworking',
  SMITHING = 'Smithing',
  LEATHERWORKING = 'Leatherworking',
  COOKING = 'Cooking',
  ALCHEMY = 'Alchemy',
  MAGIC = 'Magic'
}

export enum MagicSchool {
  PYROMANCY = 'Pyromancy', // Fire - High Damage, DoT
  CRYOMANCY = 'Cryomancy', // Ice - Control, Slow
  GEOMANCY = 'Geomancy',   // Earth - Defense, Buffs
  AEROMANCY = 'Aeromancy', // Air - Speed, Haste
  ARCANE = 'Arcane'        // Utility, Mana, XP
}

export enum ItemType {
  RESOURCE = 'Resource',
  EQUIPMENT = 'Equipment',
  CONSUMABLE = 'Consumable',
  QUEST = 'Quest'
}

export enum SlotType {
  HEAD = 'Head',
  NECK = 'Neck',
  SHOULDERS = 'Shoulders',
  BACK = 'Back',
  BODY = 'Body',
  HANDS = 'Hands',
  LEGS = 'Legs',
  FEET = 'Feet',
  RING_1 = 'Ring 1',
  RING_2 = 'Ring 2',
  MAIN_HAND = 'Main Hand',
  OFF_HAND = 'Off Hand',
  NONE = 'None'
}

export enum EffectType {
  // Buffs
  SPEED_MULT = 'Speed Multiplier', 
  XP_MULT = 'XP Multiplier',
  COMBAT_POWER = 'Combat Power',
  MANA_REGEN = 'Mana Regen',
  DEFENSE_BONUS = 'Defense Bonus',
  ATTACK_SPEED = 'Attack Speed',
  THORNS = 'Thorns', // Reflect damage
  
  // Debuffs (Applied to Enemy)
  BURN_DOT = 'Burn',
  FREEZE_SLOW = 'Freeze',
  STUN = 'Stun',
  ARMOR_SHRED = 'Armor Shred'
}

export interface Effect {
  id: string;
  name: string;
  type: EffectType;
  value: number; 
  expiresAt: number; 
}

export interface Spell {
  id: string;
  name: string;
  school: MagicSchool;
  description: string;
  levelReq: number;
  manaCost: number;
  cooldown: number; // Seconds
  damage?: number; // Instant damage
  target: 'PLAYER' | 'ENEMY';
  effect?: {
    type: EffectType;
    value: number;
    duration: number; 
  };
  xpReward: number;
}

export interface Enchantment {
  id: string;
  name: string;
  description: string;
  levelReq: number;
  cost: { itemId: string; count: number }[];
  stats: {
    power?: number;
    defense?: number;
    speed?: number;
    inventorySlots?: number;
    heal?: number;
    manaRestore?: number;
  };
  validSlots: SlotType[];
}

export interface Item {
  id: string;
  name: string;
  type: ItemType;
  value: number; 
  slot?: SlotType;
  stats?: {
    power?: number; 
    defense?: number;
    speed?: number; 
    heal?: number;
    manaRestore?: number;
    inventorySlots?: number; 
  };
  description: string;
}

export interface Recipe {
  id: string;
  skill: SkillType;
  levelReq: number;
  xpReward: number;
  inputs: { itemId: string; count: number }[];
  output: { itemId: string; count: number };
  duration: number; 
}

export interface GuildTask {
  id: string;
  description: string;
  duration: number; 
  rewardRep: number;
  rewardGold: number;
  levelReq: number;
}

export interface GuildDef {
  id: string;
  name: string;
  description: string;
  focus: string;
  perkDescription: string;
  requirements: {
    skill?: SkillType;
    level?: number;
    gold?: number;
  };
  ranks: { reqRep: number; title: string; bonus: number }[]; 
  tasks: GuildTask[];
}

export interface GatheringNodeDef {
  id: string; 
  name: string; 
  levelReq: number; 
  reqMagicLevel?: number; 
  item: string; 
  xp: number; 
  interval: number;
  riskDamage?: number; 
  riskChance?: number; 
}

export interface ThievingNodeDef {
  id: string;
  name: string;
  levelReq: number;
  xp: number;
  interval: number;
  goldReward: { min: number; max: number };
  successChance: number; // 0-1 base chance
  stunDamage: number; // Damage taken on fail
}

export interface BaseCampDef {
  level: number;
  name: string;
  description: string;
  reqTotalLevel: number;
  cost: { itemId: string; count: number }[];
}

export interface EnemyDef {
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  attackSpeed: number; 
  exp: number;
  gold: number;
  loot: string;
  lootChance: number; 
  rareLoot?: string;
  rareLootChance?: number;
}

export interface GameState {
  gold: number;
  lastSaveTime: number;
  skills: Record<SkillType, { level: number; xp: number }>;
  inventory: Record<string, number>; 
  equipment: Record<SlotType, string | null>; 
  enchantments: Partial<Record<SlotType, string>>; 
  
  mana: { current: number; max: number };
  activeEffects: Effect[]; // Player Buffs
  spellCooldowns: Record<string, number>; // Spell ID -> Timestamp when ready
  
  baseCampLevel: number;

  guilds: Record<string, {
    reputation: number;
    joinedTime: number;
  }>;
  
  marketTrends: Record<string, number>; 
  lastMarketUpdate: number;

  activeTask: {
    type: 'SKILL' | 'COMBAT' | 'IDLE' | 'GUILD' | 'TRAINING' | 'THIEVING' | 'TRAINING_PAID' | 'EXPLORATION' | 'REST';
    id: string; 
    startTime: number;
    costPerTick?: number; 
  } | null;
  
  exploration: {
    status: 'SEARCHING' | 'COMBAT' | 'GATHERING' | 'LOOTING';
    statusEndTime: number; // When current non-combat status ends
    currentNodeId: string | null; // For gathering
    currentLoot: string | null; // Description of loot found
  };

  combat: {
    currentHp: number;
    maxHp: number;
    dungeonLevel: number;
    maxDungeonLevel: number; // New property to track progress
    enemy: (EnemyDef & { activeDebuffs: Effect[] }) | null; // Track debuffs on enemy
    playerAttackProgress: number; 
    enemyAttackProgress: number; 
  };
  quest: {
    active: boolean;
    description: string;
    requirement: { itemId: string; count: number };
    progress: number;
    rewardGold: number;
    name?: string;
  } | null;
}

export interface ActionLog {
  timestamp: number;
  message: string;
  type: 'gain' | 'info' | 'combat' | 'error' | 'magic' | 'danger';
}