import type { IconItem } from '../types/icon';
import chineseKeywords from '../data/chinese-keywords.json';

const MAX_RESULTS = 240;
const keywordMap = chineseKeywords as Record<string, string[]>;
const preferredIconNames = new Set(['settings']);

interface RankedIcon {
  icon: IconItem;
  score: number;
}

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function tokenize(value: string) {
  return value
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
}

function getSearchableText(icon: IconItem) {
  return [icon.name, ...(icon.keywords?.en ?? [])].join(' ').toLowerCase();
}

function getChineseMatches(query: string) {
  return Object.entries(keywordMap).reduce<{ iconNames: Record<string, number>; searchTerms: Record<string, number> }>((matches, [keyword, iconNames]) => {
    if (keyword === query) {
      iconNames.forEach((iconName, index) => {
        const score = 80 - index;
        matches.iconNames[iconName] = Math.max(matches.iconNames[iconName] ?? 0, score);
        matches.searchTerms[iconName] = Math.max(matches.searchTerms[iconName] ?? 0, score - 8);
      });
    } else if (keyword.includes(query) || query.includes(keyword)) {
      iconNames.forEach((iconName, index) => {
        const score = 60 - index;
        matches.iconNames[iconName] = Math.max(matches.iconNames[iconName] ?? 0, score);
        matches.searchTerms[iconName] = Math.max(matches.searchTerms[iconName] ?? 0, score - 8);
      });
    }

    return matches;
  }, { iconNames: {}, searchTerms: {} });
}

function isFuzzyMatch(value: string, query: string) {
  if (query.length < 3) {
    return false;
  }

  let queryIndex = 0;

  for (const character of value) {
    if (character === query[queryIndex]) {
      queryIndex += 1;
    }

    if (queryIndex === query.length) {
      return true;
    }
  }

  return false;
}

function scoreEnglishMatch(icon: IconItem, query: string) {
  const searchableText = getSearchableText(icon);
  const englishKeywords = icon.keywords?.en ?? [];

  if (icon.name === query) {
    return 100;
  }

  if (englishKeywords.some((keyword) => normalize(keyword) === query)) {
    return 70;
  }

  if (icon.name.startsWith(query)) {
    return 50;
  }

  if (tokenize(icon.name).some((token) => token.startsWith(query))) {
    return 45;
  }

  if (searchableText.includes(query)) {
    return 40;
  }

  if ([icon.name, ...englishKeywords].some((value) => isFuzzyMatch(normalize(value), query))) {
    return 20;
  }

  return 0;
}

function scoreExpandedTerms(icon: IconItem, expandedTerms: Record<string, number>) {
  const searchableText = getSearchableText(icon);

  return Object.entries(expandedTerms).reduce((bestScore, [term, score]) => {
    if (icon.name === term) {
      return Math.max(bestScore, score);
    }

    if (icon.name.startsWith(`${term}-`) || icon.name.startsWith(term)) {
      return Math.max(bestScore, score - 8);
    }

    if (tokenize(icon.name).some((token) => token === term || token.startsWith(term))) {
      return Math.max(bestScore, score - 12);
    }

    if (searchableText.includes(term)) {
      return Math.max(bestScore, score - 18);
    }

    return bestScore;
  }, 0);
}

export function searchIcons(icons: IconItem[], query: string) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return icons.slice(0, MAX_RESULTS);
  }

  const chineseMatches = getChineseMatches(normalizedQuery);

  return icons
    .map((icon) => {
      const chineseScore = chineseMatches.iconNames[icon.name];
      const englishScore = scoreEnglishMatch(icon, normalizedQuery);
      const expandedScore = scoreExpandedTerms(icon, chineseMatches.searchTerms);
      const score = Math.max(chineseScore ?? 0, englishScore, expandedScore);

      if (score > 0) {
        return { icon, score };
      }

      return null;
    })
    .filter((result): result is RankedIcon => result !== null)
    .sort((a, b) => {
      const preferredScore = Number(preferredIconNames.has(b.icon.name)) - Number(preferredIconNames.has(a.icon.name));

      return b.score - a.score || preferredScore || a.icon.name.length - b.icon.name.length || a.icon.name.localeCompare(b.icon.name);
    })
    .slice(0, MAX_RESULTS)
    .map((result) => result.icon);
}
