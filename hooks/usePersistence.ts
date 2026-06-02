import { useState, useEffect } from 'react';
import { GameState } from '../types';
import { SkillType } from '../types';

const SAVE_KEY = 'realmIdleSave';

/**
 * Save/load hook. Owns the `isOfflineProcessed` flag — `true` once the
 * initial load (or fresh-start) has completed, so the main engine knows
 * it's safe to start its tick loop and save interval.
 *
 * Migrations live here too: any shape fixes for old saves happen on load.
 */
export function usePersistence(
  gameState: GameState,
  stateRef: React.MutableRefObject<GameState>,
  setGameState: React.Dispatch<React.SetStateAction<GameState>>,
) {
  const [isOfflineProcessed, setIsOfflineProcessed] = useState(false);

  // --- Load on mount ---
  useEffect(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        const loaded: any = JSON.parse(saved);
        migrateSave(loaded);
        setGameState({ ...loaded, lastSaveTime: Date.now() });
      } catch (e) {
        console.error('Save Error', e);
      }
    }
    setIsOfflineProcessed(true);
  }, [setGameState]);

  // --- Autosave every 5s, only after initial load ---
  useEffect(() => {
    if (!isOfflineProcessed) return;
    const interval = setInterval(() => {
      localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({ ...stateRef.current, lastSaveTime: Date.now() }),
      );
    }, 5000);
    return () => clearInterval(interval);
  }, [isOfflineProcessed, stateRef]);

  return { isOfflineProcessed };
}

/**
 * Apply migrations to a save object loaded from localStorage.
 * Old saves may be missing fields added in newer versions; this backfills
 * defaults so a player upgrading versions doesn't lose their save.
 */
function migrateSave(loaded: any): void {
  // Guild membership shape: old saves had `guild.id`, new shape is `guilds[id]`
  if (loaded.guild && loaded.guild.id && !loaded.guilds) {
    loaded.guilds = {
      [loaded.guild.id]: { reputation: loaded.guild.reputation, joinedTime: Date.now() },
    };
  } else if (!loaded.guilds) {
    loaded.guilds = {};
  }
  // Skills: any new SkillType members need a default
  Object.values(SkillType).forEach((skill) => {
    if (!loaded.skills[skill]) loaded.skills[skill] = { level: 1, xp: 0 };
  });
  if (!loaded.marketTrends) loaded.marketTrends = {};
  if (!loaded.spellCooldowns) loaded.spellCooldowns = {};
  if (!loaded.exploration) {
    loaded.exploration = {
      status: 'SEARCHING',
      statusEndTime: 0,
      currentNodeId: null,
      currentLoot: null,
    };
  }
  if (loaded.combat && loaded.combat.enemy && !loaded.combat.enemy.activeDebuffs) {
    loaded.combat.enemy.activeDebuffs = [];
  }
}
