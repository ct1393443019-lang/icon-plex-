import * as PhosphorIcons from '@phosphor-icons/react';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const phosphorIcons: IconItem[] = Object.entries(PhosphorIcons)
  .filter(([componentName, Icon]) => {
    return !componentName.endsWith('Icon') && /^[A-Z]/.test(componentName) && (typeof Icon === 'function' || typeof Icon === 'object');
  })
  .map(([componentName, Icon]) => {
    const name = componentNameToIconName(componentName);

    return {
      id: `phosphor-${name}`,
      name,
      library: 'phosphor' as const,
      Icon: Icon as IconComponent,
      keywords: {
        en: iconNameToKeywords(name),
      },
    };
  });
