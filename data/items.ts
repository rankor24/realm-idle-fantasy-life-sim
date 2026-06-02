
import { Item, ItemType, SlotType } from '../types';
import { WOODCUTTING_ITEMS } from './skills/woodcutting';
import { MINING_ITEMS } from './skills/mining';
import { FISHING_ITEMS } from './skills/fishing';
import { FARMING_ITEMS } from './skills/farming';
import { GATHERING_ITEMS } from './skills/gathering';
import { HUNTING_ITEMS } from './skills/hunting';
import { WOODWORKING_ITEMS } from './skills/woodworking';
import { SMITHING_ITEMS } from './skills/smithing';
import { LEATHERWORKING_ITEMS } from './skills/leatherworking';
import { COOKING_ITEMS } from './skills/cooking';
import { ALCHEMY_ITEMS } from './skills/alchemy';
import { ENCHANTING_ITEMS } from './skills/enchanting';

// --- Dungeon Loot Expansion ---
const DUNGEON_LOOT: Record<string, Item> = {
  // Tier 1 (1-10)
  'rat_tail': { id: 'rat_tail', name: 'Rat Tail', type: ItemType.RESOURCE, value: 2, description: 'Evidence of pest control.' },
  'bat_wing': { id: 'bat_wing', name: 'Bat Wing', type: ItemType.RESOURCE, value: 3, description: 'Leathery and thin.' },
  'spider_leg': { id: 'spider_leg', name: 'Spider Leg', type: ItemType.RESOURCE, value: 4, description: 'Hairy and twitching.' },
  'slime_glob': { id: 'slime_glob', name: 'Slime Glob', type: ItemType.RESOURCE, value: 5, description: 'Sticky residue.' },
  'beetle_husk': { id: 'beetle_husk', name: 'Beetle Husk', type: ItemType.RESOURCE, value: 6, description: 'Crunchy shell.' },
  'snake_fang': { id: 'snake_fang', name: 'Snake Fang', type: ItemType.RESOURCE, value: 7, description: 'Dripping with venom.' },
  'scorpion_stinger': { id: 'scorpion_stinger', name: 'Scorpion Stinger', type: ItemType.RESOURCE, value: 8, description: 'Sharp and poisonous.' },
  'wasp_wing': { id: 'wasp_wing', name: 'Giant Wasp Wing', type: ItemType.RESOURCE, value: 9, description: 'Transparent wing.' },
  'wolf_paw': { id: 'wolf_paw', name: 'Wolf Paw', type: ItemType.RESOURCE, value: 10, description: 'A lucky charm?' },
  'boar_tusk': { id: 'boar_tusk', name: 'Boar Tusk', type: ItemType.RESOURCE, value: 12, description: 'Ivory fragment.' },

  // Tier 2 (11-20)
  'goblin_ear': { id: 'goblin_ear', name: 'Goblin Ear', type: ItemType.RESOURCE, value: 15, description: 'A standard trophy.' },
  'kobold_candle': { id: 'kobold_candle', name: 'Kobold Candle', type: ItemType.RESOURCE, value: 18, description: 'You no take candle!' },
  'skeleton_bone': { id: 'skeleton_bone', name: 'Rib Bone', type: ItemType.RESOURCE, value: 20, description: 'Old and brittle.' },
  'zombie_flesh': { id: 'zombie_flesh', name: 'Rotten Flesh', type: ItemType.RESOURCE, value: 22, description: 'Smells awful.' },
  'bandit_mask': { id: 'bandit_mask', name: 'Bandit Mask', type: ItemType.RESOURCE, value: 25, description: 'Smells like sweat.' },
  'imp_horn': { id: 'imp_horn', name: 'Imp Horn', type: ItemType.RESOURCE, value: 28, description: 'Small red horn.' },
  'crab_claw': { id: 'crab_claw', name: 'Crab Claw', type: ItemType.RESOURCE, value: 30, description: 'Good eating.' },
  'frog_slime': { id: 'frog_slime', name: 'Toxic Slime', type: ItemType.RESOURCE, value: 32, description: 'Hallucinogenic.' },
  'ghost_residue': { id: 'ghost_residue', name: 'Ectoplasm', type: ItemType.RESOURCE, value: 35, description: 'Spiritual goo.' },
  'thief_tools': { id: 'thief_tools', name: 'Lockpick Set', type: ItemType.RESOURCE, value: 40, description: 'Stolen tools.' },

  // Tier 3 (21-30)
  'orc_tooth': { id: 'orc_tooth', name: 'Orc Tooth', type: ItemType.RESOURCE, value: 45, description: 'Yellow and jagged.' },
  'hobgoblin_plate': { id: 'hobgoblin_plate', name: 'Scrap Plate', type: ItemType.RESOURCE, value: 50, description: 'Battered armor piece.' },
  'ghoul_tongue': { id: 'ghoul_tongue', name: 'Ghoul Tongue', type: ItemType.RESOURCE, value: 55, description: 'Paralyzing to touch.' },
  'harpy_feather': { id: 'harpy_feather', name: 'Harpy Feather', type: ItemType.RESOURCE, value: 60, description: 'Dirty feather.' },
  'gargoyle_shard': { id: 'gargoyle_shard', name: 'Stone Shard', type: ItemType.RESOURCE, value: 65, description: 'Animated stone chip.' },
  'golem_clay': { id: 'golem_clay', name: 'Magical Clay', type: ItemType.RESOURCE, value: 70, description: 'Never dries out.' },
  'worg_fur': { id: 'worg_fur', name: 'Worg Fur', type: ItemType.RESOURCE, value: 75, description: 'Rough and bristly.' },
  'shadow_essence': { id: 'shadow_essence', name: 'Shadow Essence', type: ItemType.RESOURCE, value: 80, description: 'Fades in light.' },
  'gnoll_spear': { id: 'gnoll_spear', name: 'Broken Spear tip', type: ItemType.RESOURCE, value: 85, description: 'Rusted iron.' },
  'lizardman_scale': { id: 'lizardman_scale', name: 'Green Scale', type: ItemType.RESOURCE, value: 90, description: 'Waterproof scale.' },

  // Tier 4 (31-40)
  'witch_beads': { id: 'witch_beads', name: 'Hex Beads', type: ItemType.RESOURCE, value: 100, description: 'Cursed jewelry.' },
  'mage_scroll': { id: 'mage_scroll', name: 'Burnt Scroll', type: ItemType.RESOURCE, value: 110, description: 'Unreadable magic.' },
  'troll_wart': { id: 'troll_wart', name: 'Troll Wart', type: ItemType.RESOURCE, value: 120, description: 'Regenerates slightly.' },
  'ogre_loincloth': { id: 'ogre_loincloth', name: 'Ogre Cloth', type: ItemType.RESOURCE, value: 130, description: 'Huge piece of fabric.' },
  'mummy_wrap': { id: 'mummy_wrap', name: 'Ancient Bandage', type: ItemType.RESOURCE, value: 140, description: 'Dusty linen.' },
  'wraith_dust': { id: 'wraith_dust', name: 'Grave Dust', type: ItemType.RESOURCE, value: 150, description: 'Chilling powder.' },
  'basilisk_eye': { id: 'basilisk_eye', name: 'Petrified Eye', type: ItemType.RESOURCE, value: 160, description: 'Don\'t look at it.' },
  'cockatrice_egg': { id: 'cockatrice_egg', name: 'Cockatrice Egg', type: ItemType.RESOURCE, value: 170, description: 'Stone shelled egg.' },
  'griffin_claw': { id: 'griffin_claw', name: 'Griffin Talon', type: ItemType.RESOURCE, value: 180, description: 'Sharp as a razor.' },
  'elemental_core': { id: 'elemental_core', name: 'Earth Core', type: ItemType.RESOURCE, value: 200, description: 'Humming stone.' },

  // Tier 5 (41-50)
  'minotaur_horn': { id: 'minotaur_horn', name: 'Bull Horn', type: ItemType.RESOURCE, value: 220, description: 'Massive horn.' },
  'cyclops_toe': { id: 'cyclops_toe', name: 'Cyclops Toe', type: ItemType.RESOURCE, value: 240, description: 'Surprisingly big.' },
  'wyvern_bone': { id: 'wyvern_bone', name: 'Wyvern Bone', type: ItemType.RESOURCE, value: 260, description: 'Hollow flight bone.' },
  'manticore_barb': { id: 'manticore_barb', name: 'Manticore Barb', type: ItemType.RESOURCE, value: 280, description: 'Injects poison.' },
  'chimera_mane': { id: 'chimera_mane', name: 'Lion Mane', type: ItemType.RESOURCE, value: 300, description: 'Golden fur.' },
  'medusa_scale': { id: 'medusa_scale', name: 'Snake Scale', type: ItemType.RESOURCE, value: 320, description: 'From the head hair.' },
  'siren_shell': { id: 'siren_shell', name: 'Siren Shell', type: ItemType.RESOURCE, value: 340, description: 'Echoes a song.' },
  'banshee_tear': { id: 'banshee_tear', name: 'Crystallized Tear', type: ItemType.RESOURCE, value: 360, description: 'Sorrow made solid.' },
  'werewolf_fang': { id: 'werewolf_fang', name: 'Lupine Fang', type: ItemType.RESOURCE, value: 380, description: 'Silver allergy.' },
  'vampire_dust': { id: 'vampire_dust', name: 'Vampire Ash', type: ItemType.RESOURCE, value: 400, description: 'Sunburned remains.' },

  // Tier 6 (51-60)
  'demon_blood': { id: 'demon_blood', name: 'Demon Blood', type: ItemType.RESOURCE, value: 450, description: 'Boiling hot.' },
  'iron_golem_scrap': { id: 'iron_golem_scrap', name: 'Living Iron', type: ItemType.RESOURCE, value: 480, description: 'Self-repairing metal.' },
  'fire_essence': { id: 'fire_essence', name: 'Living Ember', type: ItemType.RESOURCE, value: 500, description: 'Burns eternally.' },
  'ice_shard': { id: 'ice_shard', name: 'Permafrost', type: ItemType.RESOURCE, value: 500, description: 'Never melts.' },
  'giant_club': { id: 'giant_club', name: 'Tree Trunk', type: ItemType.RESOURCE, value: 550, description: 'Used as a toothpick.' },
  'frost_beard': { id: 'frost_beard', name: 'Frost Beard', type: ItemType.RESOURCE, value: 580, description: 'Frozen hair.' },
  'ettin_skull': { id: 'ettin_skull', name: 'Ettin Skull', type: ItemType.RESOURCE, value: 600, description: 'One of two.' },
  'hydra_blood': { id: 'hydra_blood', name: 'Hydra Bile', type: ItemType.RESOURCE, value: 650, description: 'Corrosive acid.' },
  'djinn_vapor': { id: 'djinn_vapor', name: 'Bottled Smoke', type: ItemType.RESOURCE, value: 700, description: 'Wish residue.' },
  'efreet_cinder': { id: 'efreet_cinder', name: 'Hellfire Cinder', type: ItemType.RESOURCE, value: 750, description: 'Magically hot.' },

  // Tier 7 (61-70)
  'dragon_scale_green': { id: 'dragon_scale_green', name: 'Green Scale', type: ItemType.RESOURCE, value: 800, description: 'Acid resistant.' },
  'lich_skull': { id: 'lich_skull', name: 'Gold-Toothed Skull', type: ItemType.RESOURCE, value: 850, description: 'Radiates magic.' },
  'beholder_stalk': { id: 'beholder_stalk', name: 'Eye Stalk', type: ItemType.RESOURCE, value: 900, description: 'Still watching.' },
  'mind_flayer_brain': { id: 'mind_flayer_brain', name: 'Elder Brain Matter', type: ItemType.RESOURCE, value: 950, description: 'Psionic jelly.' },
  'rakshasa_token': { id: 'rakshasa_token', name: 'Tiger Token', type: ItemType.RESOURCE, value: 1000, description: 'Cursed coin.' },
  'naga_pearl': { id: 'naga_pearl', name: 'Water Pearl', type: ItemType.RESOURCE, value: 1050, description: 'Perfect sphere.' },
  'sphinx_feather': { id: 'sphinx_feather', name: 'Golden Feather', type: ItemType.RESOURCE, value: 1100, description: 'Riddle reward.' },
  'phoenix_ash': { id: 'phoenix_ash', name: 'Phoenix Ash', type: ItemType.RESOURCE, value: 1200, description: 'Warm to touch.' },
  'kraken_sucker': { id: 'kraken_sucker', name: 'Giant Suction Cup', type: ItemType.RESOURCE, value: 1300, description: 'Rubber disk.' },
  'flesh_golem_bolt': { id: 'flesh_golem_bolt', name: 'Lightning Bolt', type: ItemType.RESOURCE, value: 1400, description: 'Conductor spike.' },

  // Tier 8 (71-80)
  'dragon_bone_red': { id: 'dragon_bone_red', name: 'Red Dragon Bone', type: ItemType.RESOURCE, value: 1500, description: 'Fireproof bone.' },
  'balrog_whip': { id: 'balrog_whip', name: 'Flame Whip Segment', type: ItemType.RESOURCE, value: 1600, description: 'Lava hardened.' },
  'titan_stone': { id: 'titan_stone', name: 'Titan Chip', type: ItemType.RESOURCE, value: 1700, description: 'Fragment of a god.' },
  'arch_lich_gem': { id: 'arch_lich_gem', name: 'Soul Gem', type: ItemType.RESOURCE, value: 1800, description: 'Trapped scream.' },
  'void_goop': { id: 'void_goop', name: 'Void Goop', type: ItemType.RESOURCE, value: 1900, description: 'Existing and not.' },
  'abom_sludge': { id: 'abom_sludge', name: 'Toxic Sludge', type: ItemType.RESOURCE, value: 2000, description: 'Radioactive magic.' },
  'doom_helm': { id: 'doom_helm', name: 'Doom Fragment', type: ItemType.RESOURCE, value: 2100, description: 'Black metal.' },
  'dread_sigil': { id: 'dread_sigil', name: 'Dread Sigil', type: ItemType.RESOURCE, value: 2200, description: 'Symbol of fear.' },
  'storm_core': { id: 'storm_core', name: 'Thunder Core', type: ItemType.RESOURCE, value: 2300, description: 'Captured lightning.' },
  'void_matter': { id: 'void_matter', name: 'Dark Matter', type: ItemType.RESOURCE, value: 2500, description: 'Heavy darkness.' },

  // Tier 9 (81-90)
  'ancient_heart': { id: 'ancient_heart', name: 'Ancient Heart', type: ItemType.RESOURCE, value: 3000, description: 'Beats slowly.' },
  'star_dust': { id: 'star_dust', name: 'Star Dust', type: ItemType.RESOURCE, value: 3200, description: 'Cosmic powder.' },
  'chaos_tentacle': { id: 'chaos_tentacle', name: 'Chaos Tentacle', type: ItemType.RESOURCE, value: 3400, description: 'Shifts color.' },
  'reality_thread': { id: 'reality_thread', name: 'Reality Thread', type: ItemType.RESOURCE, value: 3600, description: 'Woven time.' },
  'soul_essence': { id: 'soul_essence', name: 'Pure Soul', type: ItemType.RESOURCE, value: 3800, description: 'Blinding light.' },
  'doom_blade_shard': { id: 'doom_blade_shard', name: 'Doomsayer Shard', type: ItemType.RESOURCE, value: 4000, description: 'Ends worlds.' },
  'world_fragment': { id: 'world_fragment', name: 'World Fragment', type: ItemType.RESOURCE, value: 4200, description: 'Piece of a planet.' },
  'angel_feather': { id: 'angel_feather', name: 'Seraph Feather', type: ItemType.RESOURCE, value: 4500, description: 'Holy relic.' },
  'void_core': { id: 'void_core', name: 'Singularity', type: ItemType.RESOURCE, value: 5000, description: 'Infinite density.' },
  'time_sand': { id: 'time_sand', name: 'Sands of Time', type: ItemType.RESOURCE, value: 5500, description: 'Years in a bottle.' },

  // Tier 10 (91-100)
  'cult_badge': { id: 'cult_badge', name: 'Cultist Badge', type: ItemType.RESOURCE, value: 200, description: 'Evil insignia.' },
  'contract_scroll': { id: 'contract_scroll', name: 'Blood Contract', type: ItemType.RESOURCE, value: 250, description: 'Signed in blood.' },
  'chaos_pauldron': { id: 'chaos_pauldron', name: 'Chaos Spike', type: ItemType.RESOURCE, value: 6000, description: 'Warped metal.' },
  'blood_vial': { id: 'blood_vial', name: 'Vial of Life', type: ItemType.RESOURCE, value: 6500, description: 'Pure vitality.' },
  'necro_skull': { id: 'necro_skull', name: 'Black Skull', type: ItemType.RESOURCE, value: 7000, description: 'Raises the dead.' },
  'dark_amulet': { id: 'dark_amulet', name: 'Eclipse Amulet', type: ItemType.RESOURCE, value: 7500, description: 'Blocks the sun.' },
  'ivory_tusk': { id: 'ivory_tusk', name: 'Gilded Tusk', type: ItemType.RESOURCE, value: 8000, description: 'War elephant ivory.' },
  'dire_pelt': { id: 'dire_pelt', name: 'Dire Pelt', type: ItemType.RESOURCE, value: 8500, description: 'Iron-like fur.' },
  'saber_fang': { id: 'saber_fang', name: 'Saber Fang', type: ItemType.RESOURCE, value: 9000, description: 'Foot long tooth.' },
  'mammoth_wool': { id: 'mammoth_wool', name: 'Ancient Wool', type: ItemType.RESOURCE, value: 10000, description: 'Prehistoric warmth.' },

  // Special Rares / Dungeon Equipment
  'rusty_sword': { id: 'rusty_sword', name: 'Rusty Sword', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 5, stats: { power: 1 }, description: 'Barely usable.' },
  'goblin_club': { id: 'goblin_club', name: 'Goblin Club', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 25, stats: { power: 6, speed: 0.9 }, description: 'Crude basher.' },
  'bone_dagger': { id: 'bone_dagger', name: 'Bone Dagger', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 40, stats: { power: 5, speed: 1.2 }, description: 'Carved from bone.' },
  'slime_staff': { id: 'slime_staff', name: 'Slime Staff', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 150, stats: { power: 10, manaRestore: 3 }, description: 'Dripping with ooze.' },
  'firebrand': { id: 'firebrand', name: 'Firebrand', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 1200, stats: { power: 45, speed: 1.1 }, description: 'Sears flesh.' },
  'frostguard': { id: 'frostguard', name: 'Frostguard Shield', type: ItemType.EQUIPMENT, slot: SlotType.OFF_HAND, value: 1500, stats: { defense: 30 }, description: 'Cold to the touch.' },
  'shadow_blade': { id: 'shadow_blade', name: 'Shadow Blade', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 2500, stats: { power: 60, speed: 1.5 }, description: 'Strikes form the dark.' },
  'demonic_axe': { id: 'demonic_axe', name: 'Demonic Axe', type: ItemType.EQUIPMENT, slot: SlotType.MAIN_HAND, value: 3000, stats: { power: 90, speed: 0.8 }, description: 'Heavy and cursed.' },
  'ancient_plate': { id: 'ancient_plate', name: 'Ancient Plate', type: ItemType.EQUIPMENT, slot: SlotType.BODY, value: 5000, stats: { defense: 100 }, description: 'Lost technology.' },
  'void_walker_boots': { id: 'void_walker_boots', name: 'Voidwalker Boots', type: ItemType.EQUIPMENT, slot: SlotType.FEET, value: 10000, stats: { defense: 15, speed: 1.3 }, description: 'Step through reality.' },
  'crown_of_rats': { id: 'crown_of_rats', name: 'Crown of Rats', type: ItemType.EQUIPMENT, slot: SlotType.HEAD, value: 500, stats: { defense: 5, power: 2 }, description: 'Smells like cheese.' },
  'ooze_core': { id: 'ooze_core', name: 'Core of the Ooze', type: ItemType.EQUIPMENT, slot: SlotType.NECK, value: 800, stats: { defense: 5, heal: 2 }, description: 'Pulsating slime.' },
};

export const ITEMS: Record<string, Item> = {
  ...WOODCUTTING_ITEMS,
  ...MINING_ITEMS,
  ...FISHING_ITEMS,
  ...FARMING_ITEMS,
  ...GATHERING_ITEMS,
  ...HUNTING_ITEMS,
  ...WOODWORKING_ITEMS,
  ...SMITHING_ITEMS,
  ...LEATHERWORKING_ITEMS,
  ...COOKING_ITEMS,
  ...ALCHEMY_ITEMS,
  ...ENCHANTING_ITEMS,
  ...DUNGEON_LOOT
};
