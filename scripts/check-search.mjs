import { readdirSync, readFileSync } from 'node:fs';
import * as AntDesignIcons from '@ant-design/icons';
import * as HeroOutlineIcons from '@heroicons/react/24/outline';
import * as HugeFreeIcons from '@hugeicons/core-free-icons';
import * as IconParkIcons from '@icon-park/react';
import * as IconoirRegularIcons from 'iconoir-react/regular';
import * as MingcuteRegular from '@mingcute/react/core-regular';
import * as PhosphorIcons from '@phosphor-icons/react';
import * as RemixIcons from '@remixicon/react';
import * as TDesignIcons from 'tdesign-icons-react';
import * as UntitledIcons from '@untitled-ui/icons-react';

const keywords = JSON.parse(readFileSync(new URL('../src/data/chinese-keywords.json', import.meta.url), 'utf8'));
const preferredIconNames = new Set(['settings']);
const iconsDir = new URL('../src/icons/', import.meta.url);
const iconSources = readdirSync(iconsDir)
  .filter((fileName) => /\.(ts|tsx)$/.test(fileName) && fileName !== 'index.ts')
  .map((fileName) => readFileSync(new URL(fileName, iconsDir), 'utf8'));

function componentNameToIconName(componentName) {
  return componentName
    .replace(/^Icon/, '')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Za-z])(\d+)/g, '$1-$2')
    .replace(/(\d+)([A-Za-z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

const materialIconNames = readdirSync(new URL('../node_modules/@material-symbols/svg-400/rounded/', import.meta.url))
  .filter((fileName) => fileName.endsWith('.svg') && !fileName.endsWith('-fill.svg'))
  .map((fileName) => fileName.replace(/\.svg$/, '').replace(/_/g, '-'));
const remixIconNames = Object.entries(RemixIcons)
  .filter(([componentName, Icon]) => componentName.startsWith('Ri') && componentName.endsWith('Line') && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName]) => componentNameToIconName(componentName.replace(/^Ri/, '').replace(/Line$/, '')));
const phosphorIconNames = Object.entries(PhosphorIcons)
  .filter(([componentName, Icon]) => !componentName.endsWith('Icon') && /^[A-Z]/.test(componentName) && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName]) => componentNameToIconName(componentName));
const mingcuteIconNames = Object.keys(MingcuteRegular)
  .filter((componentName) => componentName.endsWith('Regular'))
  .map((componentName) => componentNameToIconName(componentName.replace(/Regular$/, '')));
const hugeiconsIconNames = Object.keys(HugeFreeIcons)
  .filter((exportName) => exportName.endsWith('FreeIcons'))
  .map((exportName) => componentNameToIconName(exportName.replace(/FreeIcons$/, '')));
const untitledIconNames = Object.keys(UntitledIcons).map(componentNameToIconName);
const iconparkIconNames = Object.entries(IconParkIcons)
  .filter(([, Icon]) => typeof Icon === 'function')
  .map(([componentName]) => componentNameToIconName(componentName));
const tdesignIconNames = Object.entries(TDesignIcons)
  .filter(([componentName, Icon]) => componentName.endsWith('Icon') && !componentName.endsWith('FilledIcon') && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName]) => componentNameToIconName(componentName.replace(/Icon$/, '')));
const antdesignIconNames = Object.entries(AntDesignIcons)
  .filter(([componentName, Icon]) => componentName.endsWith('Outlined') && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName]) => componentNameToIconName(componentName.replace(/Outlined$/, '')));
const semiIconSource = readFileSync(new URL('../node_modules/@douyinfe/semi-icons/lib/es/icons/index.js', import.meta.url), 'utf8');
const semiIconNames = [...semiIconSource.matchAll(/export \{ default as (Icon[A-Za-z0-9]+) \}/g)]
  .map((match) => match[1])
  .filter((componentName) => !componentName.endsWith('Filled') && !componentName.endsWith('Stroked'))
  .map(componentNameToIconName);
const arcoIconSource = readFileSync(new URL('../node_modules/@arco-design/web-react/icon/index.es.js', import.meta.url), 'utf8');
const arcoIconNames = [...arcoIconSource.matchAll(/export \{ default as (Icon[A-Za-z0-9]+) \}/g)]
  .map((match) => match[1])
  .filter((componentName) => !componentName.endsWith('Fill'))
  .map(componentNameToIconName);
