import * as SemiIcons from '@douyinfe/semi-icons/lib/es/icons';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

const semiLineIcons = Object.entries(SemiIcons).filter(([componentName, Icon]) => {
  return componentName.startsWith('Icon') && !componentName.endsWith('Filled') && !componentName.endsWith('Stroked') && (typeof Icon === 'function' || typeof Icon === 'object');
});

export const semiIcons: IconItem[] = semiLineIcons.map(([componentName, Icon]) => {
  const filledComponentName = `${componentName}Filled`;
  const strokedComponentName = `${componentName}Stroked`;
  const name = componentNameToIconName(componentName);
  const line = (SemiIcons[strokedComponentName as keyof typeof SemiIcons] as IconComponent | undefined) ?? (Icon as IconComponent);
  const filled = SemiIcons[filledComponentName as keyof typeof SemiIcons] as IconComponent | undefined;

  return {
    id: `semi-${name}`,
    name,
    library: 'semi' as const,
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
