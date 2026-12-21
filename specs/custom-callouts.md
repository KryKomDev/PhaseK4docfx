# Customizing Callouts

Dokfx supports custom callout/alert blocks, allowing you to edit the headings of standard callout panels or define entirely new callouts with customized colors and icons.

## Predefined Callouts Heading Customization

You can customize the heading text of the predefined callout blocks (Note, Tip, Important, Warning, Caution) by defining metadata properties inside `globalMetadata` in your `docfx.json`:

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

## Predefined Callouts Accent Color Customization

You can customize the accent color (border, heading, icon, links, and derived background tint in both light and dark modes) of the predefined callout blocks by defining metadata properties inside `globalMetadata` in your `docfx.json`:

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

Each property accepts any color format supported by [`_accentColor`](accent-color.md) (hex, `rgb()`/`rgba()`, or CSS named colors). Any predefined callout without an override keeps its default theme styling.

## Callout Outline Style

You can configure the border/outline style of callouts globally with `_calloutOutlineStyle` in `globalMetadata`:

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

## Adding Custom Callout Blocks

You can define entirely new, custom callout blocks by mapping the block keyword to CSS classes in `markdownEngineProperties.alerts`, and styling it via `globalMetadata._customCallouts`:

### 1. Map the custom alert keyword inside `docfx.json`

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

### 2. Configure style properties under `globalMetadata._customCallouts` in `docfx.json`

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

### Callout Properties

Each entry in the `_customCallouts` array supports the following properties:

* **`name`**: The CSS class name mapped in step 1 (e.g. `todo`).
* **`heading`**: The heading title text to display on the callout.
* **`color`**: The border, heading, and link accent color.
* **`icon`**: The Google Material Symbols name for the callout icon.
* **`outlineStyle`** *(optional)*: Overrides `_calloutOutlineStyle` for this callout (`"left"`, `"full"`, `"none"`, `"solid"`, `"dashed"`, or `"dotted"`).
