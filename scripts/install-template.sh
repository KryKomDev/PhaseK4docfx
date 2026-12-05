#!/usr/bin/env bash
set -euo pipefail

DEST="templates/phasek4docfx"
REPO="KryKomDev/PhaseK4docfx"
VERSION="latest"
LOCAL=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dest|-d)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then echo "Missing value for $1" >&2; exit 1; fi
      DEST="$2"
      shift 2
      ;;
    --repo|-r)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then echo "Missing value for $1" >&2; exit 1; fi
      REPO="$2"
      shift 2
      ;;
    --version|-v)
      if [[ $# -lt 2 || -z "${2:-}" ]]; then echo "Missing value for $1" >&2; exit 1; fi
      VERSION="$2"
      shift 2
      ;;
    --local|-l)
      LOCAL=1
      shift
      ;;
    --help|-h)
      cat <<'EOF'
Usage: install-template.sh [options]
  -d, --dest <path>       Target directory (default: templates/phasek4docfx)
  -r, --repo <owner/repo> GitHub repository (auto-detected from git origin if omitted)
  -v, --version <tag>     Release tag or 'latest' (default: latest)
  -l, --local             Install/update from local ./template directory
EOF
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      exit 1
      ;;
  esac
done

resolve_repo() {
  if [[ -n "$REPO" ]]; then
    echo "$REPO"
    return
  fi
  if origin="$(git remote get-url origin 2>/dev/null || true)"; then
    if [[ "$origin" =~ github\.com[:/]([^/]+/[^/.]+)(\.git)?$ ]]; then
      echo "${BASH_REMATCH[1]}"
      return
    fi
  fi
  echo "Could not auto-detect GitHub repository. Pass --repo <owner/repo> or use --local." >&2
  exit 1
}

PREV_VERSION=""
if [[ -f "$DEST/.phasek4docfx-version" ]]; then
  PREV_VERSION="$(cat "$DEST/.phasek4docfx-version")"
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

INSTALLED_TAG="local"

if [[ "$LOCAL" -eq 1 ]]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  LOCAL_TEMPLATE="$(cd "$SCRIPT_DIR/.." && pwd)/template"
  if [[ ! -d "$LOCAL_TEMPLATE" ]]; then
    echo "Local template directory not found at '$LOCAL_TEMPLATE'." >&2
    exit 1
  fi
  mkdir -p "$TMP_DIR/stage"
  cp -R "$LOCAL_TEMPLATE"/. "$TMP_DIR/stage/"
else
  RESOLVED_REPO="$(resolve_repo)"
  if [[ "$VERSION" == "latest" ]]; then
    API_URL="https://api.github.com/repos/$RESOLVED_REPO/releases/latest"
  else
    API_URL="https://api.github.com/repos/$RESOLVED_REPO/releases/tags/$VERSION"
  fi

  echo "Fetching release metadata from $API_URL..."
  RELEASE_JSON="$(curl -fsSL -H "User-Agent: PhaseK4docfx-Installer" "$API_URL")"
  INSTALLED_TAG="$(printf '%s' "$RELEASE_JSON" | sed -n 's/.*"tag_name":[[:space:]]*"\([^"]*\)".*/\1/p' | head -n1)"
  ASSET_URL="$(printf '%s' "$RELEASE_JSON" | grep -Eo 'https://[^"]*phasek4docfx-template\.tar\.gz' | head -n1 || true)"

  if [[ -z "$ASSET_URL" ]]; then
    echo "Release '$INSTALLED_TAG' does not contain 'phasek4docfx-template.tar.gz'." >&2
    exit 1
  fi

  if [[ -n "$PREV_VERSION" && "$PREV_VERSION" == "$INSTALLED_TAG" ]]; then
    echo "PhaseK4docfx $INSTALLED_TAG is already installed at '$DEST'."
    exit 0
  fi

  echo "Downloading $ASSET_URL..."
  curl -fsSL "$ASSET_URL" -o "$TMP_DIR/template.tar.gz"
  mkdir -p "$TMP_DIR/stage"
  tar -xzf "$TMP_DIR/template.tar.gz" -C "$TMP_DIR/stage"
fi

rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$TMP_DIR/stage"/. "$DEST/"
printf '%s' "$INSTALLED_TAG" > "$DEST/.phasek4docfx-version"

if [[ -n "$PREV_VERSION" ]]; then
  echo "Updated PhaseK4docfx ($PREV_VERSION -> $INSTALLED_TAG) in '$DEST'."
else
  echo "Installed PhaseK4docfx ($INSTALLED_TAG) in '$DEST'."
fi

echo ""
echo "Add to your docfx.json:"
echo "  \"template\": [\"default\", \"modern\", \"$DEST\"]"
