import * as IconoirRegularIcons from 'iconoir-react/regular';
import * as IconoirSolidIcons from 'iconoir-react/solid';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const iconoirIcons: IconItem[] = Object.entries(IconoirRegularIcons)
  .filter(([componentName, Icon]) => /^[A-Z]/.test(componentName) && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName, Icon]) => {
    const name = componentNameToIconName(componentName);
    const line = Icon as IconComponent;
    const filled = IconoirSolidIcons[componentName as keyof typeof IconoirSolidIcons] as IconComponent | undefined;

    return {
      id: `iconoir-${name}`,
      name,
      library: 'iconoir' as const,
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
