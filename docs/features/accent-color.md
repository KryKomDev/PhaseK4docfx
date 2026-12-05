# Accent Color Customization

Configure `_accentColor` in `docfx.json` under `build.globalMetadata`:

```json
{
  "build": {
    "globalMetadata": {
      "_accentColor": "#610f7f"
    }
  }
}
```

Supported formats:
- **Hex**: `#610f7f`, `#e91e63`, `#9c27b0`
- **RGB/RGBA**: `rgb(156, 39, 176)` or `rgba(156, 39, 176, 0.8)`
- **CSS Named Colors**: `royalblue`, `forestgreen`, `darkorange`

The theme computes container backgrounds, contrast text colors, and desaturated dark-mode equivalents automatically from `_accentColor`.


## Generated Palette Tokens

| Input Format | Example | Light / Dark Behavior |
| --- | --- | --- |
| Hex | `#eae6f0` | Derives header/footer bar and accent container tones |
| RGB / RGBA | `rgb(103, 61, 145)` | Uses alpha-stripped RGB channels to compute OKLCH chroma and lightness |
| Named CSS Color | `rebeccapurple` | Resolved via CSS parser before generating `--dfx-*` custom properties |
| Neutral Grayscale / White | `#ffffff` | Keeps neutral luminance (`C < 0.015`) with pure ink-on-paper contrast |
