# Responsive Images & Sizing

PhaseK4docfx supports theme-responsive images and inline dimension sizing directly in Markdown.

## 1. Theme-Responsive Images

### Markdown Syntax

You can use custom markdown syntax to render different images based on the theme.

```md
?[alt-text](light-theme-image-url)(dark-theme-image-url)
```

For example:

```md
?[Screenshot](../images/screenshot-light.png)(../images/screenshot-dark.png)
```

This renders as:

?[Screenshot](../images/screenshot-light.png)(../images/screenshot-dark.png)

### HTML Utility Classes

Alternatively you can use HTML utility classes to do the same.

```html
<!-- Displays on Light Theme -->
<img src="../images/screenshot-light.png" class="light-theme-only img-fluid" alt="Screenshot for Light Theme" />

<!-- Displays on Dark Theme -->
<img src="../images/screenshot-dark.png" class="dark-theme-only img-fluid" alt="Screenshot for Dark Theme" />
```

---

## 2. Image Sizing

```md
![Sized Down Image](../images/screenshot-dark.png){width=150px}
```

This renders as:

![Sized Down Screenshot](../images/screenshot-dark.png){width=150px}

### Image Sizing with Responsive Images

```md
?[Image](../images/screenshot-light.png)(../images/screenshot-dark.png){width=200px}
```

This renders as:

?[Screenshot](../images/screenshot-light.png)(../images/screenshot-dark.png){width=200px}

---

## 3. Image Alignment

You can align images to the left, center, or right using `align=left`, `align=center`, or `align=right` (or the shorthand `{left}`, `{center}`, `{right}`), optionally combined with `width` and `height`:

```md
![Left Aligned](../images/screenshot-dark.png){width=180px align=left}
![Center Aligned](../images/screenshot-dark.png){width=180px align=center}
![Right Aligned](../images/screenshot-dark.png){width=180px align=right}
```

![Left Aligned](../images/screenshot-dark.png){width=180px align=left}

![Center Aligned](../images/screenshot-dark.png){width=180px align=center}

![Right Aligned](../images/screenshot-dark.png){width=180px align=right}

### Alignment with Responsive Images

```md
?[Centered Responsive](../images/screenshot-light.png)(../images/screenshot-dark.png){width=220px center}
```

?[Centered Responsive](../images/screenshot-light.png)(../images/screenshot-dark.png){width=220px center}
