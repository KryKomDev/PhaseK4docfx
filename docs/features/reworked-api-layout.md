# Reworked API Layout

When `_reworkedApiLayout` is enabled in `docfx.json`:

```json
{
  "build": {
    "globalMetadata": {
      "_reworkedApiLayout": true
    }
  }
}
```

1. Clicking **API** opens a full-width **Namespaces Explorer** table with member-count badges and asynchronously fetched namespace descriptions.
2. Navigating into any namespace or type flattens the left sidebar TOC to **Overview** followed only by that namespace's child types.

Open the [API Reference](../api/index.md) to see it in action.
