# PhaseK4docfx

A Terminal UI (TUI) styled DocFX template layered over `modern`, featuring dynamic accent theming, customizable callouts, theme-responsive and sized Markdown images, and a namespace-centric API explorer.

## Features

- **Accent Color** ([spec](specs/accent-color.md)): Set `_accentColor` (Hex, `rgb()`/`rgba()`, or CSS named color) in `docfx.json` to dynamically theme light and dark modes.
- **Custom Callouts** ([spec](specs/custom-callouts.md)): Override predefined callout headings (`_calloutNoteHeading`, etc.) and accent colors (`_calloutNoteColor`, etc.), configure `_calloutOutlineStyle`, or add custom callouts with `_customCallouts` and Material Symbols Sharp icons.
- **Typography & Headings** ([spec](specs/typography.md)): Customize `_contentFont`, load external/local `_fontSources`, adjust `_headingSpacing`, and configure heading sizes, capitalization, and colors with `_headings`.
- **Responsive Images & Sizing** ([spec](specs/responsive-images.md)): Use `?[alt](light-url)(dark-url)`, `.light-theme-only`/`.dark-theme-only`, and `{width=... height=...}`.
- **Reworked API Layout** ([spec](specs/reworked-api-layout.md)): Set `_reworkedApiLayout: true` for a full-width Namespaces Explorer with member-count badges, background-loaded descriptions, and a flattened active-namespace sidebar TOC.
- **Custom 404 Page** ([spec](specs/custom-404.md)): Automatically emits a TUI-styled `404.html` using your `_accentColor`, navbar, and footer, with customizable copy via `_notFound`.

## Install / Update Template

Use the installer script to install or update the template in your documentation project:

**PowerShell (Windows):**

```powershell
.\scripts\install-template.ps1 -Repo <owner/repo> -Destination templates/phasek4docfx
```

**Bash (Linux / macOS):**

```bash
./scripts/install-template.sh --repo <owner/repo> --dest templates/phasek4docfx
```

Or install directly from a local clone with `-Local` / `--local`. Re-running the same command updates the installed template to the latest release (or pin a release with `-Version v1.0.0` / `--version v1.0.0`).

Then reference the template in `docfx.json`:

```json
{
  "build": {
    "template": ["default", "modern", "templates/phasek4docfx"],
    "globalMetadata": {
      "_accentColor": "#cba6f7",
      "_reworkedApiLayout": true
    }
  }
}
```

## Local Docs Preview

```powershell
dotnet build src/PhaseK4docfx.Sample/PhaseK4docfx.Sample.csproj
docfx docs/docfx.json --serve
```

## Releases & Deployment

- **Docs**: `.github/workflows/deploy-docs.yml` builds `docs/` and deploys to GitHub Pages on pushes to `main`.
- **Template Releases**: `.github/workflows/release-template.yml` packages `template/` into `phasek4docfx-template.zip` and `phasek4docfx-template.tar.gz` on `v*` tags.
