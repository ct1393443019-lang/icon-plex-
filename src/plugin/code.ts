import { addRecentIcon, getStoredIconState, toggleFavorite } from '../storage/storage';

interface UiReadyMessage {
  type: 'ui-ready';
}

interface SearchChangeMessage {
  type: 'search-change';
  query?: string;
}

interface InsertIconMessage {
  type: 'insert-icon';
  iconId: string;
  name: string;
  svg: string;
  size?: number;
}

interface ToggleFavoriteMessage {
  type: 'toggle-favorite';
  iconId: string;
}

type PluginMessage = UiReadyMessage | SearchChangeMessage | InsertIconMessage | ToggleFavoriteMessage;

interface IconDropMetadata {
  iconId?: string;
  name?: string;
  size?: number;
}

figma.showUI(__html__, {
  width: 920,
  height: 680,
  themeColors: true,
});

function insertIcon(message: InsertIconMessage) {
  try {
    const size = message.size ?? 24;
    const node = figma.createNodeFromSvg(message.svg);
    const center = figma.viewport.center;

    node.name = message.name;

    if (!node.parent) {
      figma.currentPage.appendChild(node);
    }

    if ('resize' in node) {
      node.resize(size, size);
    }

    node.x = center.x - size / 2;
    node.y = center.y - size / 2;
    figma.currentPage.selection = [node];
    figma.viewport.scrollAndZoomIntoView([node]);
    addRecentIcon(message.iconId)
      .then((state) => figma.ui.postMessage({ type: 'storage-state', ...state }))
      .catch(() => figma.notify('最近使用记录失败'));
    figma.ui.postMessage({ type: 'insert-complete', name: message.name });
  } catch (error) {
    figma.notify('图标插入失败');
    figma.ui.postMessage({
      type: 'insert-error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

function appendDroppedIcon(event: DropEvent) {
  const svgItem = event.items.find((item) => item.type === 'image/svg+xml');

  if (!svgItem) {
    return true;
  }

  try {
    const metadata = (event.dropMetadata ?? {}) as IconDropMetadata;
    const size = metadata.size ?? 24;
    const node = figma.createNodeFromSvg(svgItem.data);

    node.name = metadata.name ?? 'icon';
    figma.currentPage.appendChild(node);

    if ('resize' in node) {
      node.resize(size, size);
    }

    node.x = event.absoluteX - size / 2;
    node.y = event.absoluteY - size / 2;
    figma.currentPage.selection = [node];

    if (metadata.iconId) {
      addRecentIcon(metadata.iconId)
        .then((state) => figma.ui.postMessage({ type: 'storage-state', ...state }))
        .catch(() => figma.notify('最近使用记录失败'));
    }

    return false;
  } catch (error) {
    figma.notify('拖拽插入失败');
    figma.ui.postMessage({
      type: 'insert-error',
      message: error instanceof Error ? error.message : 'Unknown error',
    });
    return false;
  }
}

figma.on('drop', appendDroppedIcon);

figma.ui.onmessage = (message: PluginMessage) => {
  if (message.type === 'ui-ready') {
    figma.ui.postMessage({ type: 'plugin-ready' });
    getStoredIconState()
      .then((state) => figma.ui.postMessage({ type: 'storage-state', ...state }))
      .catch(() => figma.ui.postMessage({ type: 'storage-state', favorites: [], recent: [] }));
  }

  if (message.type === 'search-change') {
    figma.ui.postMessage({
      type: 'search-ack',
      query: message.query ?? '',
    });
  }

  if (message.type === 'insert-icon') {
    insertIcon(message);
  }

  if (message.type === 'toggle-favorite') {
    toggleFavorite(message.iconId)
      .then((state) => figma.ui.postMessage({ type: 'storage-state', ...state }))
      .catch(() => figma.notify('收藏状态保存失败'));
  }
};
