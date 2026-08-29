import { getIconComponent, getIconRenderProps, hasOfficialFilledVariant } from '../../icons/rendering';
import type { IconItem, IconStyle } from '../../types/icon';

interface IconTileProps {
  icon: IconItem;
  iconStyle: IconStyle;
  isFavorite: boolean;
  onDragEnd: (iconId: string, clientX: number, clientY: number) => void;
  onFavoriteToggle: (iconId: string) => void;
  onSelect: (iconId: string) => void;
}

export function IconTile({ icon, iconStyle, isFavorite, onDragEnd, onFavoriteToggle, onSelect }: IconTileProps) {
  const PreviewIcon = getIconComponent(icon, iconStyle);
  const title = iconStyle === 'filled' && !hasOfficialFilledVariant(icon) ? `${icon.name} · 仅线型` : icon.name;
  const previewSize = icon.library === 'antdesign' || icon.library === 'semi' ? 31 : 24;
  const previewClassName = `icon-preview icon-preview--${icon.library}`;

  return (
    <article className="icon-tile" title={title}>
      <button className="favorite-button" type="button" aria-label="收藏图标" onClick={() => onFavoriteToggle(icon.id)}>
        {isFavorite ? '♥' : '♡'}
      </button>
      <button
        className="icon-action"
        type="button"
        draggable
        onClick={() => onSelect(icon.id)}
        onDragEnd={(event) => onDragEnd(icon.id, event.clientX, event.clientY)}
      >
        <PreviewIcon
          aria-hidden="true"
          className={previewClassName}
          style={{ fontSize: previewSize }}
          {...getIconRenderProps(icon, iconStyle, 'currentColor', previewSize)}
        />
        <span>{icon.name}</span>
      </button>
    </article>
  );
}
