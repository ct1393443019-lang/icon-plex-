import * as RemixIcons from '@remixicon/react';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

const remixLineIcons = Object.entries(RemixIcons).filter(([componentName, Icon]) => {
  return componentName.startsWith('Ri') && componentName.endsWith('Line') && (typeof Icon === 'function' || typeof Icon === 'object');
});

export const remixIcons: IconItem[] = remixLineIcons.map(([componentName, Icon]) => {
  const baseComponentName = componentName.replace(/^Ri/, '').replace(/Line$/, '');
  const filledComponentName = `Ri${baseComponentName}Fill`;
  const name = componentNameToIconName(baseComponentName);
  const line = Icon as IconComponent;
  const filled = RemixIcons[filledComponentName as keyof typeof RemixIcons] as IconComponent | undefined;

  return {
    id: `remix-${name}`,
    name,
    library: 'remix' as const,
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
