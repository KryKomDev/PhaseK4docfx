# Custom 404 Page

PhaseK4docfx includes a built-in, TUI-styled `404.html` page that is automatically copied to the root of `_site/` during `docfx build` with no extra configuration required.

## Features

* **Dynamic Accent Theming**: Automatically applies your configured `_accentColor` palette in both light and dark modes (cached in `localStorage` as `phasek4docfx-accent-css` and fetched from `/index.html` + `/public/md3-theme.js` on cold visits).
* **Site Navbar & Footer**: Keeps your documentation site's logo, `_appName`, top-level navigation links (from `/toc.json`), theme toggle, and `_appFooter` (from `/index.html`).
* **Self-Contained Fallback**: Uses inline styles and root-relative paths so deeply nested broken URLs render cleanly without broken asset links.
* **Excluded from Search**: Marked with `<meta name="robots" content="noindex">` and omitted from the DocFX search index.

## Customizing Text

Override any subset of the default 404 copy under `globalMetadata._notFound` in your `docfx.json`:

```json
{
  "build": {
    "globalMetadata": {
      "_notFound": {
        "title": "404 — Page Not Found",
        "statusLabel": "Status",
        "badge": "HTTP 404",
        "code": "404",
        "heading": "Page not found",
        "message": "The requested documentation page could not be located. It may have been moved, renamed, or deleted.",
        "homeLabel": "Go Home",
        "backLabel": "Go Back"
      }
    }
  }
}
```

### Supported Properties

| Property | Default | Description |
| :--- | :--- | :--- |
| `title` | `"404 — Page Not Found"` | Document `<title>` (automatically suffixed with `\| <_appName>` when available). |
| `statusLabel` | `"Status"` | Left-side label in the panel titlebar. |
| `badge` | `"HTTP 404"` | Bracketed status badge in the panel titlebar. |
| `code` | `"404"` | Large error code displayed above the heading. |
| `heading` | `"Page not found"` | Main `<h1>` heading. |
| `message` | `"The requested documentation page could not be located. It may have been moved, renamed, or deleted."` | Body description shown above the requested path. |
| `homeLabel` | `"Go Home"` | Label for the primary link back to `/`. |
| `backLabel` | `"Go Back"` | Label for the secondary history back button. |

You can also edit `DEFAULT_404_TEXT` directly inside `template/404.html` if you prefer static defaults.

## Local Preview

DocFX's built-in `docfx --serve` dev server returns a generic HTTP 404 response for missing paths rather than falling back to `404.html`.

* View the page directly at `http://localhost:8080/404.html`.
* To test automatic 404 fallback locally, serve `_site/` with a static server that supports `404.html` fallback (for example, `npx serve docs/_site`).

Production static hosts such as **GitHub Pages**, **Netlify**, **Cloudflare Pages**, and **Vercel** automatically serve `404.html` from the site root on missing routes.
