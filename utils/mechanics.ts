
import { GameState, EffectType, SkillType, SlotType } from '../types';
import { ITEMS, GATHERING_NODES, RECIPES, GUILDS, XP_TABLE, ENCHANTMENTS } from '../constants';

export const getEffectMultiplier = (activeEffects: GameState['activeEffects'], type: EffectType) => {
  let mult = 1;
  let add = 0;
  activeEffects.forEach(eff => {
    if (eff.type === type) {
      if (type === EffectType.COMBAT_POWER || type === EffectType.DEFENSE_BONUS) add += eff.value;
      else mult *= eff.value;
    }
  });
  return { mult, add };
};

export const getPlayerStats = (gameState: GameState) => {
  let power = 1; // Base power
  let defense = 0;
  let inventorySlots = 20; // Base inventory size
  let attackSpeed = 1.0; // Base Attacks per second
  
  // Equipment stats
  Object.entries(gameState.equipment).forEach(([slot, rawItemId]) => {
    const itemId = rawItemId as string;
    if (itemId && ITEMS[itemId]?.stats) {
      power += ITEMS[itemId].stats?.power || 0;
      defense += ITEMS[itemId].stats?.defense || 0;
      inventorySlots += ITEMS[itemId].stats?.inventorySlots || 0;
      
      if (ITEMS[itemId].stats?.speed) {
          if (slot === SlotType.MAIN_HAND) {
              attackSpeed = ITEMS[itemId].stats!.speed!;
          } else {
              attackSpeed *= ITEMS[itemId].stats!.speed!;
          }
      }
    }
  });

  // Enchantment stats
  if (gameState.enchantments) {
      Object.entries(gameState.enchantments).forEach(([, enchId]) => {
          if (enchId) {
             const ench = ENCHANTMENTS.find(e => e.id === enchId);
             if (ench && ench.stats) {
                 power += ench.stats.power || 0;
                 defense += ench.stats.defense || 0;
                 if (ench.stats.speed) attackSpeed *= ench.stats.speed;
                 if (ench.stats.inventorySlots) inventorySlots += ench.stats.inventorySlots;
             }
          }
      });
  }

  // Guild Passive
  const battleMembership = gameState.guilds['battle'];
  if (battleMembership) {
      const guildDef = GUILDS['battle'];
      if (guildDef) {
        let bonus = 0;
        guildDef.ranks.forEach(r => { if (battleMembership.reputation >= r.reqRep) bonus = r.bonus; });
        power = Math.floor(power * (1 + bonus));
      }
  }

  // Magic Buffs - Power
  const buffPower = getEffectMultiplier(gameState.activeEffects, EffectType.COMBAT_POWER);
  power += buffPower.add;

  // Magic Buffs - Defense
  const buffDef = getEffectMultiplier(gameState.activeEffects, EffectType.DEFENSE_BONUS);
  defense += buffDef.add;

  // Magic Buffs - Speed
  const buffSpeed = getEffectMultiplier(gameState.activeEffects, EffectType.SPEED_MULT); // Used for gathering
  const buffAtkSpeed = getEffectMultiplier(gameState.activeEffects, EffectType.ATTACK_SPEED); // Specific combat
  
  attackSpeed *= buffSpeed.mult;
  attackSpeed *= buffAtkSpeed.mult;

  return { power, defense, inventorySlots, attackSpeed };
};

export const getXpRequired = (level: number) => XP_TABLE(level + 1);

export const getTotalLevel = (gameState: GameState) => {
  // Total level is the sum of all skill levels minus the base level (1) for each skill.
  // This ensures a fresh character starts at Total Level 0.
  return Object.values(gameState.skills).reduce((acc, skill) => acc + Math.max(0, skill.level - 1), 0);
};

/**
 * Scans player skills to find all items they are currently capable of gathering or crafting.
 */
export const getObtainableItems = (gameState: GameState): string[] => {
  const possibleItems = new Set<string>();

  // 1. Gathering Nodes
  Object.entries(GATHERING_NODES).forEach(([skill, nodes]) => {
    if (skill in gameState.skills) {
        const playerLevel = gameState.skills[skill as SkillType].level;
        nodes.forEach(node => {
            if (playerLevel >= node.levelReq) {
                possibleItems.add(node.item);
            }
        });
    }
  });

  // 2. Recipes
  RECIPES.forEach(recipe => {
    const playerLevel = gameState.skills[recipe.skill].level;
    if (playerLevel >= recipe.levelReq) {
      possibleItems.add(recipe.output.itemId);
    }
  });

  // 3. Basic Mob Drops
  possibleItems.add('wheat'); 
  possibleItems.add('herb_green');

  return Array.from(possibleItems);
};
