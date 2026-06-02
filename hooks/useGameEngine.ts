import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { GameState, SkillType, ActionLog, EffectType, GatheringNodeDef } from '../types';
import { ITEMS, GATHERING_NODES, RECIPES, GUILDS, MONSTERS, THIEVING_NODES } from '../constants';
import { getPlayerStats, getEffectMultiplier } from '../utils/mechanics';
import { INITIAL_STATE } from './initialState';
import { usePersistence } from './usePersistence';
import { createActions, getRandomGatheringNode } from './actions';

// ---- Tunable constants ----
const TICK_INTERVAL_MS = 1000;
const MARKET_UPDATE_INTERVAL_MS = 60_000;
const HP_REGEN_WINDOW_MS = 1000;
const HP_REGEN_PER_TICK = 1;
const MANA_REGEN_PER_TICK = 0.5;
const REST_HP_PER_TICK = 5;
const REST_MP_PER_TICK = 2;
const FREE_TRAINING_INTERVAL_MS = 3_000;
const FREE_TRAINING_XP = 5;
const PAID_TRAINING_INTERVAL_MS = 1_000;
const PAID_TRAINING_XP = 25;
const EXPLORATION_SEARCH_MS = 2_000;
const EXPLORATION_COMBAT_ROLL = 0.6;     // 60% combat
const EXPLORATION_GATHERING_ROLL = 0.85; // +25% gathering (above combat)
const DUNGEON_ADVANCE_CHANCE = 0.2;     // P(advance floor on win) = 1 - this

