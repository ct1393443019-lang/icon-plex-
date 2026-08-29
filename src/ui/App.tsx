import { FormEvent, useEffect, useState } from 'react';
import { isColorfulIcon } from '../icons/color';
import { baseIcons, loadMaterialIcons } from '../icons';
import { searchIcons } from '../search/search';
import type { IconStyle } from '../types/icon';
import { renderIconSvg } from '../utils/svg';
import { BottomToolbar } from './components/BottomToolbar';
import { IconGrid } from './components/IconGrid';
import { LibraryTabs, type LibraryFilter } from './components/LibraryTabs';

type PluginMessage =
  | { type: 'plugin-ready' }
  | { type: 'storage-state'; favorites: string[]; recent: string[] }
  | { type: 'search-ack'; query: string }
  | { type: 'insert-complete'; name: string }
  | { type: 'insert-error'; message: string };

const ICON_BATCH_SIZE = 240;

export function App() {
  const [query, setQuery] = useState('');
  const [isReady, setIsReady] = useState(false);
  const [activeLibrary, setActiveLibrary] = useState<LibraryFilter>('all');
  const [favoriteIconIds, setFavoriteIconIds] = useState<string[]>([]);
  const [iconColor, setIconColor] = useState('#1F1F1F');
  const [iconSize, setIconSize] = useState(24);
  const [iconStyle, setIconStyle] = useState<IconStyle>('line');
  const [isMaterialLoading, setIsMaterialLoading] = useState(false);
  const [materialIcons, setMaterialIcons] = useState<typeof baseIcons>([]);
  const [visibleIconCount, setVisibleIconCount] = useState(ICON_BATCH_SIZE);
  const [, setRecentIconIds] = useState<string[]>([]);
  const availableIcons = [...baseIcons, ...materialIcons];
  const sourceIcons = query ? searchIcons(availableIcons, query) : availableIcons;
  const icons = sourceIcons.filter((icon) => {
    if (activeLibrary === 'colorful') {
      return isColorfulIcon(icon);
    }

    return activeLibrary === 'all' || icon.library === activeLibrary;
  });
  const visibleIcons = icons.slice(0, visibleIconCount);
  const canShowMoreIcons = !query && visibleIconCount < icons.length;

  useEffect(() => {
    parent.postMessage({ pluginMessage: { type: 'ui-ready' } }, '*');

    window.onmessage = (event: MessageEvent<{ pluginMessage?: PluginMessage }>) => {
      const message = event.data.pluginMessage;

      if (message?.type === 'plugin-ready') {
        setIsReady(true);
      }

      if (message?.type === 'storage-state') {
        setFavoriteIconIds(message.favorites);
        setRecentIconIds(message.recent);
      }
    };
  }, []);

  useEffect(() => {
    setVisibleIconCount(ICON_BATCH_SIZE);
  }, [activeLibrary, query]);

  useEffect(() => {
    const shouldLoadMaterial = activeLibrary === 'all' || activeLibrary === 'material' || activeLibrary === 'colorful' || query.trim().length > 0;

    if (!shouldLoadMaterial || materialIcons.length > 0 || isMaterialLoading) {
      return;
    }

    setIsMaterialLoading(true);
    loadMaterialIcons()
      .then((loadedMaterialIcons) => setMaterialIcons(loadedMaterialIcons))
      .finally(() => setIsMaterialLoading(false));
  }, [activeLibrary, isMaterialLoading, materialIcons.length, query]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    parent.postMessage(
      {
        pluginMessage: {
          type: 'search-change',
          query: value,
        },
      },
      '*',
    );
  }

  function handleIconSelect(iconId: string) {
    const icon = availableIcons.find((item) => item.id === iconId);

    if (!icon) {
      return;
    }

    parent.postMessage(
      {
        pluginMessage: {
          type: 'insert-icon',
          iconId: icon.id,
          name: icon.name,
          svg: renderIconSvg(icon, iconColor, iconStyle),
          size: iconSize,
        },
      },
      '*',
    );
  }

  function handleIconDragEnd(iconId: string, clientX: number, clientY: number) {
    const icon = availableIcons.find((item) => item.id === iconId);

    if (!icon || (clientX === 0 && clientY === 0)) {
      return;
    }

    parent.postMessage(
      {
        pluginDrop: {
          clientX,
          clientY,
          items: [
            {
              type: 'image/svg+xml',
              data: renderIconSvg(icon, iconColor, iconStyle),
            },
          ],
          dropMetadata: {
            iconId: icon.id,
            name: icon.name,
            size: iconSize,
          },
        },
      },
      '*',
    );
  }

  function handleFavoriteToggle(iconId: string) {
    parent.postMessage(
      {
        pluginMessage: {
          type: 'toggle-favorite',
          iconId,
        },
      },
      '*',
    );
  }

  return (
    <main className="app-shell" aria-label="Icon Plex 超级图标库">
      <header className="app-header">
        <div className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" role="img">
            <rect className="logo-tile logo-tile-large" x="4" y="4" width="11" height="11" rx="3" />
            <rect className="logo-tile logo-tile-small" x="18" y="5" width="9" height="9" rx="2.5" />
            <rect className="logo-tile logo-tile-small" x="5" y="18" width="9" height="9" rx="2.5" />
            <path className="logo-curve" d="M18.5 26.5C24 26.5 28 22.8 28 17.5" />
            <path className="logo-spark" d="M21 19h6M24 16v6" />
          </svg>
        </div>
        <div className="brand-copy">
          <h1>Icon Plex</h1>
          <span>超级图标库</span>
        </div>
        <span className="status-indicator" aria-label={isReady ? '插件已连接' : '插件连接中'} />
      </header>

      <div className="app-content">
        <section className="icon-browser" aria-label="图标浏览">
          <form className="search-form" role="search" onSubmit={handleSubmit}>
            <input
              id="icon-search"
              className="search-input"
              value={query}
              placeholder="搜索图标、功能或业务场景"
              type="search"
              autoComplete="off"
              onChange={(event) => handleQueryChange(event.target.value)}
            />
          </form>

          <LibraryTabs activeLibrary={activeLibrary} onLibraryChange={setActiveLibrary} />

          <div className="result-summary" aria-live="polite">
            {isMaterialLoading
              ? 'Material 图库加载中'
              : query
                ? `显示 ${visibleIcons.length} 个搜索结果`
                : `显示 ${visibleIcons.length} / ${icons.length} 个图标`}
          </div>

          <div className="browse-results">
            <IconGrid
              favoriteIconIds={favoriteIconIds}
              iconStyle={iconStyle}
              icons={visibleIcons}
              onIconDragEnd={handleIconDragEnd}
              onFavoriteToggle={handleFavoriteToggle}
              onIconSelect={handleIconSelect}
            />
            {canShowMoreIcons ? (
              <button className="show-more-button" type="button" onClick={() => setVisibleIconCount((count) => count + ICON_BATCH_SIZE)}>
                显示更多
              </button>
            ) : null}
          </div>
        </section>

        <BottomToolbar
          iconColor={iconColor}
          iconSize={iconSize}
          iconStyle={iconStyle}
          onIconColorChange={setIconColor}
          onIconSizeChange={setIconSize}
          onIconStyleChange={setIconStyle}
        />
      </div>
    </main>
  );
}
