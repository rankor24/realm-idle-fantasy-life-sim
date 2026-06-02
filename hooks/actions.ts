import { GameState, SkillType, SlotType, ActionLog, Recipe, Spell, EffectType, GatheringNodeDef } from '../types';
import { ITEMS, GATHERING_NODES, XP_TABLE, GUILDS, BASE_CAMP_UPGRADES, ENCHANTMENTS, THIEVING_NODES } from '../constants';
import { getPlayerStats, getTotalLevel } from '../utils/mechanics';

/**
 * Action creators for the game engine.
 *
 * Pattern: every action takes `deps` (shared state + setters) as the first
 * argument. The engine memoizes the deps and the returned bag, so action
 * references are stable across renders.
 *
 * Why one big file? It mirrors the engine's mental model — these all mutate
 * the same `gameState`. Splitting by domain (combat.ts, crafting.ts, etc.)
 * becomes worthwhile once we have a React test harness and can refactor with
 * confidence.
 */

type SetGameState = React.Dispatch<React.SetStateAction<GameState>>;
type AddLog = (message: string, type?: ActionLog['type']) => void;

export interface ActionDeps {
  gameState: GameState;
  stateRef: React.MutableRefObject<GameState>;
  setGameState: SetGameState;
  addLog: AddLog;
}

export interface ActionBag {
  // Primitives used by both the actions and the main tick loop
  gainXp: (skill: SkillType, amount: number) => void;
  addItem: (itemId: string, count: number) => void;
  // Player-initiated actions
  startGathering: (skill: SkillType, nodeId: string) => void;
  startThieving: (nodeId: string) => void;
  startTraining: (skill: SkillType) => void;
  startPaidTraining: (skill: SkillType, costPerTick: number) => void;
  startCombat: (floor?: number) => void;
  startExploration: () => void;
  startResting: () => void;
  stopAction: () => void;
  craftItem: (recipe: Recipe) => void;
  castSpell: (spell: Spell) => void;
  consumeItem: (itemId: string) => void;
  equipItem: (itemId: string) => void;
  enchantItem: (slot: SlotType, enchantmentId: string) => void;
  buyItem: (itemId: string, count: number) => void;
  sellItem: (itemId: string) => void;
  joinGuild: (guildId: string) => void;
  startGuildTask: (guildId: string, task: any) => void;
  acceptQuest: (quest: any) => void;
  upgradeBaseCamp: () => void;
}

