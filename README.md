# Realm Idle - Fantasy Life Sim

Code-based README for the current project state.

This is a Vite + React + TypeScript idle RPG / fantasy life sim. The game mixes gathering, crafting, combat, magic, exploration, town systems, guild progression, equipment, enchanting, and base-camp progression inside one continuous simulation loop driven by `hooks/useGameEngine.ts`.

## Run locally

Prerequisites:
- Node.js

Steps:
1. `npm install`
2. Create `.env.local`
3. Set `API_KEY=...` if you want AI-generated quest flavor and tavern NPC chat
4. `npm run dev`

Notes:
- The game runs without the AI features because `services/geminiService.ts` has fallbacks for quest text and failed chat calls.
- Build command: `npm run build`
- Preview command: `npm run preview`

## Project tree

```text
realm-idle_-fantasy-life-sim/
+-- App.tsx
+-- index.tsx
+-- index.html
+-- types.ts
+-- constants.ts
+-- metadata.json
+-- package.json
+-- tsconfig.json
+-- vite.config.ts
+-- README.md
+-- components/
|   +-- ActiveEffectsBar.tsx
|   +-- BaseCampView.tsx
|   +-- CombatView.tsx
|   +-- EnchantingView.tsx
|   +-- ExplorationView.tsx
|   +-- FloatingText.tsx
|   +-- Icons.tsx
|   +-- InventoryView.tsx
|   +-- MagicView.tsx
|   +-- Sidebar.tsx
|   +-- SkillPage.tsx
|   `-- TownView.tsx
+-- hooks/
|   `-- useGameEngine.ts
+-- services/
|   `-- geminiService.ts
+-- utils/
|   `-- mechanics.ts
+-- data/
|   +-- enemies.ts
|   +-- enchantments.ts
|   +-- guilds.ts
|   +-- items.ts
|   +-- nodes.ts
|   +-- recipes.ts
|   +-- spells.ts
|   `-- skills/
|       +-- alchemy.ts
|       +-- cooking.ts
|       +-- enchanting.ts
|       +-- farming.ts
|       +-- fishing.ts
|       +-- gathering.ts
|       +-- hunting.ts
|       +-- leatherworking.ts
|       +-- mining.ts
|       +-- smithing.ts
|       +-- thieving.ts
|       +-- woodcutting.ts
|       `-- woodworking.ts
```

## Screens and navigation present in code

- Base Camp
- Grimoire
- Town
- Inventory
- Dungeon
- Exploration
- Gathering skills: Woodcutting, Mining, Fishing, Farming, Gathering/Foraging, Hunting
- Crafting skills: Woodworking, Smithing, Leatherworking, Cooking, Alchemy, Enchanting

## Core game systems present in code

### Character progression
- 16 skills with separate level and XP tracking
- XP table with scaling level requirements
- Total level calculation used for unlocks and base-camp upgrades
- Active task system with one current action at a time
- Log system with floating gain/info/combat/error/magic/danger messages

### Gathering and resource loops
- Repeating timed gathering nodes
- Skill-gated nodes by level
- Enchanting siphon nodes gated by both Enchanting and Magic level
- Risk/damage on dangerous gathering nodes
- Speed buffs affecting gathering intervals
- Resource gain + XP gain per completed node

Supported gathering categories in data:
- Woodcutting
- Mining
- Fishing
- Farming
- Gathering / foraging
- Hunting
- Enchanting essence gathering

### Crafting and production
- Recipe-driven crafting loop with input checks, duration, output, and XP rewards
- Recipe filtering by available materials
- Smithing split into smelting and forging views
- Crafting families implemented in data:
- Woodworking
- Smithing
- Leatherworking
- Cooking
- Alchemy

### Combat
- Auto-combat dungeon loop
- Combat level progression and XP bar
- Attack, defense, and attack-speed derived from equipment, enchantments, guild perks, and buffs
- Enemy spawn scaling
- Damage exchanges with progress bars for player and enemy attack timing
- Player defeat handling with safe retreat and low-HP reset
- Loot drops, rare drops, gold rewards, and combat XP rewards
- Dungeon floor progression with chance to advance after wins
- Selectable dungeon floor UI exists, but current engine start logic always enters using stored dungeon state rather than the selected argument

### Exploration
- Separate exploration mode and exploration skill
- State machine with `SEARCHING`, `COMBAT`, `GATHERING`, and `LOOTING`
- Random encounters while exploring
- Wilderness combat encounters
- Wilderness gathering events that pull from unlocked gathering nodes
- Treasure cache gold events
- Exploration XP progression UI and battle spell access during encounter phases

