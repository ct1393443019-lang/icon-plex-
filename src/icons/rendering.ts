import type { IconItem, IconStyle } from '../types/icon';
import { getIconPaintColor, shouldUseOriginalIconColor } from './color';

export function getIconComponent(icon: IconItem, iconStyle: IconStyle) {
  return iconStyle === 'filled' ? (icon.variants?.filled ?? icon.Icon) : (icon.variants?.line ?? icon.Icon);
}

export function hasOfficialFilledVariant(icon: IconItem) {
  return Boolean(icon.variants?.filled || icon.library === 'phosphor' || icon.library === 'material' || icon.library === 'iconpark');
}

export function getIconRenderProps(icon: IconItem, iconStyle: IconStyle, color = 'currentColor', size: number | string = 24) {
  const hasOfficialFilled = iconStyle === 'filled' && hasOfficialFilledVariant(icon);
  const paintColor = getIconPaintColor(icon, iconStyle, color);
  const baseProps = {
    color: paintColor,
    size,
    strokeWidth: 2,
    xmlns: 'http://www.w3.org/2000/svg',
  };

  if (icon.library === 'phosphor') {
    return {
      ...baseProps,
      weight: iconStyle === 'filled' ? 'fill' : 'regular',
    };
  }

  if (icon.library === 'material') {
    return {
      ...baseProps,
      iconStyle,
    };
  }

  if (icon.library === 'iconpark') {
    return {
      ...baseProps,
      theme: iconStyle === 'filled' ? 'filled' : 'outline',
      fill: paintColor,
      strokeWidth: 2,
    };
  }

  if (icon.library === 'semi') {
    return {
      ...baseProps,
      ...(hasOfficialFilled ? { fill: paintColor } : {}),
      stroke: paintColor,
      strokeWidth: hasOfficialFilled ? 1.6 : 2,
      absoluteStrokeWidth: true,
    };
  }

  if (icon.library === 'hugeicons' || icon.library === 'untitled' || icon.library === 'arco' || icon.library === 'iconoir') {
    return {
      ...baseProps,
      fill: hasOfficialFilled ? paintColor : 'none',
      stroke: paintColor,
      strokeWidth: hasOfficialFilled ? 1.6 : 2,
      absoluteStrokeWidth: true,
    };
  }

  if (icon.library === 'lucide' || icon.library === 'tabler' || icon.library === 'tdesign' || icon.library === 'antdesign' || icon.library === 'heroicons') {
    return {
      ...baseProps,
      fill: 'none',
      absoluteStrokeWidth: true,
    };
  }

  return baseProps;
}

export { getIconPaintColor, shouldUseOriginalIconColor };