export function createActions(deps: ActionDeps): ActionBag {
  const { gameState, stateRef, setGameState, addLog } = deps;

  // ---- Primitives (used by tick loop too) ----

  const gainXp: ActionBag['gainXp'] = (skill, amount) => {
    setGameState((prev) => {
      let mult = 1;
      // XP multiplier effects (e.g. Wisdom potion)
      prev.activeEffects.forEach((e) => {
        if (e.type === EffectType.XP_MULT) mult *= e.value;
      });

      // Guild rank bonuses for specific skills
      Object.keys(prev.guilds).forEach((guildId) => {
        const guildDef = GUILDS[guildId];
        const membership = prev.guilds[guildId];
        let bonus = 0;
        guildDef.ranks.forEach((r) => {
          if (membership.reputation >= r.reqRep) bonus = r.bonus;
        });

        if (
          guildId === 'traders' &&
          (skill === SkillType.SMITHING ||
            skill === SkillType.WOODWORKING ||
            skill === SkillType.COOKING ||
            skill === SkillType.ALCHEMY ||
            skill === SkillType.LEATHERWORKING)
        ) {
          mult += bonus;
        } else if (guildId === 'magic' && (skill === SkillType.MAGIC || skill === SkillType.ALCHEMY)) {
          mult += bonus;
        } else if (guildId === 'battle' && skill === SkillType.COMBAT) {
          mult += bonus;
        } else if (guildId === 'thieves' && skill === SkillType.THIEVING) {
          mult += bonus;
        }
      });

      const finalAmount = Math.floor(amount * mult);
      const currentSkill = prev.skills[skill];
      let newXp = currentSkill.xp + finalAmount;
      let newLevel = currentSkill.level;

      const xpNeeded = XP_TABLE(newLevel + 1);
      if (newXp >= xpNeeded) {
        newLevel++;
        newXp -= xpNeeded;
        addLog(`Leveled up ${skill} to ${newLevel}!`, 'gain');
      }

      return {
        ...prev,
        skills: { ...prev.skills, [skill]: { level: newLevel, xp: newXp } },
      };
    });
  };

  const addItem: ActionBag['addItem'] = (itemId, count) => {
    setGameState((prev) => {
      const stats = getPlayerStats(prev);
      const currentSlots = Object.keys(prev.inventory).length;
      const isNewItem = !prev.inventory[itemId];

      if (isNewItem && currentSlots >= stats.inventorySlots) {
        addLog('Inventory full! Cannot pick up ' + ITEMS[itemId].name, 'error');
        return prev;
      }

      const newCount = (prev.inventory[itemId] || 0) + count;
      let newQuest = prev.quest;

      if (prev.quest && prev.quest.active && prev.quest.requirement.itemId === itemId) {
        const current = prev.quest.progress + count;
        if (current >= prev.quest.requirement.count) {
          addLog(`Quest Complete! Earned ${prev.quest.rewardGold} gold.`);
          return {
            ...prev,
            inventory: { ...prev.inventory, [itemId]: newCount },
            gold: prev.gold + prev.quest.rewardGold,
            quest: null,
          };
        }
        newQuest = { ...prev.quest, progress: current };
      }

      return {
        ...prev,
        inventory: { ...prev.inventory, [itemId]: newCount },
        quest: newQuest,
      };
    });
  };

  // ---- Task starters ----

  const startGathering: ActionBag['startGathering'] = (skill, nodeId) => {
    const node = GATHERING_NODES[skill].find((n) => n.id === nodeId);
    if (!node) return;

    if (node.reqMagicLevel && gameState.skills[SkillType.MAGIC].level < node.reqMagicLevel) {
      addLog(`Requires Magic Level ${node.reqMagicLevel}!`, 'error');
      return;
    }

    setGameState((prev) => ({ ...prev, activeTask: { type: 'SKILL', id: nodeId, startTime: Date.now() } }));
    addLog(`Started ${skill.toLowerCase()}...`);
  };

  const startThieving: ActionBag['startThieving'] = (nodeId) => {
    const node = THIEVING_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    if (gameState.skills[SkillType.THIEVING].level < node.levelReq) {
      addLog(`Requires Thieving Level ${node.levelReq}`, 'error');
      return;
    }
    setGameState((prev) => ({ ...prev, activeTask: { type: 'THIEVING', id: nodeId, startTime: Date.now() } }));
    addLog(`Attempting to steal from ${node.name}...`);
  };

  const startTraining: ActionBag['startTraining'] = (skill) => {
    setGameState((prev) => ({ ...prev, activeTask: { type: 'TRAINING', id: skill, startTime: Date.now() } }));
    addLog(`Started training ${skill}...`);
  };

  const startPaidTraining: ActionBag['startPaidTraining'] = (skill, costPerTick) => {
    if (gameState.gold < costPerTick) {
      addLog('Not enough gold to train!', 'error');
      return;
    }
    setGameState((prev) => ({ ...prev, activeTask: { type: 'TRAINING_PAID', id: skill, startTime: Date.now(), costPerTick } }));
    addLog(`Started paid training for ${skill} (-${costPerTick}g/s)...`);
  };

  const startCombat: ActionBag['startCombat'] = (floor) => {
    setGameState((prev) => {
      const targetFloor = resolveCombatFloor(prev, floor);
      return {
        ...prev,
        activeTask: { type: 'COMBAT', id: 'dungeon', startTime: Date.now() },
        combat: { ...prev.combat, dungeonLevel: targetFloor },
      };
    });
    addLog(floor && floor > 0 ? `Entered dungeon floor ${floor}...` : `Entered the dungeon...`);
  };

  const startExploration: ActionBag['startExploration'] = () => {
    setGameState((prev) => ({
      ...prev,
      activeTask: { type: 'EXPLORATION', id: 'wild', startTime: Date.now() },
      exploration: {
        status: 'SEARCHING',
        statusEndTime: Date.now() + 2000,
        currentNodeId: null,
        currentLoot: null,
      },
      combat: { ...prev.combat, enemy: null }, // Ensure no dungeon enemy persists
    }));
    addLog('Setting out into the wilderness...');
  };

  const startResting: ActionBag['startResting'] = () => {
    setGameState((prev) => ({ ...prev, activeTask: { type: 'REST', id: 'resting', startTime: Date.now() } }));
    addLog('Resting by the fire... (Regenerating HP/MP)', 'info');
  };

  const stopAction: ActionBag['stopAction'] = () => {
    setGameState((prev) => ({ ...prev, activeTask: null }));
    addLog('Stopped current action.');
  };

  // ---- Crafting & enchanting ----

  const craftItem: ActionBag['craftItem'] = (recipe) => {
    const inv = stateRef.current.inventory;
    const canCraft = recipe.inputs.every((input) => (inv[input.itemId] || 0) >= input.count);
    if (!canCraft) {
      addLog('Not enough materials!', 'error');
      return;
    }
    const stats = getPlayerStats(stateRef.current);
    if (!inv[recipe.output.itemId] && Object.keys(inv).length >= stats.inventorySlots) {
      addLog('Inventory full!', 'error');
      return;
    }

    setGameState((prev) => {
      const newInv = { ...prev.inventory };
      recipe.inputs.forEach((input) => {
        newInv[input.itemId] -= input.count;
      });
      return {
        ...prev,
        inventory: newInv,
        activeTask: { type: 'IDLE', id: `craft_${recipe.id}`, startTime: Date.now() },
      };
    });
    addLog(`Crafting ${ITEMS[recipe.output.itemId].name}...`);
  };

  const enchantItem: ActionBag['enchantItem'] = (slot, enchantmentId) => {
    const ench = ENCHANTMENTS.find((e) => e.id === enchantmentId);
    if (!ench) return;

    setGameState((prev) => {
      const canAfford = ench.cost.every((c) => (prev.inventory[c.itemId] || 0) >= c.count);
      if (!canAfford) {
        addLog('Missing essence!', 'error');
        return prev;
      }

      const newInv = { ...prev.inventory };
      ench.cost.forEach((c) => {
        newInv[c.itemId] -= c.count;
        if (newInv[c.itemId] <= 0) delete newInv[c.itemId];
      });

      addLog(`Enchanted ${slot} with ${ench.name}!`, 'magic');
      gainXp(SkillType.ENCHANTING, ench.levelReq * 10);

      return {
        ...prev,
        inventory: newInv,
        enchantments: { ...prev.enchantments, [slot]: enchantmentId },
      };
    });
  };

  // ---- Magic ----

  const castSpell: ActionBag['castSpell'] = (spell) => {
    setGameState((prev) => {
      const now = Date.now();
      if (prev.mana.current < spell.manaCost) {
        addLog('Not enough Mana!', 'error');
        return prev;
      }
      if ((prev.spellCooldowns[spell.id] || 0) > now) {
        addLog('Spell is on cooldown!', 'error');
        return prev;
      }

      const newState: GameState = {
        ...prev,
        mana: { ...prev.mana, current: prev.mana.current - spell.manaCost },
        spellCooldowns: { ...prev.spellCooldowns, [spell.id]: now + spell.cooldown * 1000 },
      };

      const isInCombat =
        newState.activeTask?.type === 'COMBAT' ||
        (newState.activeTask?.type === 'EXPLORATION' && newState.exploration.status === 'COMBAT');

      // Direct damage
      if (spell.damage && spell.target === 'ENEMY') {
        if (!isInCombat || !newState.combat.enemy) {
          addLog('No target for damage spell!', 'error');
        } else {
          newState.combat = {
            ...newState.combat,
            enemy: { ...newState.combat.enemy, hp: Math.max(0, newState.combat.enemy.hp - spell.damage) },
          };
          addLog(`Cast ${spell.name} for ${spell.damage} dmg!`, 'magic');
        }
      }

      // Heal spells
      if (spell.id === 'spell_heal' || spell.id === 'spell_heal_great') {
        const amount = spell.id === 'spell_heal_great' ? 100 : 30;
        newState.combat = {
          ...newState.combat,
          currentHp: Math.min(newState.combat.maxHp, newState.combat.currentHp + amount),
        };
        addLog(`Healed for ${amount} HP.`, 'magic');
      }

      // Buffs / debuffs
      if (spell.effect) {
        const effect = {
          id: `eff_${Date.now()}_${Math.random()}`,
          name: spell.name,
          type: spell.effect.type,
          value: spell.effect.value,
          expiresAt: now + spell.effect.duration * 1000,
        };

        if (spell.target === 'PLAYER') {
          newState.activeEffects = [
            ...newState.activeEffects.filter((e) => e.type !== spell.effect!.type),
            effect,
          ];
          addLog(`Applied ${spell.name} buff!`, 'magic');
        } else if (spell.target === 'ENEMY') {
          if (isInCombat && newState.combat.enemy) {
            const existing = newState.combat.enemy.activeDebuffs || [];
            const newDebuffs = [...existing.filter((d) => d.type !== spell.effect!.type), effect];
            newState.combat = {
              ...newState.combat,
              enemy: { ...newState.combat.enemy, activeDebuffs: newDebuffs },
            };
            addLog(`Applied ${spell.name} to enemy!`, 'magic');
          } else {
            addLog('No enemy to debuff!', 'error');
          }
        }
      }

      return newState;
    });

    gainXp(SkillType.MAGIC, spell.xpReward);
  };

  // ---- Inventory & equipment ----

  const consumeItem: ActionBag['consumeItem'] = (itemId) => {
    const item = ITEMS[itemId];
    setGameState((prev) => {
      if ((prev.inventory[itemId] || 0) <= 0) return prev;
      const newCombat = { ...prev.combat };
      const newMana = { ...prev.mana };
      const newEffects = [...prev.activeEffects];

      if (item.stats?.heal) {
        newCombat.currentHp = Math.min(newCombat.maxHp, newCombat.currentHp + item.stats.heal);
        addLog(`Healed for ${item.stats.heal} HP.`, 'info');
      }
      if (item.stats?.manaRestore) {
        newMana.current = Math.min(newMana.max, newMana.current + item.stats.manaRestore);
        addLog(`Restored ${item.stats.manaRestore} Mana.`, 'magic');
      }
      // Potion buffs. Hardcoded for now — these belong in data/items.ts as
      // a "consumable buff" definition if/when the list grows.
      const POTION_BUFFS: Record<string, { name: string; type: EffectType; value: number; durationMs: number; msg: string }> = {
        swiftness_potion: { name: 'Swiftness', type: EffectType.SPEED_MULT, value: 1.5, durationMs: 120_000, msg: 'Speed boosted!' },
        wisdom_potion: { name: 'Wisdom', type: EffectType.XP_MULT, value: 1.5, durationMs: 120_000, msg: 'XP Gain boosted!' },
        strength_potion: { name: 'Strength', type: EffectType.COMBAT_POWER, value: 5, durationMs: 120_000, msg: 'Strength boosted!' },
        defense_potion: { name: 'Iron Skin', type: EffectType.DEFENSE_BONUS, value: 10, durationMs: 120_000, msg: 'Defense boosted!' },
      };
      const buff = POTION_BUFFS[itemId];
      if (buff) {
        newEffects.push({
          id: `buff_${Date.now()}`,
          name: buff.name,
          type: buff.type,
          value: buff.value,
          expiresAt: Date.now() + buff.durationMs,
        });
        addLog(buff.msg, 'magic');
      }

      return {
        ...prev,
        inventory: { ...prev.inventory, [itemId]: prev.inventory[itemId] - 1 },
        combat: newCombat,
        mana: newMana,
        activeEffects: newEffects,
      };
    });
  };

  const equipItem: ActionBag['equipItem'] = (itemId) => {
    const item = ITEMS[itemId];
    if (!item.slot) return;

    setGameState((prev) => {
      let targetSlot = item.slot!;
      if (item.slot === SlotType.RING_1) {
        if (!prev.equipment[SlotType.RING_1]) targetSlot = SlotType.RING_1;
        else if (!prev.equipment[SlotType.RING_2]) targetSlot = SlotType.RING_2;
        else targetSlot = SlotType.RING_1;
      }

      const currentEquipped = prev.equipment[targetSlot];
      const newInventory = { ...prev.inventory };

      if (newInventory[itemId] > 0) {
        newInventory[itemId]--;
        if (newInventory[itemId] === 0) delete newInventory[itemId];
      } else return prev;

      if (currentEquipped) {
        newInventory[currentEquipped] = (newInventory[currentEquipped] || 0) + 1;
      }

      return { ...prev, equipment: { ...prev.equipment, [targetSlot]: itemId }, inventory: newInventory };
    });
  };

  // ---- Economy ----

  const buyItem: ActionBag['buyItem'] = (itemId, count) => {
    setGameState((prev) => {
      const item = ITEMS[itemId];
      if (!item) return prev;

      let price = Math.ceil(item.value * 2); // Base markup
      if (prev.marketTrends && prev.marketTrends[itemId]) {
        price = Math.ceil(price * prev.marketTrends[itemId]);
      }
      const totalCost = price * count;

      if (prev.gold < totalCost) {
        addLog('Not enough gold!', 'error');
        return prev;
      }
      const stats = getPlayerStats(prev);
      const currentSlots = Object.keys(prev.inventory).length;
      if (!prev.inventory[itemId] && currentSlots >= stats.inventorySlots) {
        addLog('Inventory full!', 'error');
        return prev;
      }
      addLog(`Bought ${count} ${item.name} for ${totalCost}g`);

      return {
        ...prev,
        gold: prev.gold - totalCost,
        inventory: { ...prev.inventory, [itemId]: (prev.inventory[itemId] || 0) + count },
      };
    });
  };

  const sellItem: ActionBag['sellItem'] = (itemId) => {
    setGameState((prev) => {
      if ((prev.inventory[itemId] || 0) <= 0) return prev;
      let price = ITEMS[itemId].value;
      if (prev.marketTrends && prev.marketTrends[itemId]) {
        price = Math.floor(price * prev.marketTrends[itemId]);
      }
      // Trader guild rank bonus
      if (prev.guilds['traders']) {
        const guildDef = GUILDS['traders'];
        const membership = prev.guilds['traders'];
        let bonus = 0;
        guildDef.ranks.forEach((r) => {
          if (membership.reputation >= r.reqRep) bonus = r.bonus;
        });
        price = Math.floor(price * (1 + bonus));
      }
      return {
        ...prev,
        gold: prev.gold + price,
        inventory: { ...prev.inventory, [itemId]: prev.inventory[itemId] - 1 },
      };
    });
  };

  // ---- Guilds & quests ----

  const joinGuild: ActionBag['joinGuild'] = (guildId) => {
    const guildDef = GUILDS[guildId];
    if (!guildDef) return;

    setGameState((prev) => {
      if (prev.guilds[guildId]) {
        addLog('Already a member.', 'error');
        return prev;
      }
      const req = guildDef.requirements;
      if (req.level && getTotalLevel(prev) < req.level) {
        if (req.skill && prev.skills[req.skill].level < req.level) {
          addLog(`Need ${req.skill} level ${req.level} to join!`, 'error');
          return prev;
        }
      }
      if (req.gold && prev.gold < req.gold) {
        addLog(`Need ${req.gold} gold to join!`, 'error');
        return prev;
      }
      addLog(`Joined ${guildDef.name}!`, 'gain');
      return {
        ...prev,
        gold: req.gold ? prev.gold - req.gold : prev.gold,
        guilds: {
          ...prev.guilds,
          [guildId]: { reputation: 0, joinedTime: Date.now() },
        },
      };
    });
  };

  const startGuildTask: ActionBag['startGuildTask'] = (guildId, task) => {
    setGameState((prev) => ({
      ...prev,
      activeTask: { type: 'GUILD', id: `${guildId}__${task.id}`, startTime: Date.now() },
    }));
    addLog(`Started guild task: ${task.description}`);
  };

  const acceptQuest: ActionBag['acceptQuest'] = (quest) => {
    setGameState((prev) => ({ ...prev, quest }));
    addLog('Accepted new quest!');
  };

  const upgradeBaseCamp: ActionBag['upgradeBaseCamp'] = () => {
    setGameState((prev) => {
      const nextLevel = prev.baseCampLevel + 1;
      if (nextLevel >= BASE_CAMP_UPGRADES.length) return prev;

      const upgrade = BASE_CAMP_UPGRADES[nextLevel];
      const totalLevel = getTotalLevel(prev);
      if (totalLevel < upgrade.reqTotalLevel) {
        addLog(`Need Total Level ${upgrade.reqTotalLevel} to upgrade!`, 'error');
        return prev;
      }
      const canAfford = upgrade.cost.every((c) => (prev.inventory[c.itemId] || 0) >= c.count);
      if (!canAfford) {
        addLog('Missing required materials for upgrade!', 'error');
        return prev;
      }
      const newInventory = { ...prev.inventory };
      upgrade.cost.forEach((c) => {
        newInventory[c.itemId] -= c.count;
        if (newInventory[c.itemId] <= 0) delete newInventory[c.itemId];
      });
      addLog(`Base Camp upgraded to ${upgrade.name}!`);
      return { ...prev, baseCampLevel: nextLevel, inventory: newInventory };
    });
  };

  return {
    gainXp,
    addItem,
    startGathering,
    startThieving,
    startTraining,
    startPaidTraining,
    startCombat,
    startExploration,
    startResting,
    stopAction,
    craftItem,
    castSpell,
    consumeItem,
    equipItem,
    enchantItem,
    buyItem,
    sellItem,
    joinGuild,
    startGuildTask,
    acceptQuest,
    upgradeBaseCamp,
  };
}

