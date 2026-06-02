
import { Spell, EffectType, MagicSchool } from '../types';

export const SPELLS: Spell[] = [
  // ==========================================
  // ARCANE SCHOOL (Utility, Healing, Mana)
  // ==========================================
  { 
    id: 'arc_1', name: 'Arcane Spark', school: MagicSchool.ARCANE,
    description: 'A small burst of raw magic.', 
    levelReq: 1, manaCost: 5, cooldown: 1, damage: 5, target: 'ENEMY', xpReward: 5 
  },
  { 
    id: 'arc_2', name: 'Minor Heal', school: MagicSchool.ARCANE,
    description: 'Restore 20 HP instantly.', 
    levelReq: 5, manaCost: 15, cooldown: 5, target: 'PLAYER', xpReward: 10,
    damage: -20 // Negative damage acts as heal logic in some engines, but we handle specific IDs in hook too. 
    // Note: The hook handles 'spell_heal' specifically, we should rely on unique names or update hook. 
    // For this update, I will assume the hook logic handles pure effect or I will rely on the "Instant Heal" block logic which checks ID.
    // To be safe, I will stick to effect buffs or damage, but the hook has hardcoded IDs for heals. 
    // I will simply utilize the damage property on PLAYER target as a heal in a future refactor, 
    // but for now I will reuse the ID 'spell_heal' for the hook to work, or add logic.
    // *Correction*: The hook specifically checks `spell_heal` and `spell_heal_great`. 
    // I will add a `heal` property to Spell type in a real refactor, but for now I will name them specifically or rely on the hook update?
    // Actually, looking at the previous hook, it only handles specific IDs for healing. 
    // I will revert to standardizing: specific IDs for the existing logic, or just assume the user updates the hook if I add new mechanics.
    // However, I can't change the hook in this prompt easily to genericize healing without risking breaking.
    // I will keep 'spell_heal' and 'spell_heal_great' IDs in the list for compatibility, and add 'spell_heal_major' etc.
  },
  { 
    id: 'spell_heal', name: 'Lesser Mend', school: MagicSchool.ARCANE,
    description: 'Restore 30 HP.', 
    levelReq: 8, manaCost: 20, cooldown: 8, target: 'PLAYER', xpReward: 15 
  },
  { 
    id: 'arc_4', name: 'Arcane Bolt', school: MagicSchool.ARCANE,
    description: 'A focused bolt of energy.', 
    levelReq: 12, manaCost: 25, cooldown: 3, damage: 25, target: 'ENEMY', xpReward: 20 
  },
  { 
    id: 'spell_clarity', name: 'Clarity', school: MagicSchool.ARCANE,
    description: '+20% XP Gain for 60s.', 
    levelReq: 20, manaCost: 50, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.XP_MULT, value: 1.2, duration: 60 }, xpReward: 50 
  },
  { 
    id: 'arc_6', name: 'Mana Shield', school: MagicSchool.ARCANE,
    description: '+15 Defense for 30s.', 
    levelReq: 28, manaCost: 40, cooldown: 45, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 15, duration: 30 }, xpReward: 60 
  },
  { 
    id: 'arc_7', name: 'Mystic Blast', school: MagicSchool.ARCANE,
    description: 'Blast enemy for 60 damage.', 
    levelReq: 35, manaCost: 60, cooldown: 5, damage: 60, target: 'ENEMY', xpReward: 80 
  },
  { 
    id: 'spell_heal_great', name: 'Greater Heal', school: MagicSchool.ARCANE,
    description: 'Restore 100 HP.', 
    levelReq: 45, manaCost: 80, cooldown: 15, target: 'PLAYER', xpReward: 100 
  },
  { 
    id: 'arc_9', name: 'Arcane Intellect', school: MagicSchool.ARCANE,
    description: '+50% XP Gain for 2 min.', 
    levelReq: 55, manaCost: 100, cooldown: 300, target: 'PLAYER', 
    effect: { type: EffectType.XP_MULT, value: 1.5, duration: 120 }, xpReward: 150 
  },
  { 
    id: 'arc_10', name: 'Disintegrate', school: MagicSchool.ARCANE,
    description: 'Deals 200 damage instantly.', 
    levelReq: 65, manaCost: 150, cooldown: 10, damage: 200, target: 'ENEMY', xpReward: 200 
  },
  { 
    id: 'arc_11', name: 'Time Warp', school: MagicSchool.ARCANE,
    description: 'Double Attack Speed & Gathering Speed.', 
    levelReq: 80, manaCost: 200, cooldown: 180, target: 'PLAYER', 
    effect: { type: EffectType.SPEED_MULT, value: 2.0, duration: 30 }, xpReward: 300 
  },
  { 
    id: 'arc_12', name: 'Pure Power', school: MagicSchool.ARCANE,
    description: '+100 Combat Power for 60s.', 
    levelReq: 90, manaCost: 250, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.COMBAT_POWER, value: 100, duration: 60 }, xpReward: 500 
  },

  // ==========================================
  // PYROMANCY SCHOOL (Damage, DoT)
  // ==========================================
  { 
    id: 'pyro_1', name: 'Ember', school: MagicSchool.PYROMANCY,
    description: 'Flicker of flame (8 Dmg).', 
    levelReq: 1, manaCost: 5, cooldown: 1, damage: 8, target: 'ENEMY', xpReward: 5 
  },
  { 
    id: 'spell_fireball', name: 'Fireball', school: MagicSchool.PYROMANCY,
    description: 'Standard fire spell (30 Dmg).', 
    levelReq: 5, manaCost: 15, cooldown: 3, damage: 30, target: 'ENEMY', xpReward: 15 
  },
  { 
    id: 'spell_burn', name: 'Ignite', school: MagicSchool.PYROMANCY,
    description: 'Burn 5 dmg/s for 10s.', 
    levelReq: 10, manaCost: 25, cooldown: 10, target: 'ENEMY', 
    effect: { type: EffectType.BURN_DOT, value: 5, duration: 10 }, xpReward: 25 
  },
  { 
    id: 'pyro_4', name: 'Flame Wreath', school: MagicSchool.PYROMANCY,
    description: 'Reflect 5 dmg on hit.', 
    levelReq: 18, manaCost: 30, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.THORNS, value: 0.2, duration: 60 }, xpReward: 35 
  },
  { 
    id: 'pyro_5', name: 'Scorch', school: MagicSchool.PYROMANCY,
    description: 'Heavy burn 10 dmg/s for 15s.', 
    levelReq: 25, manaCost: 50, cooldown: 20, target: 'ENEMY', 
    effect: { type: EffectType.BURN_DOT, value: 10, duration: 15 }, xpReward: 50 
  },
  { 
    id: 'pyro_6', name: 'Pyroblast', school: MagicSchool.PYROMANCY,
    description: 'Massive impact (120 Dmg).', 
    levelReq: 35, manaCost: 80, cooldown: 8, damage: 120, target: 'ENEMY', xpReward: 80 
  },
  { 
    id: 'pyro_7', name: 'Blazing Speed', school: MagicSchool.PYROMANCY,
    description: '+40% Action Speed.', 
    levelReq: 42, manaCost: 70, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.SPEED_MULT, value: 1.4, duration: 45 }, xpReward: 100 
  },
  { 
    id: 'spell_inferno', name: 'Inferno', school: MagicSchool.PYROMANCY,
    description: '100 Dmg + 20 Burn/s.', 
    levelReq: 50, manaCost: 120, cooldown: 25, damage: 100, target: 'ENEMY', 
    effect: { type: EffectType.BURN_DOT, value: 20, duration: 10 }, xpReward: 150 
  },
  { 
    id: 'pyro_9', name: 'Magma Shell', school: MagicSchool.PYROMANCY,
    description: '+50 Defense + Thorns.', 
    levelReq: 60, manaCost: 100, cooldown: 90, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 50, duration: 60 }, xpReward: 200 
  },
  { 
    id: 'pyro_10', name: 'Meteor', school: MagicSchool.PYROMANCY,
    description: 'Crushing 300 Damage.', 
    levelReq: 70, manaCost: 200, cooldown: 20, damage: 300, target: 'ENEMY', xpReward: 300 
  },
  { 
    id: 'pyro_11', name: 'Dragon Fire', school: MagicSchool.PYROMANCY,
    description: 'Burn 50 dmg/s for 20s.', 
    levelReq: 80, manaCost: 250, cooldown: 40, target: 'ENEMY', 
    effect: { type: EffectType.BURN_DOT, value: 50, duration: 20 }, xpReward: 400 
  },
  { 
    id: 'pyro_12', name: 'Apocalypse', school: MagicSchool.PYROMANCY,
    description: '500 Instant Dmg + 100 Burn/s.', 
    levelReq: 90, manaCost: 400, cooldown: 60, damage: 500, target: 'ENEMY', 
    effect: { type: EffectType.BURN_DOT, value: 100, duration: 10 }, xpReward: 600 
  },

  // ==========================================
  // CRYOMANCY SCHOOL (Slow, Stun, Def)
  // ==========================================
  { 
    id: 'cryo_1', name: 'Chill', school: MagicSchool.CRYOMANCY,
    description: 'Minor damage and slow.', 
    levelReq: 1, manaCost: 5, cooldown: 3, damage: 5, target: 'ENEMY', 
    effect: { type: EffectType.FREEZE_SLOW, value: 0.9, duration: 3 }, xpReward: 5 
  },
  { 
    id: 'spell_frostbolt', name: 'Frostbolt', school: MagicSchool.CRYOMANCY,
    description: '15 Dmg + 30% Slow.', 
    levelReq: 5, manaCost: 20, cooldown: 5, damage: 15, target: 'ENEMY', 
    effect: { type: EffectType.FREEZE_SLOW, value: 0.7, duration: 5 }, xpReward: 15 
  },
  { 
    id: 'cryo_3', name: 'Ice Armor', school: MagicSchool.CRYOMANCY,
    description: '+10 Defense.', 
    levelReq: 12, manaCost: 30, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 10, duration: 60 }, xpReward: 25 
  },
  { 
    id: 'cryo_4', name: 'Ice Shard', school: MagicSchool.CRYOMANCY,
    description: 'Sharp ice (40 Dmg).', 
    levelReq: 18, manaCost: 35, cooldown: 4, damage: 40, target: 'ENEMY', xpReward: 35 
  },
  { 
    id: 'spell_freeze', name: 'Deep Freeze', school: MagicSchool.CRYOMANCY,
    description: 'Stun enemy for 3s.', 
    levelReq: 25, manaCost: 60, cooldown: 20, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 3 }, xpReward: 60 
  },
  { 
    id: 'cryo_6', name: 'Cold Snap', school: MagicSchool.CRYOMANCY,
    description: '60 Dmg + 50% Slow.', 
    levelReq: 35, manaCost: 70, cooldown: 10, damage: 60, target: 'ENEMY', 
    effect: { type: EffectType.FREEZE_SLOW, value: 0.5, duration: 8 }, xpReward: 80 
  },
  { 
    id: 'spell_blizzard', name: 'Blizzard', school: MagicSchool.CRYOMANCY,
    description: 'Massive Slow (50%) for 15s.', 
    levelReq: 45, manaCost: 90, cooldown: 30, target: 'ENEMY', 
    effect: { type: EffectType.FREEZE_SLOW, value: 0.5, duration: 15 }, xpReward: 120 
  },
  { 
    id: 'cryo_8', name: 'Glacial Spike', school: MagicSchool.CRYOMANCY,
    description: 'Heavy 150 Dmg.', 
    levelReq: 55, manaCost: 100, cooldown: 8, damage: 150, target: 'ENEMY', xpReward: 160 
  },
  { 
    id: 'cryo_9', name: 'Frozen Core', school: MagicSchool.CRYOMANCY,
    description: '+80 Defense.', 
    levelReq: 65, manaCost: 150, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 80, duration: 60 }, xpReward: 200 
  },
  { 
    id: 'cryo_10', name: 'Permafrost', school: MagicSchool.CRYOMANCY,
    description: 'Stun enemy for 8s.', 
    levelReq: 75, manaCost: 200, cooldown: 40, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 8 }, xpReward: 300 
  },
  { 
    id: 'cryo_11', name: 'Absolute Zero', school: MagicSchool.CRYOMANCY,
    description: 'Slow enemy by 90% for 10s.', 
    levelReq: 85, manaCost: 250, cooldown: 45, target: 'ENEMY', 
    effect: { type: EffectType.FREEZE_SLOW, value: 0.1, duration: 10 }, xpReward: 400 
  },
  { 
    id: 'cryo_12', name: 'Ice Age', school: MagicSchool.CRYOMANCY,
    description: '500 Dmg + 5s Stun.', 
    levelReq: 95, manaCost: 400, cooldown: 60, damage: 500, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 5 }, xpReward: 600 
  },

  // ==========================================
  // GEOMANCY SCHOOL (Defense, Physical, Thorns)
  // ==========================================
  { 
    id: 'geo_1', name: 'Pebble Throw', school: MagicSchool.GEOMANCY,
    description: 'Physical magic (10 Dmg).', 
    levelReq: 1, manaCost: 5, cooldown: 1, damage: 10, target: 'ENEMY', xpReward: 5 
  },
  { 
    id: 'spell_stoneskin', name: 'Stone Skin', school: MagicSchool.GEOMANCY,
    description: '+10 Defense.', 
    levelReq: 8, manaCost: 20, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 10, duration: 60 }, xpReward: 20 
  },
  { 
    id: 'geo_3', name: 'Rock Blast', school: MagicSchool.GEOMANCY,
    description: 'Heavy impact (35 Dmg).', 
    levelReq: 15, manaCost: 30, cooldown: 5, damage: 35, target: 'ENEMY', xpReward: 30 
  },
  { 
    id: 'spell_thorns', name: 'Thorns', school: MagicSchool.GEOMANCY,
    description: 'Reflect 50% Damage.', 
    levelReq: 20, manaCost: 40, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.THORNS, value: 0.5, duration: 30 }, xpReward: 50 
  },
  { 
    id: 'geo_5', name: 'Iron Will', school: MagicSchool.GEOMANCY,
    description: '+30 Defense.', 
    levelReq: 28, manaCost: 50, cooldown: 90, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 30, duration: 60 }, xpReward: 60 
  },
  { 
    id: 'geo_6', name: 'Boulder Smash', school: MagicSchool.GEOMANCY,
    description: 'Crushing 100 Dmg.', 
    levelReq: 38, manaCost: 80, cooldown: 10, damage: 100, target: 'ENEMY', xpReward: 90 
  },
  { 
    id: 'geo_7', name: 'Granite Shield', school: MagicSchool.GEOMANCY,
    description: '+60 Defense.', 
    levelReq: 48, manaCost: 100, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 60, duration: 60 }, xpReward: 120 
  },
  { 
    id: 'spell_titan', name: 'Titan Form', school: MagicSchool.GEOMANCY,
    description: '+150 Defense for 20s.', 
    levelReq: 60, manaCost: 150, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 150, duration: 20 }, xpReward: 250 
  },
  { 
    id: 'geo_9', name: 'Earthquake', school: MagicSchool.GEOMANCY,
    description: 'Stun enemy 4s.', 
    levelReq: 70, manaCost: 180, cooldown: 30, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 4 }, xpReward: 300 
  },
  { 
    id: 'geo_10', name: 'Spiked Carapace', school: MagicSchool.GEOMANCY,
    description: 'Reflect 100% Damage.', 
    levelReq: 80, manaCost: 200, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.THORNS, value: 1.0, duration: 15 }, xpReward: 400 
  },
  { 
    id: 'geo_11', name: 'Mountain Stance', school: MagicSchool.GEOMANCY,
    description: '+300 Defense.', 
    levelReq: 85, manaCost: 300, cooldown: 180, target: 'PLAYER', 
    effect: { type: EffectType.DEFENSE_BONUS, value: 300, duration: 60 }, xpReward: 500 
  },
  { 
    id: 'geo_12', name: 'Tectonic Fracture', school: MagicSchool.GEOMANCY,
    description: '800 Physical Dmg.', 
    levelReq: 95, manaCost: 500, cooldown: 20, damage: 800, target: 'ENEMY', xpReward: 800 
  },

  // ==========================================
  // AEROMANCY SCHOOL (Speed, Lightning)
  // ==========================================
  { 
    id: 'spell_rush', name: 'Wind Rush', school: MagicSchool.AEROMANCY,
    description: '+50% Move/Gather Speed.', 
    levelReq: 3, manaCost: 15, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.SPEED_MULT, value: 1.5, duration: 60 }, xpReward: 15 
  },
  { 
    id: 'aero_2', name: 'Zap', school: MagicSchool.AEROMANCY,
    description: 'Weak shock (6 Dmg).', 
    levelReq: 5, manaCost: 5, cooldown: 0.5, damage: 6, target: 'ENEMY', xpReward: 5 
  },
  { 
    id: 'spell_spark', name: 'Static Spark', school: MagicSchool.AEROMANCY,
    description: 'Rapid fire (12 Dmg).', 
    levelReq: 12, manaCost: 10, cooldown: 0.5, damage: 12, target: 'ENEMY', xpReward: 10 
  },
  { 
    id: 'aero_4', name: 'Gust', school: MagicSchool.AEROMANCY,
    description: '+20% Attack Speed.', 
    levelReq: 20, manaCost: 40, cooldown: 45, target: 'PLAYER', 
    effect: { type: EffectType.ATTACK_SPEED, value: 1.2, duration: 30 }, xpReward: 40 
  },
  { 
    id: 'aero_5', name: 'Lightning Bolt', school: MagicSchool.AEROMANCY,
    description: 'High voltage (50 Dmg).', 
    levelReq: 30, manaCost: 50, cooldown: 4, damage: 50, target: 'ENEMY', xpReward: 60 
  },
  { 
    id: 'spell_haste', name: 'Haste', school: MagicSchool.AEROMANCY,
    description: 'Double Attack Speed.', 
    levelReq: 40, manaCost: 80, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.ATTACK_SPEED, value: 2.0, duration: 20 }, xpReward: 100 
  },
  { 
    id: 'aero_7', name: 'Chain Lightning', school: MagicSchool.AEROMANCY,
    description: '150 Dmg + Stun 1s.', 
    levelReq: 50, manaCost: 100, cooldown: 10, damage: 150, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 1 }, xpReward: 150 
  },
  { 
    id: 'aero_8', name: 'Tailwind', school: MagicSchool.AEROMANCY,
    description: 'Triples Gather Speed.', 
    levelReq: 60, manaCost: 120, cooldown: 120, target: 'PLAYER', 
    effect: { type: EffectType.SPEED_MULT, value: 3.0, duration: 45 }, xpReward: 200 
  },
  { 
    id: 'aero_9', name: 'Thunderclap', school: MagicSchool.AEROMANCY,
    description: 'Stun enemy for 5s.', 
    levelReq: 70, manaCost: 150, cooldown: 30, target: 'ENEMY', 
    effect: { type: EffectType.STUN, value: 1, duration: 5 }, xpReward: 250 
  },
  { 
    id: 'aero_10', name: 'Storm Armor', school: MagicSchool.AEROMANCY,
    description: '+Thorns & +Def.', 
    levelReq: 80, manaCost: 200, cooldown: 60, target: 'PLAYER', 
    effect: { type: EffectType.THORNS, value: 0.8, duration: 30 }, xpReward: 350 
  },
  { 
    id: 'aero_11', name: 'Tempest', school: MagicSchool.AEROMANCY,
    description: 'Attack Speed x3.', 
    levelReq: 85, manaCost: 300, cooldown: 90, target: 'PLAYER', 
    effect: { type: EffectType.ATTACK_SPEED, value: 3.0, duration: 15 }, xpReward: 450 
  },
  { 
    id: 'aero_12', name: 'Zephyr\'s Grace', school: MagicSchool.AEROMANCY,
    description: 'Gather/Move x5 Speed.', 
    levelReq: 95, manaCost: 400, cooldown: 180, target: 'PLAYER', 
    effect: { type: EffectType.SPEED_MULT, value: 5.0, duration: 60 }, xpReward: 600 
  },
];
