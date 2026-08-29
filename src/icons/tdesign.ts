import * as TDesignIcons from 'tdesign-icons-react';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

const tdesignLineIcons = Object.entries(TDesignIcons).filter(([componentName, Icon]) => {
  return componentName.endsWith('Icon') && !componentName.endsWith('FilledIcon') && (typeof Icon === 'function' || typeof Icon === 'object');
});

export const tdesignIcons: IconItem[] = tdesignLineIcons.map(([componentName, Icon]) => {
  const baseComponentName = componentName.replace(/Icon$/, '');
  const filledComponentName = `${baseComponentName}FilledIcon`;
  const name = componentNameToIconName(baseComponentName);
  const line = Icon as IconComponent;
  const filled = TDesignIcons[filledComponentName as keyof typeof TDesignIcons] as IconComponent | undefined;

  return {
    id: `tdesign-${name}`,
    name,
    library: 'tdesign' as const,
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