// ---- Pure helpers (exported for testing) ----

/**
 * Resolve which dungeon floor the player should enter.
 * Pure function: given the current state and a requested floor (if any),
 * return the floor to use. Defaults to the currently-stored floor.
 */
export function resolveCombatFloor(prev: GameState, requested?: number): number {
  return requested && requested > 0 ? requested : prev.combat.dungeonLevel;
}

/**
 * Pick a random gathering node the player can actually use, for
 * exploration events. Returns null if the player has no eligible skills/nodes.
 */
export function getRandomGatheringNode(
  state: GameState,
): { node: GatheringNodeDef; skill: SkillType } | null {
  const valid: { node: GatheringNodeDef; skill: SkillType }[] = [];
  const gatherSkills = [
    SkillType.WOODCUTTING,
    SkillType.MINING,
    SkillType.GATHERING,
    SkillType.FARMING,
    SkillType.HUNTING,
  ];

  gatherSkills.forEach((skill) => {
    const nodes = GATHERING_NODES[skill];
    const playerLevel = state.skills[skill].level;
    nodes.forEach((node) => {
      if (playerLevel >= node.levelReq) {
        valid.push({ node, skill });
      }
    });
  });

  if (valid.length === 0) return null;
  return valid[Math.floor(Math.random() * valid.length)];
}
