import * as UntitledIcons from '@untitled-ui/icons-react';
import type { IconComponent, IconItem } from '../types/icon';
import { componentNameToIconName, iconNameToKeywords } from './naming';

export const untitledIcons: IconItem[] = Object.entries(UntitledIcons).map(([componentName, Icon]) => {
  const name = componentNameToIconName(componentName);

  return {
    id: `untitled-${name}`,
    name,
    library: 'untitled' as const,
    Icon: Icon as IconComponent,
    keywords: {
      en: iconNameToKeywords(name),
    },
  };
});