export const useGameEngine = () => {
  const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
  const [logs, setLogs] = useState<ActionLog[]>([]);
  const stateRef = useRef(gameState);

  // Keep ref in sync so tick + actions read latest state without re-binding
  useEffect(() => {
    stateRef.current = gameState;
  }, [gameState]);

  const addLog = useCallback((message: string, type: ActionLog['type'] = 'info') => {
    setLogs((prev) => [{ timestamp: Date.now(), message, type }, ...prev].slice(0, 50));
  }, []);

  // Persistence: load on mount, autosave every 5s. The flag tells the main
  // tick "the load has happened, it's safe to start running."
  const { isOfflineProcessed } = usePersistence(gameState, stateRef, setGameState);

  // Action bag: stable references (memoized on addLog + gameState).
  const actionDeps = useMemo(
    () => ({ gameState, stateRef, setGameState, addLog }),
    [gameState, addLog],
  );
  const actions = useMemo(() => createActions(actionDeps), [actionDeps]);

  // ---- Main tick (1s) ----
  // Houses all per-task-type handlers. Not split into modules because the
  // tick is the heart of the game loop — every handler reads/writes the
  // same gameState. Splitting it needs a React test harness to verify no
  // regressions.
  useEffect(() => {
    if (!isOfflineProcessed) return;
    const interval = setInterval(() => {
      const state = stateRef.current;
      const now = Date.now();
      const task = state.activeTask;

      tickMarket(state, now, setGameState);
      tickPassiveRegen(state, now, setGameState);

      if (task?.type === 'REST') tickRest(setGameState);
      if (task?.type === 'TRAINING')
        tickFreeTraining(state, now, setGameState, actions.gainXp);
      if (task?.type === 'TRAINING_PAID')
        tickPaidTraining(state, now, setGameState, addLog, actions.gainXp);
      if (task?.type === 'COMBAT' || isExplorationCombat(state))
        tickCombat(state, now, setGameState, addLog, actions.gainXp, actions.addItem);
      if (task?.type === 'EXPLORATION' && state.exploration.status !== 'COMBAT')
        tickExploration(state, now, setGameState, addLog, actions.gainXp, actions.addItem);
      if (task?.type === 'SKILL')
        tickGathering(state, now, setGameState, addLog, actions.gainXp, actions.addItem);
      if (task?.type === 'THIEVING')
        tickThieving(state, now, setGameState, addLog, actions.gainXp);
      if (task?.type === 'IDLE' && task.id.startsWith('craft_'))
        tickCrafting(state, now, setGameState, actions.gainXp, actions.addItem);
      if (task?.type === 'GUILD') tickGuildTask(state, now, setGameState, addLog);
    }, TICK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [isOfflineProcessed, addLog, actions]);

  return { gameState, logs, actions };
};

// ============================================================
// Tick handlers — each mutates gameState via setGameState.
// ============================================================

function isExplorationCombat(state: GameState): boolean {
  return state.activeTask?.type === 'EXPLORATION' && state.exploration.status === 'COMBAT';
}

function tickMarket(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
) {
  if (now - (state.lastMarketUpdate || 0) <= MARKET_UPDATE_INTERVAL_MS) return;
  const newTrends: Record<string, number> = {};
  const itemKeys = Object.keys(ITEMS);
  for (let i = 0; i < 5; i++) {
    const surge = itemKeys[Math.floor(Math.random() * itemKeys.length)];
    const crash = itemKeys[Math.floor(Math.random() * itemKeys.length)];
    newTrends[surge] = parseFloat((1.2 + Math.random() * 0.8).toFixed(2));
    newTrends[crash] = parseFloat((0.2 + Math.random() * 0.3).toFixed(2));
  }
  setGameState((prev) => ({ ...prev, marketTrends: newTrends, lastMarketUpdate: now }));
}

function tickPassiveRegen(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
) {
  setGameState((prev) => {
    const newMana =
      prev.mana.current < prev.mana.max
        ? Math.min(prev.mana.max, prev.mana.current + MANA_REGEN_PER_TICK)
        : prev.mana.current;
    const activeEffects = prev.activeEffects.filter((e) => e.expiresAt > now);
    let newHp = prev.combat.currentHp;
    if (
      now % 5000 < HP_REGEN_WINDOW_MS &&
      prev.combat.currentHp < prev.combat.maxHp &&
      prev.activeTask?.type !== 'COMBAT'
    ) {
      newHp = Math.min(prev.combat.maxHp, prev.combat.currentHp + HP_REGEN_PER_TICK);
    }
    return {
      ...prev,
      mana: { ...prev.mana, current: newMana },
      combat: { ...prev.combat, currentHp: newHp },
      activeEffects,
    };
  });
}

function tickRest(setGameState: React.Dispatch<React.SetStateAction<GameState>>) {
  setGameState((prev) => ({
    ...prev,
    combat: { ...prev.combat, currentHp: Math.min(prev.combat.maxHp, prev.combat.currentHp + REST_HP_PER_TICK) },
    mana: { ...prev.mana, current: Math.min(prev.mana.max, prev.mana.current + REST_MP_PER_TICK) },
  }));
}

function tickFreeTraining(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  gainXp: (skill: SkillType, amount: number) => void,
) {
  const task = state.activeTask!;
  const skill = task.id as SkillType;
  if (now - task.startTime < FREE_TRAINING_INTERVAL_MS) return;
  gainXp(skill, FREE_TRAINING_XP);
  setGameState((prev) => ({ ...prev, activeTask: { ...prev.activeTask!, startTime: now } }));
}

function tickPaidTraining(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
  gainXp: (skill: SkillType, amount: number) => void,
) {
  const task = state.activeTask!;
  const skill = task.id as SkillType;
  const cost = task.costPerTick || 10;
  if (now - task.startTime < PAID_TRAINING_INTERVAL_MS) return;
  if (state.gold < cost) {
    addLog('Ran out of gold for training!', 'error');
    setGameState((prev) => ({ ...prev, activeTask: null }));
    return;
  }
  setGameState((prev) => ({
    ...prev,
    gold: prev.gold - cost,
    activeTask: { ...prev.activeTask!, startTime: now },
  }));
  gainXp(skill, PAID_TRAINING_XP);
}

function tickCombat(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
  gainXp: (skill: SkillType, amount: number) => void,
  addItem: (itemId: string, count: number) => void,
) {
  setGameState((prev) => {
    const combat = { ...prev.combat };
    const stats = getPlayerStats(prev);

    // -- Spawn enemy if slot is empty --
    if (!combat.enemy) {
      const spawn = pickEnemy(state, prev);
      combat.enemy = {
        ...spawn.monster,
        maxHp: Math.floor(spawn.monster.hp * spawn.scaling),
        hp: Math.floor(spawn.monster.hp * spawn.scaling),
        attack: Math.floor(spawn.monster.attack * spawn.scaling),
        attackSpeed: spawn.monster.attackSpeed || 1.0,
        exp: Math.floor(spawn.monster.exp * spawn.scaling),
        gold: Math.floor(spawn.monster.gold * spawn.scaling),
        loot: spawn.monster.loot,
        lootChance: spawn.monster.lootChance,
        rareLoot: spawn.monster.rareLoot,
        rareLootChance: spawn.monster.rareLootChance,
        activeDebuffs: [],
      };
      combat.playerAttackProgress = 0;
      combat.enemyAttackProgress = 0;
      addLog(spawn.message, spawn.messageType);
      return { ...prev, combat };
    }

    const enemy = combat.enemy!;
    const debuffs = (enemy.activeDebuffs || []).filter((d) => d.expiresAt > now);
    const freeze = debuffs.find((d) => d.type === EffectType.FREEZE_SLOW);
    const enemyAttackSpeed = freeze ? enemy.attackSpeed * freeze.value : enemy.attackSpeed;
    const isStunned = debuffs.some((d) => d.type === EffectType.STUN);
    let enemyHp = enemy.hp;

    debuffs.forEach((d) => {
      if (d.type === EffectType.BURN_DOT && now % 1000 < 50) enemyHp -= d.value;
    });

    if (enemyHp <= 0) {
      addLog(`Enemy succumbed to magic! +${enemy.exp} XP`, 'gain');
      gainXp(SkillType.COMBAT, enemy.exp);
      if (Math.random() < enemy.lootChance) addItem(enemy.loot || 'wheat', 1);
      return finishCombatVictory(prev, combat, state, now, true, addLog);
    }

    combat.enemy.activeDebuffs = debuffs;
    combat.enemy.hp = enemyHp;

    // -- Player attack (charges at attackSpeed per second) --
    combat.playerAttackProgress += stats.attackSpeed;
    while (combat.playerAttackProgress >= 1.0) {
      combat.playerAttackProgress -= 1.0;
      combat.enemy.hp -= stats.power;
    }

    // -- Enemy attack (skipped if stunned) --
    if (!isStunned) {
      combat.enemyAttackProgress += enemyAttackSpeed;
      while (combat.enemyAttackProgress >= 1.0) {
        combat.enemyAttackProgress -= 1.0;
        const damage = Math.max(0, enemy.attack - stats.defense);
        combat.currentHp -= damage;
        const thorns = prev.activeEffects.find((e) => e.type === EffectType.THORNS);
        if (thorns && damage > 0) {
          combat.enemy.hp -= Math.ceil(damage * thorns.value);
        }
      }
    }

    // -- Player death: safe retreat with low HP --
    if (combat.currentHp <= 0) {
      addLog(`Defeated by ${enemy.name}! You fled safely.`, 'error');
      return {
        ...prev,
        activeTask: null,
        combat: { ...combat, currentHp: 10, enemy: null, playerAttackProgress: 0, enemyAttackProgress: 0 },
      };
    }

    // -- Enemy killed by direct damage --
    if (combat.enemy.hp <= 0) {
      addLog(`Victory! +${enemy.exp} XP, +${enemy.gold}g`, 'gain');
      gainXp(SkillType.COMBAT, enemy.exp);
      if (Math.random() < enemy.lootChance) addItem(enemy.loot || 'wheat', 1);
      if (enemy.rareLoot && Math.random() < (enemy.rareLootChance || 0.05)) {
        addItem(enemy.rareLoot, 1);
        addLog(`RARE DROP: ${ITEMS[enemy.rareLoot].name}!`, 'gain');
      }
      return finishCombatVictory(prev, combat, state, now, false, addLog);
    }

    return { ...prev, combat };
  });
}

/**
 * Pick a monster + scaling for the current combat context.
 * Exploration matches the player's combat level; dungeon picks from a
 * slice of the monster DB around the current floor.
 */
function pickEnemy(
  state: GameState,
  prev: GameState,
): {
  monster: typeof MONSTERS[number];
  scaling: number;
  message: string;
  messageType: ActionLog['type'];
} {
  if (state.activeTask?.type === 'EXPLORATION') {
    const playerCombatLevel = prev.skills[SkillType.COMBAT].level;
    const targetLevel = Math.max(1, Math.ceil(Math.random() * playerCombatLevel));
    const baseIndex = Math.min(99, Math.max(0, targetLevel - 1));
    // Low-level players only face the base variant (no scaled elementals)
    const variantIndex = playerCombatLevel <= 5 ? 0 : Math.floor(Math.random() * 6);
    const monsterIndex = baseIndex * 6 + variantIndex;
    const monster = MONSTERS[monsterIndex] || MONSTERS[0];
    return {
      monster,
      scaling: 0.9 + Math.random() * 0.2,
      message: `Ambushed by Lvl ${targetLevel} ${monster.name}!`,
      messageType: 'danger',
    };
  }
  // Dungeon
  const dl = state.activeTask?.type === 'COMBAT' ? prev.combat.dungeonLevel : 1;
  const minIdx = Math.max(0, dl - 5);
  const maxIdx = Math.min(MONSTERS.length - 1, dl + 5);
  const enemyPool = MONSTERS.slice(minIdx, maxIdx + 1);
  const monster = enemyPool[Math.floor(Math.random() * enemyPool.length)] || MONSTERS[0];
  const levelDiff = Math.max(0, dl - (MONSTERS.indexOf(monster) + 1));
  return {
    monster,
    scaling: 1 + levelDiff * 0.1,
    message: `Encountered ${monster.name}!`,
    messageType: 'combat',
  };
}

function finishCombatVictory(
  prev: GameState,
  combat: GameState['combat'],
  state: GameState,
  now: number,
  fromDoT: boolean,
  addLog: (msg: string, type?: ActionLog['type']) => void,
) {
  const isExploration = state.activeTask?.type === 'EXPLORATION';
  const enemy = combat.enemy!;
  if (isExploration) {
    return {
      ...prev,
      gold: prev.gold + enemy.gold,
      combat: { ...combat, enemy: null, playerAttackProgress: 0, enemyAttackProgress: 0 },
      exploration: {
        ...prev.exploration,
        status: 'SEARCHING',
        statusEndTime: now + (fromDoT ? 2000 : 2500),
      },
    };
  }
  let newLevel = combat.dungeonLevel;
  if (Math.random() > DUNGEON_ADVANCE_CHANCE) {
    newLevel++;
    addLog('Found stairs down! Advancing dungeon level.', 'info');
  }
  return {
    ...prev,
    gold: prev.gold + enemy.gold,
    combat: { ...combat, enemy: null, dungeonLevel: newLevel, playerAttackProgress: 0, enemyAttackProgress: 0 },
  };
}

function tickExploration(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
  gainXp: (skill: SkillType, amount: number) => void,
  addItem: (itemId: string, count: number) => void,
) {
  if (now < state.exploration.statusEndTime) return;
  setGameState((prev) => {
    const currentStatus = prev.exploration.status;
    let nextStatus: string = currentStatus;
    let nextDuration = EXPLORATION_SEARCH_MS;
    let nextNodeId: string | null = null;
    let nextLoot: string | null = null;
    let goldDelta = 0;

    if (currentStatus === 'SEARCHING') {
      const roll = Math.random();
      if (roll < EXPLORATION_COMBAT_ROLL) {
        nextStatus = 'COMBAT';
        nextDuration = 999999;
      } else if (roll < EXPLORATION_GATHERING_ROLL) {
        const nodeData = getRandomGatheringNode(prev);
        if (nodeData) {
          nextStatus = 'GATHERING';
          nextDuration = nodeData.node.interval;
          nextNodeId = nodeData.node.id;
          addLog(`Found ${nodeData.node.name}! Gathering...`, 'info');
        } else {
          nextStatus = 'SEARCHING';
          addLog('Found nothing useful...', 'info');
        }
      } else {
        nextStatus = 'LOOTING';
        nextDuration = 3000;
        const gold = Math.floor(Math.random() * 50) + 10;
        nextLoot = `${gold} Gold`;
        goldDelta = gold;
        addLog('Stumbled upon a hidden stash!', 'gain');
      }
    } else if (currentStatus === 'GATHERING') {
      let skillType: SkillType | null = null;
      let node: GatheringNodeDef | null = null;
      Object.entries(GATHERING_NODES).forEach(([s, nodes]) => {
        const found = nodes.find((n) => n.id === prev.exploration.currentNodeId);
        if (found) {
          node = found;
          skillType = s as SkillType;
        }
      });
      if (node && skillType) {
        addItem(node.item, 1);
        gainXp(skillType, node.xp);
        addLog(`Exploration: Gathered ${ITEMS[node.item].name}`, 'gain');
      }
      nextStatus = 'SEARCHING';
    } else if (currentStatus === 'LOOTING') {
      const goldAmount = parseInt(prev.exploration.currentLoot?.split(' ')[0] || '0');
      goldDelta = goldAmount;
      nextStatus = 'SEARCHING';
    }

    return {
      ...prev,
      gold: prev.gold + goldDelta,
      exploration: {
        status: nextStatus as any,
        statusEndTime: now + nextDuration,
        currentNodeId: nextNodeId,
        currentLoot: nextLoot,
      },
    };
  });
}

function tickGathering(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
  gainXp: (skill: SkillType, amount: number) => void,
  addItem: (itemId: string, count: number) => void,
) {
  let node: GatheringNodeDef | null = null;
  let skillType: SkillType | null = null;
  Object.entries(GATHERING_NODES).forEach(([sKey, nodes]) => {
    const found = nodes.find((n) => n.id === state.activeTask?.id);
    if (found) {
      node = found;
      skillType = sKey as SkillType;
    }
  });
  if (!node || !skillType) return;

  const speed = getEffectMultiplier(state.activeEffects, EffectType.SPEED_MULT);
  const duration = node.interval / speed.mult;
  if (now - state.activeTask!.startTime < duration) return;

  if (node.riskDamage && node.riskChance && Math.random() < node.riskChance) {
    const damageTaken = node.riskDamage;
    setGameState((prev) => {
      const newHp = prev.combat.currentHp - damageTaken;
      if (newHp <= 0) {
        addLog(`You took ${damageTaken} damage and passed out!`, 'error');
        return { ...prev, activeTask: null, combat: { ...prev.combat, currentHp: 5 } };
      }
      addLog(`Ouch! Took ${damageTaken} damage while hunting.`, 'danger');
      return { ...prev, combat: { ...prev.combat, currentHp: newHp } };
    });
    if (state.combat.currentHp - damageTaken <= 0) return;
  }

  addItem(node.item, 1);
  gainXp(skillType, node.xp);
  addLog(`Gathered ${ITEMS[node.item].name}`, 'gain');
  setGameState((prev) => ({ ...prev, activeTask: { ...prev.activeTask!, startTime: now } }));
}

function tickThieving(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
  gainXp: (skill: SkillType, amount: number) => void,
) {
  const node = THIEVING_NODES.find((n) => n.id === state.activeTask?.id);
  if (!node) return;
  const speed = getEffectMultiplier(state.activeEffects, EffectType.SPEED_MULT);
  const duration = node.interval / speed.mult;
  if (now - state.activeTask!.startTime < duration) return;

  if (Math.random() <= node.successChance) {
    const gold = Math.floor(
      node.goldReward.min + Math.random() * (node.goldReward.max - node.goldReward.min),
    );
    setGameState((prev) => ({
      ...prev,
      gold: prev.gold + gold,
      activeTask: { ...prev.activeTask!, startTime: now },
    }));
    gainXp(SkillType.THIEVING, node.xp);
    addLog(`Stole ${gold} gold!`, 'gain');
  } else {
    setGameState((prev) => {
      const newHp = prev.combat.currentHp - node.stunDamage;
      if (newHp <= 0) {
        addLog('Caught and beaten! You passed out.', 'danger');
        return { ...prev, activeTask: null, combat: { ...prev.combat, currentHp: 5 } };
      }
      addLog(`Caught! Took ${node.stunDamage} dmg.`, 'danger');
      return {
        ...prev,
        combat: { ...prev.combat, currentHp: newHp },
        activeTask: { ...prev.activeTask!, startTime: now },
      };
    });
  }
}

function tickCrafting(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  gainXp: (skill: SkillType, amount: number) => void,
  addItem: (itemId: string, count: number) => void,
) {
  const recipeId = state.activeTask!.id.replace('craft_', '');
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe) return;
  const speed = getEffectMultiplier(state.activeEffects, EffectType.SPEED_MULT);
  const duration = (recipe.duration * 1000) / speed.mult;
  if (now - state.activeTask!.startTime < duration) return;
  addItem(recipe.output.itemId, recipe.output.count);
  gainXp(recipe.skill, recipe.xpReward);
  setGameState((prev) => ({ ...prev, activeTask: null }));
}

function tickGuildTask(
  state: GameState,
  now: number,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
  addLog: (msg: string, type?: ActionLog['type']) => void,
) {
  const taskParts = state.activeTask!.id.split('__');
  const guildId = taskParts[0];
  const guild = GUILDS[guildId];
  const task = guild?.tasks.find((t) => t.id === taskParts[1]);
  if (!task) return;
  if (now - state.activeTask!.startTime < task.duration * 1000) return;
  addLog(`Contract Complete! +${task.rewardRep} Rep`, 'info');
  setGameState((prev) => {
    const currentRep = prev.guilds[guildId]?.reputation || 0;
    return {
      ...prev,
      gold: prev.gold + task.rewardGold,
      guilds: {
        ...prev.guilds,
        [guildId]: { ...prev.guilds[guildId], reputation: currentRep + task.rewardRep },
      },
      activeTask: null,
    };
  });
}
