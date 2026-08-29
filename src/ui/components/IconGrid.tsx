import type { IconItem, IconStyle } from '../../types/icon';
import { IconTile } from './IconTile';

interface IconGridProps {
  favoriteIconIds: string[];
  iconStyle: IconStyle;
  icons: IconItem[];
  onIconDragEnd: (iconId: string, clientX: number, clientY: number) => void;
  onFavoriteToggle: (iconId: string) => void;
  onIconSelect: (iconId: string) => void;
}

export function IconGrid({ favoriteIconIds, iconStyle, icons, onIconDragEnd, onFavoriteToggle, onIconSelect }: IconGridProps) {
  if (icons.length === 0) {
    return (
      <section className="icon-grid empty-state" aria-label="图标结果">
        <p>没有找到匹配的图标</p>
      </section>
    );
  }

  return (
    <section className="icon-grid" aria-label="图标结果">
      {icons.map((icon) => (
        <IconTile
          key={icon.id}
          icon={icon}
          iconStyle={iconStyle}
          isFavorite={favoriteIconIds.includes(icon.id)}
          onDragEnd={onIconDragEnd}
          onFavoriteToggle={onFavoriteToggle}
          onSelect={onIconSelect}
        />
      ))}
    </section>
  );
}
