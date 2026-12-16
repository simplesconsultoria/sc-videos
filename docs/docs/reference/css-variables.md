---
myst:
  html_meta:
    "description": "Reference for CSS custom properties used by the video player"
    "property=og:description": "Reference for CSS custom properties used by the video player"
    "property=og:title": "🎨 CSS custom properties"
    "keywords": "Plone, Volto, CSS, custom properties, theming, sc-videos"
---

# 🎨 CSS custom properties

The video player reads CSS custom properties (variables) that you can override in your project's theme to restyle it without modifying the add-on source.
The player comes from `@simplesconsultoria/videos-core`, so its variables work the same in Volto and in Plone Aurora.

## 🎬 Video player

| Variable | Default | Description |
|---|---|---|
| `--video-player-fallback-bg` | `#1a1a1a` | Background color shown when no preview image is available. |
| `--video-player-icon-size` | `80px` | Size of the play button icon overlay. |
| `--video-player-play-bg` | `rgba(0, 0, 0, 0.45)` | Background of the circular play button. |
| `--video-player-play-bg-hover` | `rgba(0, 0, 0, 0.65)` | Play button background on hover and focus. |

## 🔧 Widgets

| Variable | Default | Description |
|---|---|---|
| `--video-url-widget-cancel` | `#ff0010` | Fill color of the clear (✕) button SVG icon in the `VideoURLWidget` of Volto. |

## 📝 Usage

Override these in your project's SCSS or CSS:

```scss
:root {
  --video-player-fallback-bg: #000;
  --video-player-play-bg: rgba(255, 255, 255, 0.3);
  --video-player-play-bg-hover: rgba(255, 255, 255, 0.5);
  --video-url-widget-cancel: #e40166;
}
```

The player's styles, in `packages/videos-core/src/styles.css`, fall back to the defaults above.
The Volto add-on also declares the variables on `:root`, in `packages/volto-videos/src/theme/_root.scss`.

:::{seealso}
- {doc}`/how-to-guides/customize-player-theme`. Step-by-step theming guide.
- {doc}`blocks`. Block sizing and alignment options.
:::
