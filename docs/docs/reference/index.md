---
myst:
  html_meta:
    "description": "Reference for Video Support for Plone: content types, REST API, settings, blocks, widgets, and CSS variables."
    "property=og:description": "Reference for Video Support for Plone: content types, REST API, settings, blocks, widgets, and CSS variables."
    "property=og:title": "Reference"
    "keywords": "Plone, reference, sc-videos, REST API, blocks, widgets"
---

# 📖 Reference

Reference material is **information-oriented**: it provides technical descriptions of the components that make up Video Support for Plone.

(reference-backend-label)=

## 🐍 Backend

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🧬 Behavior
:link: behavior
:link-type: doc

The `IRemoteVideo` behavior: its fields, and how they are filled in.
```

```{grid-item-card} 📄 Content types
:link: content-type
:link-type: doc

`Video`, `Episode`, and `VideoSeries`: their behaviors, permissions, initial blocks, and forms.
```

```{grid-item-card} 🌐 REST API
:link: rest-api
:link-type: doc

The `@video-metadata` service: request, response, and supported addresses.
```

```{grid-item-card} ⚙️ Control panel
:link: control-panel
:link-type: doc

The settings of {guilabel}`Video Settings`: series, and the YouTube API.
```

```{grid-item-card} 🗂️ Configuration
:link: configuration
:link-type: doc

GenericSetup profiles, registry settings, catalog indexes, and permissions.
```
````

(reference-frontend-label)=

## ⚛️ Frontend

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🧱 Blocks
:link: blocks
:link-type: doc

The Video Player block and the Video block: schemas and behavior.
```

```{grid-item-card} 🔧 Widgets
:link: widgets
:link-type: doc

The `VideoURL` and `VideoMetadata` widgets: props and behavior.
```

```{grid-item-card} 🎨 CSS variables
:link: css-variables
:link-type: doc

The CSS custom properties of the player.
```
````

```{toctree}
:hidden: true
:maxdepth: 1

behavior
content-type
rest-api
control-panel
configuration
blocks
widgets
css-variables
```
