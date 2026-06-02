
import { EnemyDef } from '../types';

const BASE_MONSTERS: EnemyDef[] = [
  // TIER 1 (The Vermin Levels)
  { name: 'Sewer Rat', hp: 15, maxHp: 15, attack: 2, attackSpeed: 1.2, exp: 5, gold: 1, loot: 'rat_tail', lootChance: 0.5 },
  { name: 'Cave Bat', hp: 12, maxHp: 12, attack: 3, attackSpeed: 1.5, exp: 6, gold: 1, loot: 'bat_wing', lootChance: 0.5 },
  { name: 'Giant Spider', hp: 20, maxHp: 20, attack: 4, attackSpeed: 1.1, exp: 8, gold: 2, loot: 'spider_leg', lootChance: 0.4 },
  { name: 'Green Slime', hp: 30, maxHp: 30, attack: 2, attackSpeed: 0.8, exp: 10, gold: 3, loot: 'slime_glob', lootChance: 0.6 },
  { name: 'Stag Beetle', hp: 25, maxHp: 25, attack: 5, attackSpeed: 0.9, exp: 9, gold: 2, loot: 'beetle_husk', lootChance: 0.4 },
  { name: 'Viper', hp: 18, maxHp: 18, attack: 6, attackSpeed: 1.3, exp: 11, gold: 2, loot: 'snake_fang', lootChance: 0.3 },
  { name: 'Scorpion', hp: 22, maxHp: 22, attack: 5, attackSpeed: 1.2, exp: 12, gold: 3, loot: 'scorpion_stinger', lootChance: 0.4 },
  { name: 'Giant Wasp', hp: 15, maxHp: 15, attack: 8, attackSpeed: 1.6, exp: 14, gold: 4, loot: 'wasp_wing', lootChance: 0.3 },
  { name: 'Wild Wolf', hp: 35, maxHp: 35, attack: 7, attackSpeed: 1.2, exp: 16, gold: 0, loot: 'wolf_paw', lootChance: 0.4 },
  { name: 'Angry Boar', hp: 40, maxHp: 40, attack: 6, attackSpeed: 1.0, exp: 18, gold: 0, loot: 'boar_tusk', lootChance: 0.5 },

  // TIER 2 (The Humanoid Levels)
  { name: 'Goblin Grunt', hp: 45, maxHp: 45, attack: 8, attackSpeed: 1.0, exp: 20, gold: 5, loot: 'goblin_ear', lootChance: 0.4 },
  { name: 'Kobold Miner', hp: 40, maxHp: 40, attack: 7, attackSpeed: 1.3, exp: 22, gold: 6, loot: 'kobold_candle', lootChance: 0.4 },
  { name: 'Skeleton Warrior', hp: 50, maxHp: 50, attack: 10, attackSpeed: 0.9, exp: 25, gold: 5, loot: 'skeleton_bone', lootChance: 0.5 },
  { name: 'Rotting Zombie', hp: 60, maxHp: 60, attack: 8, attackSpeed: 0.7, exp: 28, gold: 7, loot: 'zombie_flesh', lootChance: 0.5 },
  { name: 'Highwayman', hp: 55, maxHp: 55, attack: 12, attackSpeed: 1.1, exp: 30, gold: 15, loot: 'bandit_mask', lootChance: 0.4 },
  { name: 'Fire Imp', hp: 30, maxHp: 30, attack: 15, attackSpeed: 1.5, exp: 32, gold: 8, loot: 'imp_horn', lootChance: 0.3 },
  { name: 'Mud Crab', hp: 70, maxHp: 70, attack: 9, attackSpeed: 0.8, exp: 35, gold: 4, loot: 'crab_claw', lootChance: 0.5 },
  { name: 'Giant Toad', hp: 65, maxHp: 65, attack: 10, attackSpeed: 0.9, exp: 38, gold: 5, loot: 'frog_slime', lootChance: 0.4 },
  { name: 'Lost Ghost', hp: 40, maxHp: 40, attack: 14, attackSpeed: 1.0, exp: 40, gold: 10, loot: 'ghost_residue', lootChance: 0.4 },
  { name: 'Guild Thief', hp: 50, maxHp: 50, attack: 18, attackSpeed: 1.4, exp: 45, gold: 25, loot: 'thief_tools', lootChance: 0.3 },

  // TIER 3 (Intermediate Threats)
  { name: 'Orc Warrior', hp: 90, maxHp: 90, attack: 20, attackSpeed: 0.9, exp: 50, gold: 15, loot: 'orc_tooth', lootChance: 0.4 },
  { name: 'Hobgoblin', hp: 100, maxHp: 100, attack: 22, attackSpeed: 1.0, exp: 55, gold: 18, loot: 'hobgoblin_plate', lootChance: 0.3 },
  { name: 'Crypt Ghoul', hp: 85, maxHp: 85, attack: 25, attackSpeed: 1.2, exp: 60, gold: 12, loot: 'ghoul_tongue', lootChance: 0.4 },
  { name: 'Harpy', hp: 70, maxHp: 70, attack: 28, attackSpeed: 1.4, exp: 65, gold: 15, loot: 'harpy_feather', lootChance: 0.4 },
  { name: 'Stone Gargoyle', hp: 120, maxHp: 120, attack: 18, attackSpeed: 0.8, exp: 70, gold: 20, loot: 'gargoyle_shard', lootChance: 0.5 },
  { name: 'Clay Golem', hp: 150, maxHp: 150, attack: 30, attackSpeed: 0.6, exp: 75, gold: 25, loot: 'golem_clay', lootChance: 0.5 },
  { name: 'Dire Worg', hp: 110, maxHp: 110, attack: 26, attackSpeed: 1.3, exp: 80, gold: 5, loot: 'worg_fur', lootChance: 0.4 },
  { name: 'Shadow Stalker', hp: 60, maxHp: 60, attack: 40, attackSpeed: 1.5, exp: 85, gold: 30, loot: 'shadow_essence', lootChance: 0.3 },
  { name: 'Gnoll Hunter', hp: 95, maxHp: 95, attack: 24, attackSpeed: 1.1, exp: 90, gold: 16, loot: 'gnoll_spear', lootChance: 0.4 },
  { name: 'Lizardman', hp: 105, maxHp: 105, attack: 22, attackSpeed: 1.0, exp: 95, gold: 14, loot: 'lizardman_scale', lootChance: 0.4 },

  // TIER 4 (Magical & Monstrous)
  { name: 'Swamp Witch', hp: 100, maxHp: 100, attack: 45, attackSpeed: 0.8, exp: 110, gold: 40, loot: 'witch_beads', lootChance: 0.3 },
  { name: 'Dark Mage', hp: 90, maxHp: 90, attack: 55, attackSpeed: 0.9, exp: 120, gold: 50, loot: 'mage_scroll', lootChance: 0.3 },
  { name: 'Cave Troll', hp: 200, maxHp: 200, attack: 40, attackSpeed: 0.6, exp: 130, gold: 35, loot: 'troll_wart', lootChance: 0.5 },
  { name: 'Ogre Brute', hp: 250, maxHp: 250, attack: 50, attackSpeed: 0.5, exp: 140, gold: 40, loot: 'ogre_loincloth', lootChance: 0.4 },
  { name: 'Ancient Mummy', hp: 160, maxHp: 160, attack: 35, attackSpeed: 0.8, exp: 150, gold: 60, loot: 'mummy_wrap', lootChance: 0.4 },
  { name: 'Dungeon Wraith', hp: 120, maxHp: 120, attack: 50, attackSpeed: 1.1, exp: 160, gold: 55, loot: 'wraith_dust', lootChance: 0.3 },
  { name: 'Basilisk', hp: 180, maxHp: 180, attack: 45, attackSpeed: 1.0, exp: 170, gold: 45, loot: 'basilisk_eye', lootChance: 0.2 },
  { name: 'Cockatrice', hp: 140, maxHp: 140, attack: 42, attackSpeed: 1.3, exp: 180, gold: 50, loot: 'cockatrice_egg', lootChance: 0.2 },
  { name: 'Young Griffin', hp: 190, maxHp: 190, attack: 48, attackSpeed: 1.2, exp: 190, gold: 55, loot: 'griffin_claw', lootChance: 0.3 },
  { name: 'Earth Elemental', hp: 300, maxHp: 300, attack: 30, attackSpeed: 0.5, exp: 200, gold: 20, loot: 'elemental_core', lootChance: 0.6 },

  // TIER 5 (Mythological Beasts)
  { name: 'Minotaur', hp: 350, maxHp: 350, attack: 60, attackSpeed: 0.7, exp: 220, gold: 60, loot: 'minotaur_horn', lootChance: 0.4 },
  { name: 'Cyclops', hp: 400, maxHp: 400, attack: 70, attackSpeed: 0.5, exp: 240, gold: 65, loot: 'cyclops_toe', lootChance: 0.4 },
  { name: 'Wild Wyvern', hp: 300, maxHp: 300, attack: 65, attackSpeed: 1.1, exp: 260, gold: 80, loot: 'wyvern_bone', lootChance: 0.3 },
  { name: 'Manticore', hp: 320, maxHp: 320, attack: 68, attackSpeed: 1.0, exp: 280, gold: 85, loot: 'manticore_barb', lootChance: 0.3 },
  { name: 'Chimera', hp: 380, maxHp: 380, attack: 72, attackSpeed: 0.9, exp: 300, gold: 90, loot: 'chimera_mane', lootChance: 0.3 },
  { name: 'Medusa', hp: 250, maxHp: 250, attack: 80, attackSpeed: 1.0, exp: 320, gold: 100, loot: 'medusa_scale', lootChance: 0.2 },
  { name: 'Siren', hp: 220, maxHp: 220, attack: 85, attackSpeed: 1.2, exp: 340, gold: 110, loot: 'siren_shell', lootChance: 0.3 },
  { name: 'Banshee', hp: 200, maxHp: 200, attack: 90, attackSpeed: 1.0, exp: 360, gold: 120, loot: 'banshee_tear', lootChance: 0.2 },
  { name: 'Alpha Werewolf', hp: 450, maxHp: 450, attack: 75, attackSpeed: 1.5, exp: 380, gold: 50, loot: 'werewolf_fang', lootChance: 0.4 },
  { name: 'Vampire Lord', hp: 400, maxHp: 400, attack: 85, attackSpeed: 1.3, exp: 400, gold: 150, loot: 'vampire_dust', lootChance: 0.3 },

  // TIER 6 (Elemental & Demonic)
  { name: 'Lesser Demon', hp: 500, maxHp: 500, attack: 90, attackSpeed: 1.0, exp: 450, gold: 100, loot: 'demon_blood', lootChance: 0.4 },
  { name: 'Iron Golem', hp: 800, maxHp: 800, attack: 80, attackSpeed: 0.6, exp: 480, gold: 80, loot: 'iron_golem_scrap', lootChance: 0.5 },
  { name: 'Fire Elemental', hp: 550, maxHp: 550, attack: 100, attackSpeed: 0.9, exp: 500, gold: 50, loot: 'fire_essence', lootChance: 0.5 },
  { name: 'Ice Elemental', hp: 550, maxHp: 550, attack: 100, attackSpeed: 0.9, exp: 500, gold: 50, loot: 'ice_shard', lootChance: 0.5 },
  { name: 'Hill Giant', hp: 1000, maxHp: 1000, attack: 110, attackSpeed: 0.4, exp: 550, gold: 120, loot: 'giant_club', lootChance: 0.4 },
  { name: 'Frost Giant', hp: 1200, maxHp: 1200, attack: 120, attackSpeed: 0.4, exp: 600, gold: 140, loot: 'frost_beard', lootChance: 0.4 },
  { name: 'Ettin', hp: 900, maxHp: 900, attack: 105, attackSpeed: 0.7, exp: 650, gold: 100, loot: 'ettin_skull', lootChance: 0.4 },
  { name: 'Lesser Hydra', hp: 1500, maxHp: 1500, attack: 95, attackSpeed: 1.2, exp: 700, gold: 200, loot: 'hydra_blood', lootChance: 0.3 },
  { name: 'Djinn', hp: 600, maxHp: 600, attack: 130, attackSpeed: 1.1, exp: 750, gold: 300, loot: 'djinn_vapor', lootChance: 0.2 },
  { name: 'Efreet', hp: 600, maxHp: 600, attack: 140, attackSpeed: 1.1, exp: 800, gold: 300, loot: 'efreet_cinder', lootChance: 0.2 },

  // TIER 7 (High Fantasy)
  { name: 'Forest Dragon', hp: 2000, maxHp: 2000, attack: 150, attackSpeed: 0.8, exp: 900, gold: 400, loot: 'dragon_scale_green', lootChance: 0.5 },
  { name: 'Lich', hp: 800, maxHp: 800, attack: 180, attackSpeed: 0.9, exp: 950, gold: 500, loot: 'lich_skull', lootChance: 0.2 },
  { name: 'Beholder', hp: 1000, maxHp: 1000, attack: 160, attackSpeed: 1.0, exp: 1000, gold: 600, loot: 'beholder_stalk', lootChance: 0.3 },
  { name: 'Mind Flayer', hp: 900, maxHp: 900, attack: 170, attackSpeed: 1.1, exp: 1100, gold: 450, loot: 'mind_flayer_brain', lootChance: 0.2 },
  { name: 'Rakshasa', hp: 1200, maxHp: 1200, attack: 150, attackSpeed: 1.3, exp: 1200, gold: 700, loot: 'rakshasa_token', lootChance: 0.3 },
  { name: 'Naga Queen', hp: 1500, maxHp: 1500, attack: 160, attackSpeed: 1.0, exp: 1300, gold: 500, loot: 'naga_pearl', lootChance: 0.3 },
  { name: 'Sphinx', hp: 2500, maxHp: 2500, attack: 140, attackSpeed: 0.8, exp: 1400, gold: 800, loot: 'sphinx_feather', lootChance: 0.1 },
  { name: 'Phoenix', hp: 1500, maxHp: 1500, attack: 200, attackSpeed: 1.0, exp: 1500, gold: 0, loot: 'phoenix_ash', lootChance: 1.0 },
  { name: 'Land Kraken', hp: 3000, maxHp: 3000, attack: 180, attackSpeed: 0.6, exp: 1600, gold: 600, loot: 'kraken_sucker', lootChance: 0.4 },
  { name: 'Flesh Golem', hp: 4000, maxHp: 4000, attack: 120, attackSpeed: 0.5, exp: 1700, gold: 200, loot: 'flesh_golem_bolt', lootChance: 0.4 },

  // TIER 8 (Legendary Threats)
  { name: 'Red Dragon', hp: 5000, maxHp: 5000, attack: 250, attackSpeed: 0.8, exp: 2000, gold: 1000, loot: 'dragon_bone_red', lootChance: 0.5 },
  { name: 'Balrog', hp: 4500, maxHp: 4500, attack: 300, attackSpeed: 0.7, exp: 2200, gold: 800, loot: 'balrog_whip', lootChance: 0.3 },
  { name: 'Stone Titan', hp: 8000, maxHp: 8000, attack: 350, attackSpeed: 0.3, exp: 2500, gold: 500, loot: 'titan_stone', lootChance: 0.4 },
  { name: 'Arch Lich', hp: 2000, maxHp: 2000, attack: 400, attackSpeed: 1.0, exp: 2800, gold: 2000, loot: 'arch_lich_gem', lootChance: 0.2 },
  { name: 'Void Horror', hp: 3500, maxHp: 3500, attack: 320, attackSpeed: 1.2, exp: 3000, gold: 0, loot: 'void_goop', lootChance: 0.5 },
  { name: 'Abomination', hp: 6000, maxHp: 6000, attack: 280, attackSpeed: 0.5, exp: 3200, gold: 400, loot: 'abom_sludge', lootChance: 0.5 },
  { name: 'Doom Knight', hp: 3000, maxHp: 3000, attack: 300, attackSpeed: 1.0, exp: 3500, gold: 1000, loot: 'doom_helm', lootChance: 0.2 },
  { name: 'Dreadlord', hp: 2500, maxHp: 2500, attack: 350, attackSpeed: 1.2, exp: 3800, gold: 1500, loot: 'dread_sigil', lootChance: 0.2 },
  { name: 'Storm Giant', hp: 7000, maxHp: 7000, attack: 400, attackSpeed: 0.4, exp: 4000, gold: 1200, loot: 'storm_core', lootChance: 0.3 },
  { name: 'Void Walker', hp: 4000, maxHp: 4000, attack: 450, attackSpeed: 1.0, exp: 4500, gold: 800, loot: 'void_matter', lootChance: 0.3 },

  // TIER 9 (Cosmic Horrors)
  { name: 'Ancient Dragon', hp: 10000, maxHp: 10000, attack: 500, attackSpeed: 0.7, exp: 5000, gold: 3000, loot: 'ancient_heart', lootChance: 0.5 },
  { name: 'Star Spawn', hp: 6000, maxHp: 6000, attack: 600, attackSpeed: 1.0, exp: 5500, gold: 0, loot: 'star_dust', lootChance: 0.5 },
  { name: 'Chaos Beast', hp: 8000, maxHp: 8000, attack: 550, attackSpeed: 0.9, exp: 6000, gold: 1000, loot: 'chaos_tentacle', lootChance: 0.4 },
  { name: 'Reality Weaver', hp: 5000, maxHp: 5000, attack: 700, attackSpeed: 1.2, exp: 6500, gold: 4000, loot: 'reality_thread', lootChance: 0.2 },
  { name: 'Soul Eater', hp: 7000, maxHp: 7000, attack: 650, attackSpeed: 1.0, exp: 7000, gold: 0, loot: 'soul_essence', lootChance: 0.3 },
  { name: 'Doomsayer', hp: 4000, maxHp: 4000, attack: 800, attackSpeed: 0.8, exp: 7500, gold: 5000, loot: 'doom_blade_shard', lootChance: 0.1 },
  { name: 'World Breaker', hp: 15000, maxHp: 15000, attack: 900, attackSpeed: 0.3, exp: 8000, gold: 2000, loot: 'world_fragment', lootChance: 0.2 },
  { name: 'Fallen Celestial', hp: 6500, maxHp: 6500, attack: 750, attackSpeed: 1.1, exp: 8500, gold: 6000, loot: 'angel_feather', lootChance: 0.2 },
  { name: 'Void Lord', hp: 12000, maxHp: 12000, attack: 600, attackSpeed: 0.8, exp: 9000, gold: 3000, loot: 'void_core', lootChance: 0.2 },
  { name: 'Time Eater', hp: 9000, maxHp: 9000, attack: 800, attackSpeed: 1.0, exp: 10000, gold: 5000, loot: 'time_sand', lootChance: 0.2 },

  // TIER 10 (Endgame Fillers)
  { name: 'Corrupted Cultist', hp: 300, maxHp: 300, attack: 60, attackSpeed: 1.1, exp: 150, gold: 80, loot: 'cult_badge', lootChance: 0.5 },
  { name: 'Dark Assassin', hp: 250, maxHp: 250, attack: 100, attackSpeed: 1.8, exp: 200, gold: 150, loot: 'contract_scroll', lootChance: 0.4 },
  { name: 'Chaos Knight', hp: 3000, maxHp: 3000, attack: 250, attackSpeed: 0.9, exp: 1800, gold: 500, loot: 'chaos_pauldron', lootChance: 0.3 },
  { name: 'Blood Mage', hp: 600, maxHp: 600, attack: 300, attackSpeed: 0.8, exp: 1000, gold: 400, loot: 'blood_vial', lootChance: 0.4 },
  { name: 'Necromancer', hp: 700, maxHp: 700, attack: 250, attackSpeed: 0.8, exp: 1200, gold: 450, loot: 'necro_skull', lootChance: 0.3 },
  { name: 'Cult Leader', hp: 1500, maxHp: 1500, attack: 350, attackSpeed: 0.9, exp: 2000, gold: 1000, loot: 'dark_amulet', lootChance: 0.2 },
  { name: 'War Elephant', hp: 5000, maxHp: 5000, attack: 200, attackSpeed: 0.6, exp: 1500, gold: 200, loot: 'ivory_tusk', lootChance: 0.4 },
  { name: 'Dire Bear', hp: 4000, maxHp: 4000, attack: 220, attackSpeed: 0.7, exp: 1400, gold: 0, loot: 'dire_pelt', lootChance: 0.5 },
  { name: 'Saber Tooth', hp: 2500, maxHp: 2500, attack: 300, attackSpeed: 1.2, exp: 1600, gold: 0, loot: 'saber_fang', lootChance: 0.4 },
  { name: 'Ancient Mammoth', hp: 8000, maxHp: 8000, attack: 300, attackSpeed: 0.4, exp: 2200, gold: 0, loot: 'mammoth_wool', lootChance: 0.5 },
];

