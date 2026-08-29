import * as HugeFreeIcons from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const hugeiconsIcons: IconItem[] = Object.entries(HugeFreeIcons)
  .filter(([exportName]) => exportName.endsWith('FreeIcons'))
  .map(([exportName, icon]) => {
    const name = componentNameToIconName(exportName.replace(/FreeIcons$/, ''));
    const iconData = icon as IconSvgElement;
    const Icon = (props: Record<string, unknown>) => <HugeiconsIcon icon={iconData} {...props} />;

    return {
      id: `hugeicons-${name}`,
      name,
      library: 'hugeicons' as const,
      Icon,
      keywords: {
        en: iconNameToKeywords(name),
      },
    };
  });
