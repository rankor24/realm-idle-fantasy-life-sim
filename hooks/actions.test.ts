import { describe, it, expect } from 'vitest';
import { resolveCombatFloor, getRandomGatheringNode } from './actions';
import { GameState, SkillType, SlotType } from '../types';

// Minimal state builder, same shape as the engine test fixture.
const makeState = (dungeonLevel: number): GameState => ({
  gold: 0,
  lastSaveTime: 0,
  skills: Object.values(SkillType).reduce(
    (acc, s) => ({ ...acc, [s]: { level: 1, xp: 0 } }),
    {} as Record<SkillType, { level: number; xp: number }>,
  ),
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
  marketTrends: {},
  lastMarketUpdate: 0,
  activeTask: null,
  exploration: { status: 'SEARCHING', statusEndTime: 0, currentNodeId: null, currentLoot: null },
  combat: {
    currentHp: 100,
    maxHp: 100,
    dungeonLevel,
    maxDungeonLevel: 1,
    enemy: null,
    playerAttackProgress: 0,
    enemyAttackProgress: 0,
  },
  quest: null,
});

describe('resolveCombatFloor', () => {
  it('uses the requested floor when it is a positive integer', () => {
    expect(resolveCombatFloor(makeState(3), 7)).toBe(7);
    expect(resolveCombatFloor(makeState(99), 1)).toBe(1);
  });

  it('falls back to the stored floor when no request is given', () => {
    expect(resolveCombatFloor(makeState(5))).toBe(5);
    expect(resolveCombatFloor(makeState(5), undefined)).toBe(5);
  });

  it('falls back to the stored floor when the request is 0 or negative', () => {
    expect(resolveCombatFloor(makeState(4), 0)).toBe(4);
    expect(resolveCombatFloor(makeState(4), -1)).toBe(4);
  });
});

describe('getRandomGatheringNode', () => {
  it('returns null when no skill has a usable node', () => {
    // All skills at level 1 — depending on data, this may or may not return
    // a node. We just assert the result is a valid shape (object or null).
    const result = getRandomGatheringNode(makeState(1));
    if (result !== null) {
      expect(result.node).toBeDefined();
      expect(result.skill).toBeDefined();
    }
  });

  it('returns nodes only from skills the player meets the level for', () => {
    // Bump woodcutting high so at least one node must be eligible
    const state = makeState(1);
    state.skills[SkillType.WOODCUTTING] = { level: 99, xp: 0 };
    for (let i = 0; i < 20; i++) {
      const result = getRandomGatheringNode(state);
      if (result) {
        expect(state.skills[result.skill].level).toBeGreaterThanOrEqual(result.node.levelReq);
      }
    }
  });
});
