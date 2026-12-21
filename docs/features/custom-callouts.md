# Customizing Callouts

PhaseK4docfx supports overriding predefined callout headings and accent colors, and defining custom callouts with custom accent colors and Material Symbols Sharp icons.

## Predefined Callouts

Override predefined callout headings with `_calloutNoteHeading`, `_calloutTipHeading`, `_calloutImportantHeading`, `_calloutWarningHeading`, and `_calloutCautionHeading`, and override their accent colors with `_calloutNoteColor`, `_calloutTipColor`, `_calloutImportantColor`, `_calloutWarningColor`, and `_calloutCautionColor` in `globalMetadata`. You can also set `_calloutOutlineStyle` to `"left"`, `"full"`, `"none"`, `"solid"`, `"dashed"`, or `"dotted"`.

> [!NOTE]
> This note callout uses the overridden heading `"Did you know?"`.

> [!TIP]
> This tip callout uses the overridden heading `"Pro Tip"`.

> [!IMPORTANT]
> This important callout uses the overridden heading `"Crucial"`.

> [!WARNING]
> This warning callout uses the overridden heading `"Attention"`.

> [!CAUTION]
> This caution callout uses the overridden heading `"Danger"`.

## Custom Callout (`[!todo]`)

> [!todo]
> Verify all visual mosaic elements and test links like [Responsive Images](responsive-images.md) inside custom callouts.

## Configuration Reference

### Predefined Callout Headings

```json
{
  "build": {
    "globalMetadata": {
      "_calloutNoteHeading": "Did you know?",
      "_calloutTipHeading": "Pro Tip",
      "_calloutImportantHeading": "Crucial",
      "_calloutWarningHeading": "Attention",
      "_calloutCautionHeading": "Danger"
    }
  }
}
```

### Predefined Callout Accent Colors

```json
{
  "build": {
    "globalMetadata": {
      "_calloutNoteColor": "#2196f3",
      "_calloutTipColor": "#4caf50",
      "_calloutImportantColor": "#9c27b0",
      "_calloutWarningColor": "#ff9800",
      "_calloutCautionColor": "#f44336"
    }
  }
}
```

Each property accepts any color format supported by [Accent Color](accent-color.md) (hex, `rgb()`/`rgba()`, or CSS named colors). Any predefined callout without an override keeps its default theme styling.

### Callout Outline Style

```json
{
  "build": {
    "globalMetadata": {
      "_calloutOutlineStyle": "full"
    }
  }
}
```

Supported values:
* **`"left"`** *(default)*: Left border only (`2px dashed` on neutral callouts, `2px solid` on `TIP` and custom-colored callouts).
* **`"full"`**: Full 4-sided `1px solid` outline around the callout.
* **`"none"`**: No outline border.
* **`"solid"`**: Left `2px solid` border on all callouts.
* **`"dashed"`**: Left `2px dashed` border on all callouts.
* **`"dotted"`**: Left `2px dotted` border on all callouts.

### Adding Custom Callout Blocks

1. Map the custom alert keyword in `markdownEngineProperties.alerts`:

```json
{
  "build": {
    "markdownEngineProperties": {
      "alerts": {
        "todo": "alert alert-todo todo"
      }
    }
  }
}
```

2. Configure style properties under `globalMetadata._customCallouts`:

```json
{
  "build": {
    "globalMetadata": {
      "_customCallouts": [
        {
          "name": "todo",
          "heading": "Things to Do",
          "color": "#e91e63",
          "icon": "checklist",
          "outlineStyle": "full"
        }
      ]
    }
  }
}
```

Each entry supports:
* **`name`**: The CSS class name mapped in step 1 (e.g. `todo`).
* **`heading`**: The heading title text to display on the callout.
* **`color`**: The border, heading, and link accent color.
* **`icon`**: The Google Material Symbols name for the callout icon.
* **`outlineStyle`** *(optional)*: Overrides `_calloutOutlineStyle` for this callout (`"left"`, `"full"`, `"none"`, `"solid"`, `"dashed"`, or `"dotted"`).
