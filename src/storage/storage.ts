const FAVORITES_KEY = 'icon-vault:favorites';
const RECENT_KEY = 'icon-vault:recent';
const MAX_RECENT_ICONS = 30;

export interface StoredIconState {
  favorites: string[];
  recent: string[];
}

async function getStringArray(key: string) {
  const value = await figma.clientStorage.getAsync(key);
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export async function getStoredIconState(): Promise<StoredIconState> {
  const [favorites, recent] = await Promise.all([getStringArray(FAVORITES_KEY), getStringArray(RECENT_KEY)]);
  return { favorites, recent };
}

export async function toggleFavorite(iconId: string): Promise<StoredIconState> {
  const state = await getStoredIconState();
  const favorites = state.favorites.includes(iconId)
    ? state.favorites.filter((item) => item !== iconId)
    : [iconId, ...state.favorites];

  await figma.clientStorage.setAsync(FAVORITES_KEY, favorites);
  return { ...state, favorites };
}

export async function addRecentIcon(iconId: string): Promise<StoredIconState> {
  const state = await getStoredIconState();
  const recent = [iconId, ...state.recent.filter((item) => item !== iconId)].slice(0, MAX_RECENT_ICONS);

  await figma.clientStorage.setAsync(RECENT_KEY, recent);
  return { ...state, recent };
}
