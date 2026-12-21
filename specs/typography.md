# Typography & Heading Customization

PhaseK4docfx lets you customize the main content font, load custom font sources (Google Fonts URLs or local font files/stylesheets), and control heading sizes, spacing, capitalization, colors, and other styles via `globalMetadata` in your `docfx.json`.

## Main Content Font

Set `_contentFont` to change the font used for article body content. Code blocks and inline code continue using the monospace font (`--dfx-font-mono`).

```json
{
  "build": {
    "globalMetadata": {
      "_contentFont": "sans"
    }
  }
}
```

Supported values:

* **`"mono"`** *(default)*: Theme monospace stack (`JetBrains Mono`, `Cascadia Mono`, `Fira Code`, etc.).
* **`"sans"`**: Sans-serif stack starting with `Inter`.
* **`"serif"`**: Serif stack (`Georgia`, `Cambria`, `Times New Roman`, etc.).
* **Custom CSS `font-family`**: Any valid CSS `font-family` string (e.g. `"\"Lora\", \"MyCustomFont\", serif"`).

## Font Sources

Use `_fontSources` to load additional fonts from external stylesheets (such as Google Fonts) or local files. The default theme Google Fonts stylesheet (`Inter`, `JetBrains Mono`, and `Material Symbols Sharp`) remains loaded for fallbacks and icons.

Each entry in `_fontSources` can be:

* A **string** URL or local stylesheet path (emitted as `<link rel="stylesheet" href="...">`).
* An **object** with `href` or `url` for a stylesheet link.
* An **object** with `family` and `src` to emit an `@font-face` rule in `<style id="phasek4docfx-custom-fonts">`.

```json
{
  "build": {
    "globalMetadata": {
      "_contentFont": "\"Lora\", \"MyCustomFont\", serif",
      "_fontSources": [
        "https://fonts.googleapis.com/css2?family=Lora:wght@400;600;700&display=swap",
        "fonts/custom-fonts.css",
        {
          "family": "MyCustomFont",
          "src": "fonts/MyCustomFont.woff2",
          "weight": "400 700",
          "style": "normal",
          "display": "swap"
        }
      ]
    }
  }
}
```

### `@font-face` Entry Properties

* **`family`** *(required)*: The `font-family` name to register.
* **`src`** *(required)*: URL or path to the font file. Relative local paths are automatically resolved against each page's depth (`_rel`); absolute, root-relative, protocol-relative, and `data:` URLs are left unchanged.
* **`format`** *(optional)*: Font format (e.g. `woff2`, `woff`, `truetype`, `opentype`). Automatically inferred from `.woff2`, `.woff`, `.ttf`, and `.otf` extensions when omitted.
* **`weight`** *(optional)*: CSS `font-weight` value or range (e.g. `400`, `"400 700"`).
* **`style`** *(optional)*: CSS `font-style` value (e.g. `"normal"`, `"italic"`).
* **`display`** *(optional)*: CSS `font-display` value. Defaults to `"swap"`.

> A single string can also be passed to `_fontSources` instead of an array.

## Heading Spacing

Scale the vertical margins around headings (`h1`–`h6`) on both desktop and mobile using multipliers in `globalMetadata`:

```json
{
  "build": {
    "globalMetadata": {
      "_headingSpacing": "relaxed",
      "_headingSpacingTop": 1.5,
      "_headingSpacingBottom": 1
    }
  }
}
```

* **`_headingSpacing`**: Applies to both top and bottom heading margins. Accepts presets or any non-negative number multiplier:
  * `"compact"`: `0.75`
  * `"normal"` *(default)*: `1`
  * `"relaxed"`: `1.35`
  * `"loose"`: `1.65`
* **`_headingSpacingTop`**: Optional override multiplier (or preset) for top margins only.
* **`_headingSpacingBottom`**: Optional override multiplier (or preset) for bottom margins only.

## Heading Sizes & Styles

Use `_headings` to customize heading sizes, capitalization, colors, weights, letter spacing, line height, and fonts globally or per level (`h1`–`h6`).

```json
{
  "build": {
    "globalMetadata": {
      "_headings": {
        "sizeScale": 1.1,
        "transform": "none",
        "color": "accent",
        "h1": {
          "size": "2rem",
          "weight": 800
        },
        "h2": {
          "transform": "uppercase",
          "letterSpacing": "0.06em"
        },
        "h4": {
          "color": {
            "light": "#4a4f63",
            "dark": "#cba6f7"
          }
        }
      }
    }
  }
}
```

### Supported Properties

Top-level properties apply to all headings (`h1`–`h6`), and nested `h1`–`h6` objects override individual levels:

* **`sizeScale`** *(top-level)*: Multiplier applied to default heading sizes on both desktop and mobile (e.g. `1.15`).
* **`size`** *(per-level)*: Explicit CSS `font-size` (e.g. `"2rem"`).
* **`transform`** *(alias: **`capitalization`**)*: CSS `text-transform` value (`"none"`, `"uppercase"`, `"lowercase"`, `"capitalize"`).
* **`color`**: One of the theme keywords (`"accent"`, `"muted"`, `"ink"`, `"body"`), any CSS color string, or an object with `{ "light": "...", "dark": "..." }`.
* **`weight`**: CSS `font-weight` (e.g. `600`, `800`).
* **`letterSpacing`**: CSS `letter-spacing` (e.g. `"0.06em"`, `"normal"`).
* **`lineHeight`**: CSS `line-height` (e.g. `1.25`).
* **`font`**: `"mono"`, `"sans"`, `"serif"`, or any CSS `font-family` string.

When `_headings` is omitted, all headings keep their default theme sizing and styles.
