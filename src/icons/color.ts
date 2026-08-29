import type { IconItem, IconStyle } from '../types/icon';

const brandColorByToken: Record<string, string> = {
  alipay: '#1677FF',
  amazon: '#FF9900',
  angular: '#DD0031',
  android: '#7CB342',
  apple: '#000000',
  appstore: '#0A84FF',
  behance: '#1769FF',
  bilibili: '#00A1D6',
  chrome: '#4285F4',
  codepen: '#000000',
  discord: '#5865F2',
  dribbble: '#EA4C89',
  dropbox: '#0061FF',
  facebook: '#1877F2',
  figma: '#A259FF',
  framer: '#0055FF',
  github: '#181717',
  gitlab: '#FC6D26',
  google: '#4285F4',
  instagram: '#E4405F',
  linkedin: '#0A66C2',
  linux: '#FCC624',
  mastodon: '#6364FF',
  medium: '#000000',
  messenger: '#00B2FF',
  microsoft: '#5E5E5E',
  notion: '#000000',
  openai: '#111111',
  patreon: '#FF424D',
  paypal: '#003087',
  pinterest: '#E60023',
  qq: '#000000',
  reddit: '#FF4500',
  slack: '#4A154B',
  snapchat: '#FFFC00',
  spotify: '#1DB954',
  taobao: '#FF5000',
  react: '#00D8FF',
  telegram: '#229ED9',
  tiktok: '#000000',
  twitter: '#1DA1F2',
  vue: '#42B883',
  wechat: '#07C160',
  weibo: '#E6162D',
  whatsapp: '#25D366',
  youtube: '#FF0000',
};

const colorfulTokens = new Set([
  ...Object.keys(brandColorByToken),
  'color',
  'logo',
  'brand',
  'alipay',
  'amazon',
  'android',
  'angular',
  'apple',
  'appstore',
  'behance',
  'bilibili',
  'bytedance',
  'chrome',
  'codepen',
  'discord',
  'dribbble',
  'dropbox',
  'facebook',
  'feishu',
  'figma',
  'framer',
  'github',
  'gitlab',
  'google',
  'instagram',
  'lark',
  'linkedin',
  'linux',
  'mastodon',
  'medium',
  'messenger',
  'microsoft',
  'notion',
  'openai',
  'patreon',
  'paypal',
  'pinterest',
  'qq',
  'react',
  'reddit',
  'semi',
  'slack',
  'snapchat',
  'spotify',
  'taobao',
  'tencent',
  'telegram',
  'tiktok',
  'toutiao',
  'twitter',
  'vue',
  'wechat',
  'weibo',
  'whatsapp',
  'xigua',
  'youtube',
]);

function iconTokens(icon: IconItem) {
  return icon.name.split('-').filter(Boolean);
}

export function isColorfulIcon(icon: IconItem) {
  return iconTokens(icon).some((token) => colorfulTokens.has(token));
}

export function getOriginalIconColor(icon: IconItem) {
  const tokens = iconTokens(icon);
  const matchedToken = tokens.find((token) => brandColorByToken[token]);

  return matchedToken ? brandColorByToken[matchedToken] : null;
}

export function shouldUseOriginalIconColor(icon: IconItem, iconStyle: IconStyle) {
  return iconStyle === 'filled' && isColorfulIcon(icon);
}

export function getIconPaintColor(icon: IconItem, iconStyle: IconStyle, selectedColor: string) {
  if (shouldUseOriginalIconColor(icon, iconStyle)) {
    return getOriginalIconColor(icon) ?? 'currentColor';
  }

  return selectedColor;
}
