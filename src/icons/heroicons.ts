import * as HeroOutlineIcons from '@heroicons/react/24/outline';
import * as HeroSolidIcons from '@heroicons/react/24/solid';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const heroiconsIcons: IconItem[] = Object.entries(HeroOutlineIcons).map(([componentName, Icon]) => {
  const baseComponentName = componentName.replace(/Icon$/, '');
  const name = componentNameToIconName(baseComponentName);
  const line = Icon as IconComponent;
  const filled = HeroSolidIcons[componentName as keyof typeof HeroSolidIcons] as IconComponent | undefined;

  return {
    id: `heroicons-${name}`,
    name,
    library: 'heroicons' as const,
    Icon: line,
    variants: {
      line,
      ...(filled ? { filled } : {}),
    },
    keywords: {
      en: iconNameToKeywords(name),
    },
  };
});
