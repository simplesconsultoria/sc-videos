---
myst:
  html_meta:
    "description": "How-to guides for Video Support for Plone: install, configure, extend, and theme it."
    "property=og:description": "How-to guides for Video Support for Plone: install, configure, extend, and theme it."
    "property=og:title": "How-to guides"
    "keywords": "Plone, how-to, guides, sc-videos, Volto, Plone Aurora"
---

# 🛠️ How-to guides

How-to guides are **goal-oriented**: they take you through the steps required to solve a real-world problem.

(how-to-install-label)=

## 📦 Install

A site needs the backend add-on, and the add-on of its frontend: Volto or Plone Aurora.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🐍 Backend
:columns: 12
:link: install-backend
:link-type: doc

Install `sc.videos` in a Plone project, and ship its settings with your profile.
```

```{grid-item-card} 🌋 Volto
:link: install-volto
:link-type: doc

Add `@simplesconsultoria/volto-videos` to a Volto project.
```

```{grid-item-card} 🌅 Plone Aurora
:link: install-aurora
:link-type: doc

Add `@simplesconsultoria/aurora-videos` to a Plone Aurora app.
```
````

(how-to-use-label)=

## 🎛️ Configure and extend

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🔑 Configure the YouTube API
:link: configure-youtube-api
:link-type: doc

Set up a YouTube Data API key, for the duration, the full description, and the tags of a video.
```

```{grid-item-card} 🔌 Add a video provider
:link: add-a-video-provider
:link-type: doc

Support another video service, in the backend and in the frontend.
```

```{grid-item-card} 🎨 Customize the player
:link: customize-player-theme
:link-type: doc

Restyle the video player with CSS custom properties.
```

```{grid-item-card} 🧩 Use the Video block in a Grid
:link: use-video-block-in-grid
:link-type: doc

Place videos next to other content, in the columns of a Grid block in Volto.
```
````

(how-to-contribute-label)=

## 🤝 Contribute

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🤝 Contribute
:link: contribute
:link-type: doc

Set up the repository, run the tests, and open a pull request.
```
````

```{toctree}
:hidden: true
:maxdepth: 1

install-backend
install-volto
install-aurora
configure-youtube-api
add-a-video-provider
customize-player-theme
use-video-block-in-grid
contribute
```
