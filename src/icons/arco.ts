import * as ArcoIcons from '@arco-design/web-react/icon';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

const arcoLineIcons = Object.entries(ArcoIcons).filter(([componentName, Icon]) => {
  return componentName.startsWith('Icon') && !componentName.endsWith('Fill') && (typeof Icon === 'function' || typeof Icon === 'object');
});

export const arcoIcons: IconItem[] = arcoLineIcons.map(([componentName, Icon]) => {
  const filledComponentName = `${componentName}Fill`;
  const name = componentNameToIconName(componentName);
  const line = Icon as IconComponent;
  const filled = ArcoIcons[filledComponentName as keyof typeof ArcoIcons] as IconComponent | undefined;

  return {
    id: `arco-${name}`,
    name,
    library: 'arco' as const,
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
