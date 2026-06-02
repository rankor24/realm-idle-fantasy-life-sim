
import { Recipe } from '../types';
import { WOODWORKING_RECIPES } from './skills/woodworking';
import { SMITHING_RECIPES } from './skills/smithing';
import { LEATHERWORKING_RECIPES } from './skills/leatherworking';
import { COOKING_RECIPES } from './skills/cooking';
import { ALCHEMY_RECIPES } from './skills/alchemy';

export const RECIPES: Recipe[] = [
  ...WOODWORKING_RECIPES,
  ...SMITHING_RECIPES,
  ...LEATHERWORKING_RECIPES,
  ...COOKING_RECIPES,
  ...ALCHEMY_RECIPES,
];