### Magic
- Magic skill training
- 5 schools:
- Arcane
- Pyromancy
- Cryomancy
- Geomancy
- Aeromancy
- Mana pool and mana spending
- Spell cooldown tracking
- Utility spells cast outside combat
- Battle spells cast in dungeon and exploration combat
- Spell effects implemented:
- direct damage
- healing
- XP gain buffs
- defense buffs
- combat power buffs
- action speed buffs
- attack-speed buffs
- thorns/reflect
- burn damage over time
- freeze/slow
- stun

### Inventory, equipment, and stats
- Inventory slot limit
- Inventory fullness checks when obtaining or buying new items
- Equipment slots:
- Head
- Neck
- Shoulders
- Back
- Body
- Hands
- Legs
- Feet
- Ring 1
- Ring 2
- Main Hand
- Off Hand
- Equip flow from inventory into slot
- Ring auto-placement between two ring slots
- Consumable use from inventory
- Derived stats panel for attack, defense, attack speed, and inventory capacity

### Enchanting
- Enchanting skill with its own XP progression
- Essence-gathering / siphoning loop
- Slot-targeted enchantments
- Enchantment cost consumption from inventory
- Enchantment stat bonuses applied to player stats
- Enchantment categories present:
- weapon power
- weapon speed
- armor defense
- boots speed
- bag/inventory expansion
- jewelry mixed stat bonuses
- jewelry heal or mana utility

### Consumables and effects
- Healing consumables
- Mana-restoring consumables
- Potion-based timed buffs
- Active effect bar UI
- Expiring temporary effects
- Effect stacking / replacement logic by type

### Town systems
- Town square notice board
- Quest acceptance flow
- Marketplace with buy, sell, and trend tabs
- Tavern NPC chat
- Guild buildings:
- Iron Vanguard
- Arcane Circle
- The Unseen Hand
- Golden Scale

### Quests
- Single active quest slot
- Item delivery quest structure
- Progress tracked from item acquisition
- Gold reward on completion
- AI-generated quest name and flavor text with fallback if API fails or times out

### Guilds
- Join requirements by skill level and/or gold
- Reputation progression
- Rank thresholds with passive bonuses
- Timed guild contracts/tasks
- Reward gold and reputation payouts
- Guild bonus coverage in engine:
- Battle guild boosts combat power / combat progression
- Magic guild boosts Magic and Alchemy XP
- Traders guild improves crafting XP for several skills and improves sell prices
- Thieves guild boosts Thieving XP

### Economy
- Gold currency
- Buying from a predefined town shop list
- Selling inventory items
- Market trend multiplier support for buy and sell pricing
- Trader guild sell-price bonus
- Market trends stored in game state and surfaced in UI

### Base camp and rest
- Base camp progression from Campfire to Fortified Castle
- Upgrade requirements by total level and materials
- Rest action for HP/MP recovery
- Safe combat training dummy at camp
- Quick link from camp to Cooking

### Thieving
- Separate thieving nodes and level requirements
- Success-chance-based gold theft loop
- Damage penalty on failure
- Thieving XP rewards on success

### Persistence and simulation
- Save/load logic is present in the game engine
- Offline progress processing is present in the game engine
- Main simulation ticks once per second
- Active-effect expiry and timed action handling happen inside the engine loop

## Data/content present in code

- Large item database merged from skill-specific item files plus dungeon loot and equipment
- Recipe database merged from five crafting disciplines
- Gathering node database merged from six gathering disciplines plus enchanting nodes
- Spell database across five schools
- Guild database with ranks and tasks
- Enchantment database by equipment slot family
- Enemy/monster database for dungeon and wilderness combat

## File roles

- `hooks/useGameEngine.ts`: main simulation engine, actions, task loops, combat, exploration, economy, saving, and offline handling
- `types.ts`: enums and game-state contracts
- `constants.ts`: top-level exports and base-camp definitions
- `data/`: content definitions for items, nodes, spells, recipes, guilds, enemies, and enchantments
- `utils/mechanics.ts`: derived stat math, effect math, total level, obtainable-item helper
- `components/SkillPage.tsx`: generic page for gathering/crafting skill content
- `components/TownView.tsx`: town, guilds, market, quests, tavern chat
- `components/CombatView.tsx`: dungeon interface and battle spellbook
- `components/ExplorationView.tsx`: wilderness state-machine interface and encounter spells
- `components/InventoryView.tsx`: equipment grid, derived stats, backpack actions
- `components/MagicView.tsx`: spellbook and out-of-combat utility casting
- `components/BaseCampView.tsx`: rest, training, and camp upgrades
- `components/EnchantingView.tsx`: siphoning and slot enchantment application
- `services/geminiService.ts`: optional AI flavor generation for quests and tavern dialogue

## Current code notes

- `hooks/useGameEngine.ts` is the single active engine.
- `App.tsx` routes all skill screens through `SkillPage.tsx`; crafting and magic are not separate views.
- See `BIP/`, `BIP-todo`, and `vault/` (gitignored) for working notes — not part of the shipped game.
