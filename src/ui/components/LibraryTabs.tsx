import type { IconItem } from '../../types/icon';

export type LibraryFilter = 'all' | 'colorful' | IconItem['library'];

interface LibraryTabsProps {
  activeLibrary: LibraryFilter;
  onLibraryChange: (library: LibraryFilter) => void;
}

const libraryOptions: Array<{ label: string; value: LibraryFilter }> = [
  { label: '全部', value: 'all' },
  { label: '品牌/彩色', value: 'colorful' },
  { label: 'Lucide', value: 'lucide' },
  { label: 'Tabler', value: 'tabler' },
  { label: 'Remix', value: 'remix' },
  { label: 'Phosphor', value: 'phosphor' },
  { label: 'Material', value: 'material' },
  { label: 'MingCute', value: 'mingcute' },
  { label: 'Hugeicons', value: 'hugeicons' },
  { label: 'Untitled UI', value: 'untitled' },
  { label: 'IconPark', value: 'iconpark' },
  { label: 'TDesign', value: 'tdesign' },
  { label: 'AntD', value: 'antdesign' },
  { label: 'Semi', value: 'semi' },
  { label: 'Arco', value: 'arco' },
  { label: 'Heroicons', value: 'heroicons' },
  { label: 'Iconoir', value: 'iconoir' },
];

export function LibraryTabs({ activeLibrary, onLibraryChange }: LibraryTabsProps) {
  return (
    <div className="library-tabs" role="tablist" aria-label="图标库">
      {libraryOptions.map((option) => (
        <button
          key={option.value}
          className="library-tab"
          type="button"
          role="tab"
          aria-selected={activeLibrary === option.value}
          onClick={() => onLibraryChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
