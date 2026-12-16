---
myst:
  html_meta:
    "description": "Concepts of Video Support for Plone: architecture, metadata pipeline, providers, blocks, and widgets."
    "property=og:description": "Concepts of Video Support for Plone: architecture, metadata pipeline, providers, blocks, and widgets."
    "property=og:title": "Concepts"
    "keywords": "Plone, concepts, sc-videos, architecture, providers"
---

# 💡 Concepts

Concepts are **understanding-oriented**: they explain the background and context needed to work effectively with Video Support for Plone.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🏗️ Architecture
:link: architecture
:link-type: doc

The packages of the repository, and how the backend and the frontends exchange data.
```

```{grid-item-card} 🔄 Video metadata pipeline
:link: video-metadata-pipeline
:link-type: doc

What happens from pasting the address of a video to filling in the fields of the content.
```

```{grid-item-card} 🔌 Provider system
:link: provider-system
:link-type: doc

How the backend matches an address to a provider, and picks its client.
```

```{grid-item-card} 🧱 Blocks and widgets
:link: blocks-and-widgets
:link-type: doc

The Video Player block and the Video block, the roles of the widgets, and when to use each.
```
````

```{toctree}
:hidden: true
:maxdepth: 1

architecture
video-metadata-pipeline
provider-system
blocks-and-widgets
```
