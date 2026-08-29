import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getIconComponent, getIconPaintColor, getIconRenderProps } from '../icons/rendering';
import type { IconItem, IconStyle } from '../types/icon';

const DEFAULT_ICON_SIZE = 24;
const DEFAULT_ICON_COLOR = '#1F1F1F';

function upsertSvgAttribute(svg: string, attribute: string, value: string | number) {
  const escapedValue = String(value);
  const attributePattern = new RegExp(`\\s${attribute}="[^"]*"`);

  if (attributePattern.test(svg)) {
    return svg.replace(attributePattern, ` ${attribute}="${escapedValue}"`);
  }

  return svg.replace('<svg', `<svg ${attribute}="${escapedValue}"`);
}

function toFigmaSvg(markup: string, color: string, size: number) {
  const svgMatch = markup.match(/<svg[\s\S]*<\/svg>/);
  const svg = (svgMatch?.[0] ?? markup).replace(/currentColor/g, color);

  return [
    ['xmlns', 'http://www.w3.org/2000/svg'],
    ['width', size],
    ['height', size],
    ['color', color],
  ].reduce((normalizedSvg, [attribute, value]) => {
    return upsertSvgAttribute(normalizedSvg, String(attribute), value);
  }, svg);
}

export function renderIconSvg(icon: IconItem, color = DEFAULT_ICON_COLOR, iconStyle: IconStyle = 'line') {
  const paintColor = getIconPaintColor(icon, iconStyle, color);
  const markup = renderToStaticMarkup(createElement(getIconComponent(icon, iconStyle), getIconRenderProps(icon, iconStyle, color, DEFAULT_ICON_SIZE)));

  return toFigmaSvg(markup, paintColor, DEFAULT_ICON_SIZE);
}
