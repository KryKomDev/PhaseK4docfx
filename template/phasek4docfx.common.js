// Shared build-time helpers for PhaseK4docfx DocFX template extensions.

function normalizeCustomCallouts(raw) {
  if (!raw || typeof raw.length !== "number") {
    return [];
  }
  var result = [];
  for (var i = 0; i < raw.length; i++) {
    var item = raw[i];
    if (!item || !item.name) continue;
    result.push({
      name: String(item.name),
      heading: item.heading ? String(item.heading) : String(item.name),
      color: item.color ? String(item.color) : "#610f7f",
      icon: item.icon ? String(item.icon) : "info",
      outlineStyle: item.outlineStyle ? String(item.outlineStyle) : null
    });
  }
  return result;
}

function resolveFontAssetUrl(rawUrl, rel) {
  var url = String(rawUrl || "").trim();
  if (!url) return "";
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(url)) {
    return url;
  }
  return (rel || "") + url;
}

function inferFontFormat(url) {
  var clean = String(url || "").split("?")[0].split("#")[0].toLowerCase();
  if (/\.woff2$/.test(clean)) return "woff2";
  if (/\.woff$/.test(clean)) return "woff";
  if (/\.ttf$/.test(clean)) return "truetype";
  if (/\.otf$/.test(clean)) return "opentype";
  return "";
}

function escapeCssString(value) {
  return String(value || "").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

function normalizeFontSources(raw, rel) {
  var links = [];
  var faceRules = [];
  if (!raw) {
    return { links: links, fontFacesCss: "" };
  }

  var items = typeof raw === "string"
    ? [raw]
    : (typeof raw.length === "number" ? raw : []);

  for (var i = 0; i < items.length; i++) {
    var item = items[i];
    if (!item) continue;

    if (typeof item === "string") {
      var strHref = resolveFontAssetUrl(item, rel);
      if (strHref) {
        links.push({ href: strHref });
      }
      continue;
    }

    if (item.href || item.url) {
      var objHref = resolveFontAssetUrl(item.href || item.url, rel);
      if (objHref) {
        links.push({ href: objHref });
      }
      continue;
    }

    if (item.family && item.src) {
      var resolvedSrc = resolveFontAssetUrl(item.src, rel);
      if (!resolvedSrc) continue;
      var format = item.format ? String(item.format).trim() : inferFontFormat(resolvedSrc);
      var srcDecl = 'url("' + escapeCssString(resolvedSrc) + '")' +
        (format ? ' format("' + escapeCssString(format) + '")' : "");
      var decls = [
        'font-family: "' + escapeCssString(item.family) + '";',
        "src: " + srcDecl + ";"
      ];
      if (item.weight !== undefined && item.weight !== null && String(item.weight).trim() !== "") {
        decls.push("font-weight: " + String(item.weight).trim() + ";");
      }
      if (item.style && String(item.style).trim() !== "") {
        decls.push("font-style: " + String(item.style).trim() + ";");
      }
      decls.push("font-display: " + (item.display ? String(item.display).trim() : "swap") + ";");
      faceRules.push("@font-face { " + decls.join(" ") + " }");
    }
  }

  var fontFacesCss = faceRules.join("\n").replace(/<\//g, "<\\/");
  return { links: links, fontFacesCss: fontFacesCss };
}

function normalizeNotFound(raw) {
  if (!raw || typeof raw !== "object") {
    return null;
  }
  var keys = ["title", "statusLabel", "badge", "code", "heading", "message", "homeLabel", "backLabel"];
  var result = {};
  var hasAny = false;
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i];
    if (raw[k] !== undefined && raw[k] !== null && String(raw[k]).trim() !== "") {
      result[k] = String(raw[k]);
      hasAny = true;
    }
  }
  return hasAny ? result : null;
}

exports.applyCommon = function (model) {
  if (!model) return model;

  var config = {
    accentColor: model._accentColor ? String(model._accentColor) : "#cba6f7",
    reworkedApiLayout: Boolean(model._reworkedApiLayout),
    contentFont: model._contentFont ? String(model._contentFont) : null,
    headingSpacing: model._headingSpacing !== undefined && model._headingSpacing !== null && model._headingSpacing !== ""
      ? model._headingSpacing
      : null,
    headingSpacingTop: model._headingSpacingTop !== undefined && model._headingSpacingTop !== null && model._headingSpacingTop !== ""
      ? model._headingSpacingTop
      : null,
    headingSpacingBottom: model._headingSpacingBottom !== undefined && model._headingSpacingBottom !== null && model._headingSpacingBottom !== ""
      ? model._headingSpacingBottom
      : null,
    headings: model._headings && typeof model._headings === "object" ? model._headings : null,
    calloutOutlineStyle: model._calloutOutlineStyle ? String(model._calloutOutlineStyle) : null,
    calloutHeadings: {
      NOTE: model._calloutNoteHeading ? String(model._calloutNoteHeading) : null,
      TIP: model._calloutTipHeading ? String(model._calloutTipHeading) : null,
      IMPORTANT: model._calloutImportantHeading ? String(model._calloutImportantHeading) : null,
      WARNING: model._calloutWarningHeading ? String(model._calloutWarningHeading) : null,
      CAUTION: model._calloutCautionHeading ? String(model._calloutCautionHeading) : null
    },
    calloutColors: {
      NOTE: model._calloutNoteColor ? String(model._calloutNoteColor) : null,
      TIP: model._calloutTipColor ? String(model._calloutTipColor) : null,
      IMPORTANT: model._calloutImportantColor ? String(model._calloutImportantColor) : null,
      WARNING: model._calloutWarningColor ? String(model._calloutWarningColor) : null,
      CAUTION: model._calloutCautionColor ? String(model._calloutCautionColor) : null
    },
    customCallouts: normalizeCustomCallouts(model._customCallouts),
    notFound: normalizeNotFound(model._notFound)
  };

  model._phasek4docfxConfigJson = JSON.stringify(config).replace(/</g, "\\u003c");
  model._phasek4docfxAccentColor = config.accentColor;
  model._phasek4docfxHasCustomLogo = Boolean(model._appLogoPath);
  model._phasek4docfxHasCustomFavicon = Boolean(model._appFaviconPath);

  var fontSources = normalizeFontSources(model._fontSources, model._rel);
  model._phasek4docfxFontLinks = fontSources.links;
  model._phasek4docfxFontFacesCss = fontSources.fontFacesCss;

  if (config.reworkedApiLayout && model.layout === "namespaces") {
    model._phasek4docfxApiLanding = true;
    model._disableToc = true;
    model._disableAffix = true;
  }

  return model;
};

exports.resolveNamespaceUid = function (model) {
  if (!model) return "";
  if (model.isNamespace || (model.type && String(model.type).toLowerCase() === "namespace")) {
    return model.uid ? String(model.uid) : "";
  }
  if (model.namespace) {
    if (typeof model.namespace === "string") {
      return model.namespace;
    }
    if (model.namespace.uid) {
      return String(model.namespace.uid);
    }
    if (model.namespace.specName && model.namespace.specName[0] && model.namespace.specName[0].uid) {
      return String(model.namespace.specName[0].uid);
    }
  }
  return "";
};
