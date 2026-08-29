import * as IconParkIcons from '@icon-park/react';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const iconparkIcons: IconItem[] = Object.entries(IconParkIcons)
  .filter(([, Icon]) => typeof Icon === 'function')
  .map(([componentName, Icon]) => {
    const name = componentNameToIconName(componentName);
    const IconComponent = Icon as IconComponent;

    return {
      id: `iconpark-${name}`,
      name,
      library: 'iconpark' as const,
      Icon: IconComponent,
      keywords: {
        en: iconNameToKeywords(name),
      },
    };
  });
