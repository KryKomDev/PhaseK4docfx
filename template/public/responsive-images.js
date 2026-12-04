const VALID_DIMENSION_RE = /^(?:auto|\d+(?:\.\d+)?(?:px|%|em|rem|vw|vh|ch|vmin|vmax)?)$/i;

function isInsideCode(node) {
  let cur = node.parentElement;
  while (cur) {
    const tag = cur.tagName;
    if (tag === "PRE" || tag === "CODE" || tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA") {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

export function parseSizeAttributes(attrText) {
  if (!attrText || typeof attrText !== "string") return null;
  const dims = {};
  const pairRe = /\b(width|height)\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s}]+))/gi;
  let match;
  while ((match = pairRe.exec(attrText)) !== null) {
    const key = match[1].toLowerCase();
    const rawVal = (match[2] || match[3] || match[4] || "").trim();
    if (!VALID_DIMENSION_RE.test(rawVal)) continue;
    dims[key] = /^\d+(?:\.\d+)?$/.test(rawVal) ? `${rawVal}px` : rawVal;
  }
  return Object.keys(dims).length > 0 ? dims : null;
}

export function applyDimensions(img, dims) {
  if (!dims) return;
  if (dims.width) {
    img.style.width = dims.width;
    img.style.maxWidth = "100%";
  }
  if (dims.height) {
    img.style.height = dims.height;
  } else if (dims.width) {
    img.style.height = "auto";
  }
}

function createResponsiveImg(src, alt, themeClass, dims) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt;
  img.className = `${themeClass} img-fluid`;
  applyDimensions(img, dims);
  return img;
}

/**
 * Transforms:
 * 1. ?[alt](light-url)(dark-url) and ?[alt](light-url)(dark-url){width=... height=...}
 * 2. ![alt](url){width=... height=...}
 */
export function applyResponsiveImages(root) {
  if (!root) return;

  // Pass 1: Responsive images ?[alt](light)(dark){...}
  const anchors = Array.from(root.querySelectorAll("a[href]"));
  for (const anchor of anchors) {
    if (isInsideCode(anchor)) continue;
    const prev = anchor.previousSibling;
    const next = anchor.nextSibling;
    if (!prev || prev.nodeType !== Node.TEXT_NODE) continue;
    if (!next || next.nodeType !== Node.TEXT_NODE) continue;
    if (!prev.nodeValue.endsWith("?")) continue;

    const nextMatch = /^\(([^)]+)\)(?:\s*\{([^}]+)\})?/.exec(next.nodeValue);
    if (!nextMatch) continue;

    const lightUrl = anchor.getAttribute("href");
    const darkUrl = nextMatch[1].trim();
    if (!lightUrl || !darkUrl) continue;

    const dims = nextMatch[2] ? parseSizeAttributes(nextMatch[2]) : null;
    const alt = anchor.textContent || "";

    // Trim trailing '?' from previous text node
    prev.nodeValue = prev.nodeValue.slice(0, -1);
    // Trim '(darkUrl){...}' from next text node
    next.nodeValue = next.nodeValue.slice(nextMatch[0].length);

    const lightImg = createResponsiveImg(lightUrl, alt, "light-theme-only", dims);
    const darkImg = createResponsiveImg(darkUrl, alt, "dark-theme-only", dims);

    const parent = anchor.parentNode;
    parent.insertBefore(lightImg, anchor);
    parent.insertBefore(darkImg, anchor);
    parent.removeChild(anchor);
  }

  // Pass 2: Standard images followed by {width=... height=...}
  const images = Array.from(root.querySelectorAll("img"));
  for (const img of images) {
    if (isInsideCode(img)) continue;
    const next = img.nextSibling;
    if (!next || next.nodeType !== Node.TEXT_NODE) continue;

    const sizeMatch = /^\s*\{([^}]+)\}/.exec(next.nodeValue);
    if (!sizeMatch) continue;

    const dims = parseSizeAttributes(sizeMatch[1]);
    if (!dims) continue;

    applyDimensions(img, dims);
    next.nodeValue = next.nodeValue.slice(sizeMatch[0].length);
  }
}
