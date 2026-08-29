import * as AntDesignIcons from '@ant-design/icons';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

const antdOutlinedIcons = Object.entries(AntDesignIcons).filter(([componentName, Icon]) => {
  return componentName.endsWith('Outlined') && (typeof Icon === 'function' || typeof Icon === 'object');
});

export const antdesignIcons: IconItem[] = antdOutlinedIcons.map(([componentName, Icon]) => {
  const baseComponentName = componentName.replace(/Outlined$/, '');
  const filledComponentName = `${baseComponentName}Filled`;
  const name = componentNameToIconName(baseComponentName);
  const line = Icon as IconComponent;
  const filled = AntDesignIcons[filledComponentName as keyof typeof AntDesignIcons] as IconComponent | undefined;

  return {
    id: `antdesign-${name}`,
    name,
    library: 'antdesign' as const,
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
