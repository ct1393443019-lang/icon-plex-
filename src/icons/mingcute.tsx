import * as MingcuteFilled from '@mingcute/react/core-filled';
import * as MingcuteRegular from '@mingcute/react/core-regular';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const mingcuteIcons: IconItem[] = Object.entries(MingcuteRegular)
  .filter(([componentName]) => componentName.endsWith('Regular'))
  .map(([componentName, RegularIcon]) => {
    const baseComponentName = componentName.replace(/Regular$/, '');
    const filledComponentName = `${baseComponentName}Filled`;
    const name = componentNameToIconName(baseComponentName);
    const line = RegularIcon as IconComponent;
    const filled = MingcuteFilled[filledComponentName as keyof typeof MingcuteFilled] as IconComponent | undefined;

    return {
      id: `mingcute-${name}`,
      name,
      library: 'mingcute' as const,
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
