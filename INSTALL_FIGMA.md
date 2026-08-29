# Icon Plex 超级图标库 Figma 安装教程

这份教程适用于把 Icon Plex 作为 Figma 本地开发插件安装使用。

## 你会收到什么

请确认压缩包解压后包含这些文件：

```text
Icon-Plex-Figma-Plugin/
├── manifest.json
├── dist/
│   ├── code.js
│   └── ui.html
└── INSTALL_FIGMA.md
```

其中 `manifest.json` 是 Figma 识别插件的入口文件，`dist/` 是插件已经构建好的运行文件。

## 安装步骤

1. 解压 `Icon-Plex-Figma-Plugin.zip`。
2. 打开 Figma 桌面版。
3. 在顶部菜单选择 `Plugins` -> `Development` -> `Import plugin from manifest...`。
4. 在弹出的文件选择窗口里，进入解压后的文件夹。
5. 选择 `manifest.json`。
6. 导入成功后，再次打开 `Plugins` -> `Development`。
7. 点击 `Icon Plex 超级图标库` 即可运行。

## 使用方式

- 点击图标：直接插入到当前 Figma 画板。
- 拖拽图标：拖到指定位置后释放。
- 搜索框：支持中文业务词、功能词和部分模糊语义搜索。
- 图标库标签：可以切换 Lucide、Tabler、Remix、Phosphor、Material、MingCute、AntD、Semi 等图库。
- `品牌/彩色`：集中浏览品牌、Logo、彩色相关图标。
- 右侧面板：可以调整尺寸、颜色，以及线型/面型。

## 常见问题

### 导入时应该选哪个文件？

选择解压后文件夹里的 `manifest.json`，不要选择 `dist/code.js` 或 `dist/ui.html`。

### 为什么不能只发 manifest.json？

不能。`manifest.json` 只是入口配置，插件真正运行需要同级目录下的 `dist/code.js` 和 `dist/ui.html`。

### 为什么 GitHub 上下载源码后不能直接在 Figma 运行？

源码仓库默认不提交 `dist/` 构建产物。开发者需要先运行：

```bash
npm install
npm run build
```

然后再在 Figma 里导入 `manifest.json`。

### Windows 用户可以安装吗？

可以。只要解压后的目录结构不变，并在 Figma 桌面版里导入 `manifest.json` 即可。

### 插件更新后怎么重新安装？

如果收到新版压缩包：

1. 解压新版压缩包。
2. 在 Figma 中重新选择新版文件夹里的 `manifest.json`。
3. 如果 Figma 仍打开旧版本，请关闭插件窗口后重新运行。

## 发送给别人的方式

直接发送完整的 `Icon-Plex-Figma-Plugin.zip`。对方解压后按照本教程导入 `manifest.json` 即可。
