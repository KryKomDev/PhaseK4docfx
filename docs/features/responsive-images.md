# Responsive Images & Sizing

PhaseK4docfx supports theme-responsive images and inline dimension sizing directly in Markdown.

## 1. Theme-Responsive Images

### Markdown Syntax

```md
?[alt-text](light-theme-image-url)(dark-theme-image-url)
```

For example:

```md
?[KryKom Logo](../images/KRYKOM-oneline-masked-b.png)(../images/KRYKOM-oneline-masked-w.png)
```

This renders as:

?[KryKom Logo](../images/KRYKOM-oneline-masked-b.png)(../images/KRYKOM-oneline-masked-w.png)

### HTML Utility Classes

<!-- Displays on Light Theme -->
<img src="../images/KRYKOM-oneline-masked-b.png" class="light-theme-only img-fluid" style="max-width: 300px; margin: 0 auto;" alt="KryKom Logo for Light Theme" />

<!-- Displays on Dark Theme -->
<img src="../images/KRYKOM-oneline-masked-w.png" class="dark-theme-only img-fluid" style="max-width: 300px; margin: 0 auto;" alt="KryKom Logo for Dark Theme" />

---

## 2. Image Sizing

```md
![Sized Down Logo](../images/Gen17.png){width=150px}
```

This renders as:

![Sized Down Logo](../images/Gen17.png){width=150px}

### Image Sizing with Responsive Images

```md
?[KryKom Logo](../images/KRYKOM-oneline-masked-b.png)(../images/KRYKOM-oneline-masked-w.png){width=200px}
```

This renders as:

?[KryKom Logo](../images/KRYKOM-oneline-masked-b.png)(../images/KRYKOM-oneline-masked-w.png){width=200px}