const heroiconsIconNames = Object.keys(HeroOutlineIcons).map((componentName) => componentNameToIconName(componentName.replace(/Icon$/, '')));
const iconoirIconNames = Object.entries(IconoirRegularIcons)
  .filter(([componentName, Icon]) => /^[A-Z]/.test(componentName) && (typeof Icon === 'function' || typeof Icon === 'object'))
  .map(([componentName]) => componentNameToIconName(componentName));
const generatedIcons = [
  ...materialIconNames.map((name) => ['material', name]),
  ...remixIconNames.map((name) => ['remix', name]),
  ...phosphorIconNames.map((name) => ['phosphor', name]),
  ...mingcuteIconNames.map((name) => ['mingcute', name]),
  ...hugeiconsIconNames.map((name) => ['hugeicons', name]),
  ...untitledIconNames.map((name) => ['untitled', name]),
  ...iconparkIconNames.map((name) => ['iconpark', name]),
  ...tdesignIconNames.map((name) => ['tdesign', name]),
  ...antdesignIconNames.map((name) => ['antdesign', name]),
  ...semiIconNames.map((name) => ['semi', name]),
  ...arcoIconNames.map((name) => ['arco', name]),
  ...heroiconsIconNames.map((name) => ['heroicons', name]),
  ...iconoirIconNames.map((name) => ['iconoir', name]),
];
const iconIds = new Set([
  ...iconSources.flatMap((source) => [...source.matchAll(/id: '([^']+)'/g)].map((match) => match[1])),
  ...generatedIcons.map(([library, name]) => `${library}-${name}`),
]);
const iconNames = new Set([
  ...iconSources.flatMap((source) => [...source.matchAll(/name: '([^']+)'/g)].map((match) => match[1])),
  ...generatedIcons.map(([, name]) => name),
]);

const missingTargets = [];
for (const [keyword, targets] of Object.entries(keywords)) {
  for (const target of targets) {
    if (!iconNames.has(target)) {
      missingTargets.push(`${keyword} -> ${target}`);
    }
  }
}

const synonymCases = {
  '个人中心': 'user',
  '账号': 'user',
  '账户': 'user',
  '我的': 'user',
  '会员': 'user',
  '配置': 'settings',
  '查询': 'search',
  '新增': 'plus',
  '数据分析': 'bar-chart-3',
  '工作台': 'layout-dashboard',
  '电量': 'battery',
  '充电': 'battery-charging',
  '电源': 'power',
  '安全': 'lock',
  '风控': 'shield',
  '报表': 'file-text',
  '审批': 'check',
  '组织架构': 'users',
  '物流': 'local-shipping',
  '库存': 'archive',
  '客服工单': 'ticket',
  '营销': 'tag',
  '会员等级': 'star',
};

const failedCases = Object.entries(synonymCases).filter(([keyword, expected]) => {
  return !keywords[keyword]?.includes(expected);
});

function normalize(value) {
  return value.trim().toLowerCase();
}

function tokenize(value) {
  return value
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
}

function isFuzzyMatch(value, query) {
  if (query.length < 3) return false;

  let queryIndex = 0;
  for (const character of value) {
    if (character === query[queryIndex]) queryIndex += 1;
    if (queryIndex === query.length) return true;
  }

  return false;
}

function getEnglishKeywords(iconName) {
  const source = iconSources.find((iconSource) => iconSource.includes(`name: '${iconName}'`));
  const match = source?.match(new RegExp(`name: '${iconName}'.*?keywords: \\{ en: \\[([^\\]]*)\\] \\}`));
  if (!match) return [];

  return [...match[1].matchAll(/'([^']+)'/g)].map((item) => item[1]);
}

function getChineseMatches(query) {
  return Object.entries(keywords).reduce((matches, [keyword, iconTargets]) => {
    if (keyword === query) {
      iconTargets.forEach((iconName, index) => {
        const score = 80 - index;
        matches.iconNames[iconName] = Math.max(matches.iconNames[iconName] ?? 0, score);
        matches.searchTerms[iconName] = Math.max(matches.searchTerms[iconName] ?? 0, score - 8);
      });
    } else if (keyword.includes(query) || query.includes(keyword)) {
      iconTargets.forEach((iconName, index) => {
        const score = 60 - index;
        matches.iconNames[iconName] = Math.max(matches.iconNames[iconName] ?? 0, score);
        matches.searchTerms[iconName] = Math.max(matches.searchTerms[iconName] ?? 0, score - 8);
      });
    }

    return matches;
  }, { iconNames: {}, searchTerms: {} });
}

function scoreEnglishMatch(iconName, query) {
  const englishKeywords = getEnglishKeywords(iconName);
  const searchableText = [iconName, ...englishKeywords].join(' ').toLowerCase();

  if (iconName === query) return 100;
  if (englishKeywords.some((keyword) => normalize(keyword) === query)) return 70;
  if (iconName.startsWith(query)) return 50;
  if (tokenize(iconName).some((token) => token.startsWith(query))) return 45;
  if (searchableText.includes(query)) return 40;
  if ([iconName, ...englishKeywords].some((value) => isFuzzyMatch(normalize(value), query))) return 20;

  return 0;
}

function scoreExpandedTerms(iconName, expandedTerms) {
  const englishKeywords = getEnglishKeywords(iconName);
  const searchableText = [iconName, ...englishKeywords].join(' ').toLowerCase();

  return Object.entries(expandedTerms).reduce((bestScore, [term, score]) => {
    if (iconName === term) return Math.max(bestScore, score);
    if (iconName.startsWith(`${term}-`) || iconName.startsWith(term)) return Math.max(bestScore, score - 8);
    if (tokenize(iconName).some((token) => token === term || token.startsWith(term))) return Math.max(bestScore, score - 12);
    if (searchableText.includes(term)) return Math.max(bestScore, score - 18);
    return bestScore;
  }, 0);
}

function searchIconNames(query) {
  const normalizedQuery = normalize(query);
  const chineseMatches = getChineseMatches(normalizedQuery);

  return [...iconNames]
    .map((iconName) => {
      const score = Math.max(
        chineseMatches.iconNames[iconName] ?? 0,
        scoreEnglishMatch(iconName, normalizedQuery),
        scoreExpandedTerms(iconName, chineseMatches.searchTerms),
      );
      return score > 0 ? { iconName, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => {
      const preferredScore = Number(preferredIconNames.has(b.iconName)) - Number(preferredIconNames.has(a.iconName));
      return b.score - a.score || preferredScore || a.iconName.length - b.iconName.length || a.iconName.localeCompare(b.iconName);
    })
    .map((result) => result.iconName);
}

const rankingCases = [
  ['user', ['user']],
  ['sett', ['settings']],
  ['用户', ['user', 'users', 'circle-user']],
  ['个人中心', ['user', 'circle-user']],
  ['账号', ['user', 'circle-user']],
  ['数据分析', ['bar-chart-3', 'pie-chart']],
  ['客服', ['headphones', 'message-circle']],
  ['电量', ['battery', 'battery-full', 'battery-medium']],
  ['充电', ['battery-charging', 'smartphone-charging']],
  ['安全', ['lock', 'shield']],
  ['报表', ['file-text', 'bar-chart-3']],
  ['审批', ['check', 'approval']],
  ['物流', ['local-shipping', 'package']],
  ['营销', ['tag', 'ticket']],
  ['会员等级', ['star', 'badge']],
];

const failedRankingCases = rankingCases.filter(([query, expectedPrefix]) => {
  const actualPrefix = searchIconNames(query).slice(0, expectedPrefix.length);
  return expectedPrefix.some((expected, index) => actualPrefix[index] !== expected);
});

if (missingTargets.length > 0 || failedCases.length > 0 || failedRankingCases.length > 0) {
  console.error('Search check failed');
  missingTargets.forEach((item) => console.error(`missing icon target: ${item}`));
  failedCases.forEach(([keyword, expected]) => console.error(`missing synonym case: ${keyword} -> ${expected}`));
  failedRankingCases.forEach(([query, expectedPrefix]) => {
    console.error(`bad ranking: ${query} expected ${expectedPrefix.join(', ')} got ${searchIconNames(query).slice(0, expectedPrefix.length).join(', ')}`);
  });
  process.exit(1);
}

console.log(`keywords=${Object.keys(keywords).length}`);
console.log(`icons=${iconIds.size}`);
console.log('all keyword targets exist');
console.log(`synonym cases=${Object.keys(synonymCases).length}`);
console.log(`ranking cases=${rankingCases.length}`);