// Elementals & Variants (Keep existing logic to multiply variety beyond 100)
const VARIANTS = [
  { prefix: 'Fire', color: 'red', multHp: 1.2, multAtk: 1.5, loot: 'fire_essence' },
  { prefix: 'Ice', color: 'blue', multHp: 1.5, multAtk: 1.0, loot: 'ice_shard' },
  { prefix: 'Shadow', color: 'purple', multHp: 0.8, multAtk: 2.0, loot: 'shadow_essence' },
  { prefix: 'Ancient', color: 'yellow', multHp: 2.0, multAtk: 1.2, loot: 'ancient_tome' },
  { prefix: 'Poison', color: 'green', multHp: 1.1, multAtk: 1.1, loot: 'snake_fang' }
];

const GENERATED_MONSTERS: EnemyDef[] = [];

BASE_MONSTERS.forEach(base => {
  // Add base monster
  GENERATED_MONSTERS.push(base);

  // Generate Variants (only 20% chance to generate variants in the pool to keep base 100 prominent, 
  // or add them all but they only spawn at higher scaling levels)
  // For now, we add them all, making the total pool 600 monsters.
  VARIANTS.forEach(variant => {
     GENERATED_MONSTERS.push({
         name: `${variant.prefix} ${base.name}`,
         hp: Math.floor(base.hp * variant.multHp),
         maxHp: Math.floor(base.maxHp * variant.multHp),
         attack: Math.floor(base.attack * variant.multAtk),
         attackSpeed: base.attackSpeed, 
         exp: Math.floor(base.exp * 1.5),
         gold: Math.floor(base.gold * 1.5),
         loot: variant.loot, // Override with variant loot
         lootChance: 0.4,
         rareLoot: base.loot, // Base loot becomes rare drop
         rareLootChance: 0.2
     });
  });
});

