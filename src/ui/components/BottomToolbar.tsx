import { useEffect, useState } from 'react';
import type { IconStyle } from '../../types/icon';

interface BottomToolbarProps {
  iconColor: string;
  iconSize: number;
  iconStyle: IconStyle;
  onIconColorChange: (color: string) => void;
  onIconSizeChange: (size: number) => void;
  onIconStyleChange: (style: IconStyle) => void;
}

const sizeOptions = [16, 20, 24, 32, 40, 48];

function clampSize(size: number) {
  if (!Number.isFinite(size)) {
    return 24;
  }

  return Math.min(Math.max(Math.round(size), 8), 256);
}

function normalizeHexColor(color: string) {
  const normalizedColor = color.trim();

  if (/^#[0-9a-fA-F]{6}$/.test(normalizedColor)) {
    return normalizedColor.toUpperCase();
  }

  if (/^[0-9a-fA-F]{6}$/.test(normalizedColor)) {
    return `#${normalizedColor.toUpperCase()}`;
  }

  return null;
}

export function BottomToolbar({ iconColor, iconSize, iconStyle, onIconColorChange, onIconSizeChange, onIconStyleChange }: BottomToolbarProps) {
  const [hexDraft, setHexDraft] = useState(iconColor);

  useEffect(() => {
    setHexDraft(iconColor);
  }, [iconColor]);

  function commitHexValue(value: string) {
    const normalizedColor = normalizeHexColor(value);

    if (normalizedColor) {
      onIconColorChange(normalizedColor);
      setHexDraft(normalizedColor);
    } else {
      setHexDraft(iconColor);
    }
  }

  return (
    <footer className="bottom-toolbar" aria-label="图标设置">
      <div className="toolbar-group style-toolbar-group">
        <span className="toolbar-label" id="icon-style-label">
          Style
        </span>
        <div className="style-segmented" role="group" aria-labelledby="icon-style-label">
          <button
            className="style-option"
            type="button"
            aria-pressed={iconStyle === 'line'}
            onClick={() => onIconStyleChange('line')}
          >
            线型
          </button>
          <button
            className="style-option"
            type="button"
            aria-pressed={iconStyle === 'filled'}
            onClick={() => onIconStyleChange('filled')}
          >
            面型
          </button>
        </div>
      </div>

      <div className="toolbar-group">
        <label className="toolbar-label" htmlFor="icon-size">
          Size
        </label>
        <div className="size-control">
          <select
            id="icon-size"
            className="size-select"
            value={sizeOptions.includes(iconSize) ? iconSize : 'custom'}
            onChange={(event) => {
              if (event.target.value !== 'custom') {
                onIconSizeChange(Number(event.target.value));
              }
            }}
          >
            {sizeOptions.map((size) => (
              <option key={size} value={size}>
                {size}px
              </option>
            ))}
            <option value="custom">自定义</option>
          </select>
          <input
            className="size-input"
            inputMode="numeric"
            min={8}
            max={256}
            type="number"
            value={iconSize}
            aria-label="自定义图标尺寸"
            onChange={(event) => onIconSizeChange(clampSize(Number(event.target.value)))}
          />
        </div>
      </div>

      <div className="toolbar-group">
        <label className="toolbar-label" htmlFor="icon-color">
          Color
        </label>
        <div className="color-control">
          <input
            id="icon-color"
            className="color-picker"
            type="color"
            value={iconColor}
            aria-label="图标颜色"
            onChange={(event) => onIconColorChange(event.target.value.toUpperCase())}
          />
          <input
            className="hex-input"
            maxLength={7}
            value={hexDraft}
            aria-label="HEX 图标颜色"
            onChange={(event) => setHexDraft(event.target.value)}
            onBlur={(event) => commitHexValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                commitHexValue(event.currentTarget.value);
              }
            }}
          />
        </div>
      </div>
    </footer>
  );
}
