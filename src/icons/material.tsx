import type { SVGProps } from 'react';
import type { IconItem, IconStyle } from '../types/icon';

const materialSvgModules = import.meta.glob<string>('../../node_modules/@material-symbols/svg-400/rounded/*.svg', {
  eager: true,
  import: 'default',
  query: '?raw',
});

const materialKeywordOverrides: Record<string, string[]> = {
  'account-circle': ['profile', 'avatar', 'account', 'user'],
  'arrow-left-alt': ['back', 'previous'],
  'arrow-right-alt': ['next', 'forward'],
  'bar-chart': ['chart', 'analytics', 'data'],
  'calendar-month': ['calendar', 'date', 'schedule'],
  'chat-bubble': ['message', 'comment', 'support'],
  'confirmation-number': ['ticket', 'coupon', 'pass'],
  'content-copy': ['copy', 'duplicate', 'clone'],
  dashboard: ['workspace', 'layout'],
  description: ['file', 'document', 'paper'],
  favorite: ['heart', 'like'],
  'filter-list': ['filter', 'sort'],
  group: ['users', 'team', 'people'],
  help: ['question', 'support'],
  home: ['house', 'dashboard'],
  'location-on': ['map-pin', 'location', 'place'],
  login: ['sign in', 'enter'],
  logout: ['sign out', 'exit'],
  mail: ['email', 'message'],
  monitoring: ['activity', 'analytics'],
  notifications: ['bell', 'alert'],
  person: ['user', 'profile', 'account'],
  'person-add': ['invite', 'add user'],
  'phone-in-talk': ['phone', 'call', 'contact'],
  'photo-camera': ['camera', 'capture'],
  schedule: ['clock', 'time', 'history'],
  search: ['find', 'query'],
  sell: ['tag', 'label', 'price'],
  settings: ['config', 'preferences'],
  'shopping-cart': ['cart', 'commerce', 'order'],
  'support-agent': ['support', 'headset', 'service'],
  sync: ['loading', 'refresh'],
  'trending-up': ['growth', 'analytics'],
  visibility: ['eye', 'view', 'visible'],
};

function getInnerSvg(svg: string) {
  return svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
}

function getIconName(path: string) {
  return (
    path
      .split('/')
      .pop()
      ?.replace(/\.svg$/, '')
      .replace(/-fill$/, '')
      .replace(/_/g, '-') ?? 'icon'
  );
}

const materialFilledSvgByName = Object.entries(materialSvgModules).reduce<Record<string, string>>((filledSvgs, [path, svg]) => {
  if (path.endsWith('-fill.svg')) {
    filledSvgs[getIconName(path)] = svg;
  }

  return filledSvgs;
}, {});

function materialIcon(svg: string, filledSvg?: string) {
  const innerSvg = getInnerSvg(svg);
  const filledInnerSvg = filledSvg ? getInnerSvg(filledSvg) : null;

  return function MaterialIcon({
    color = 'currentColor',
    iconStyle = 'line',
    size = 24,
    style,
    ...props
  }: SVGProps<SVGSVGElement> & { iconStyle?: IconStyle; size?: number | string }) {
    return (
      <svg
        {...props}
        width={size}
        height={size}
        viewBox="0 -960 960 960"
        fill={color}
        style={{ display: 'block', ...style }}
        dangerouslySetInnerHTML={{ __html: iconStyle === 'filled' && filledInnerSvg ? filledInnerSvg : innerSvg }}
      />
    );
  };
}

export const materialIcons: IconItem[] = Object.entries(materialSvgModules)
  .filter(([path]) => !path.endsWith('-fill.svg'))
  .map(([path, svg]) => {
    const name = getIconName(path);
    const tokens = name.split('-').filter(Boolean);

    return {
      id: `material-${name}`,
      name,
      library: 'material' as const,
      Icon: materialIcon(svg, materialFilledSvgByName[name]),
      keywords: {
        en: [...new Set([...(materialKeywordOverrides[name] ?? []), ...tokens])],
      },
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
