# Icon Plex 超级图标库

Icon Plex is a Figma plugin for browsing, searching, and inserting open-source icons from multiple icon libraries. It is optimized for Chinese product designers with Chinese semantic search, brand/color icon grouping, and line/filled style switching where the source library supports it.

## Features

- 23,000+ icons from Lucide, Tabler, Remix, Phosphor, Material Symbols, MingCute, Hugeicons, Untitled UI, IconPark, TDesign, Ant Design Icons, Semi Icons, Arco Icons, Heroicons, and Iconoir.
- Chinese semantic search for product and business scenarios.
- Dedicated brand/color icon category.
- Line and filled style switching with official filled variants where available.
- Size and color controls before inserting icons into Figma.
- Click to insert and drag to drop icons.

## Development

Install dependencies:

```bash
npm install
```

Build the plugin:

```bash
npm run build
```

Run the UI build in watch mode:

```bash
npm run dev
```

Check Chinese search coverage:

```bash
npm run check:search
```

## Use In Figma

1. Run `npm run build`.
2. Open Figma Desktop.
3. Go to `Plugins` -> `Development` -> `Import plugin from manifest...`.
4. Select `manifest.json` from this project.
5. Run `Icon Plex 超级图标库` from the Development plugin menu.

## Notes

- The repository stores source code only. Build output in `dist/` is generated locally.
- Some libraries do not provide official filled variants for every icon. In those cases Icon Plex keeps the official line icon instead of generating a rough fake fill.
- Brand/color icons are detected by icon names and known brand tokens, so uncommon brand names may need future keyword additions.

## License

MIT
