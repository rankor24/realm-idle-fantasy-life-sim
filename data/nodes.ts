
import { GatheringNodeDef, SkillType } from '../types';
import { WOODCUTTING_NODES } from './skills/woodcutting';
import { MINING_NODES } from './skills/mining';
import { FISHING_NODES } from './skills/fishing';
import { FARMING_NODES } from './skills/farming';
import { GATHERING_NODES as FORAGING_NODES } from './skills/gathering'; 
import { HUNTING_NODES } from './skills/hunting';
import { ENCHANTING_NODES } from './skills/enchanting';

export const GATHERING_NODES: Record<SkillType, GatheringNodeDef[]> = {
  [SkillType.WOODCUTTING]: WOODCUTTING_NODES,
  [SkillType.MINING]: MINING_NODES,
  [SkillType.FISHING]: FISHING_NODES,
  [SkillType.FARMING]: FARMING_NODES,
  [SkillType.GATHERING]: FORAGING_NODES,
  [SkillType.HUNTING]: HUNTING_NODES,
  [SkillType.ENCHANTING]: ENCHANTING_NODES,
  [SkillType.THIEVING]: [], // Handled separately due to different structure
  [SkillType.COMBAT]: [],
  [SkillType.WOODWORKING]: [],
  [SkillType.SMITHING]: [],
  [SkillType.LEATHERWORKING]: [],
  [SkillType.COOKING]: [],
  [SkillType.ALCHEMY]: [],
  [SkillType.MAGIC]: [],
  [SkillType.EXPLORATION]: [],
};