// Named Bosses (Endgame Challenges)
const BOSSES: EnemyDef[] = [
  { name: 'Rat King', hp: 200, maxHp: 200, attack: 10, attackSpeed: 2.0, exp: 500, gold: 200, loot: 'crown_of_rats', lootChance: 1.0 },
  { name: 'Ooze King', hp: 500, maxHp: 500, attack: 15, attackSpeed: 0.5, exp: 800, gold: 300, loot: 'ooze_core', lootChance: 1.0, rareLoot: 'slime_staff', rareLootChance: 0.5 },
  { name: 'Gorgon the Smasher', hp: 1200, maxHp: 1200, attack: 50, attackSpeed: 0.6, exp: 2000, gold: 1000, loot: 'gargoyle_shard', lootChance: 1.0 },
  { name: 'Ignis the Burning', hp: 3000, maxHp: 3000, attack: 100, attackSpeed: 1.2, exp: 5000, gold: 2000, loot: 'fire_essence', lootChance: 1.0, rareLoot: 'firebrand', rareLootChance: 0.1 },
  { name: 'The Void Lord', hp: 10000, maxHp: 10000, attack: 300, attackSpeed: 1.5, exp: 20000, gold: 10000, loot: 'void_core', lootChance: 1.0 },
];

export const MONSTERS = [...GENERATED_MONSTERS, ...BOSSES];
