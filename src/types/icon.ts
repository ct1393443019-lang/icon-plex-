import type { ComponentType } from 'react';

export type IconLibrary =
  | 'lucide'
  | 'tabler'
  | 'remix'
  | 'phosphor'
  | 'material'
  | 'mingcute'
  | 'hugeicons'
  | 'untitled'
  | 'iconpark'
  | 'tdesign'
  | 'antdesign'
  | 'semi'
  | 'arco'
  | 'heroicons'
  | 'iconoir';
export type IconStyle = 'line' | 'filled';
export type IconComponent = ComponentType<any>;

export interface IconItem {
  id: string;
  name: string;
  library: IconLibrary;
  Icon: IconComponent;
  variants?: {
    line?: IconComponent;
    filled?: IconComponent;
  };
  keywords?: {
    en?: string[];
    zh?: string[];
  };
}
