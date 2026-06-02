import { GameState, SkillType, SlotType } from '../types';

/**
 * The initial game state for a fresh character.
 * Kept separate from the engine so it can be imported by tests
 * (e.g. for state-shape fixtures) and so the engine file stays focused
 * on behavior, not data.
 */
export const INITIAL_STATE: GameState = {
  gold: 0,
  lastSaveTime: Date.now(),
  skills: Object.values(SkillType).reduce((acc, skill) => {
    acc[skill] = { level: 1, xp: 0 };
    return acc;
  }, {} as Record<SkillType, { level: number; xp: number }>),
  inventory: {},
  equipment: {
    [SlotType.HEAD]: null,
    [SlotType.NECK]: null,
    [SlotType.SHOULDERS]: null,
    [SlotType.BACK]: null,
    [SlotType.BODY]: null,
    [SlotType.HANDS]: null,
    [SlotType.LEGS]: null,
    [SlotType.FEET]: null,
    [SlotType.RING_1]: null,
    [SlotType.RING_2]: null,
    [SlotType.MAIN_HAND]: null,
    [SlotType.OFF_HAND]: null,
    [SlotType.NONE]: null,
  },
  enchantments: {},
  mana: { current: 50, max: 50 },
  activeEffects: [],
  spellCooldowns: {},
  baseCampLevel: 0,
  guilds: {},
  activeTask: null,
  exploration: {
    status: 'SEARCHING',
    statusEndTime: 0,
    currentNodeId: null,
    currentLoot: null,
  },
  marketTrends: {},
  lastMarketUpdate: 0,
  combat: {
    currentHp: 100,
    maxHp: 100,
    dungeonLevel: 1,
    maxDungeonLevel: 1,
    enemy: null,
    playerAttackProgress: 0,
    enemyAttackProgress: 0,
  },
  quest: null,
};
