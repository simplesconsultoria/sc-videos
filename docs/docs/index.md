---
myst:
  html_meta:
    "description": "Video Support for Plone adds video content types, blocks, and a metadata service for YouTube and Vimeo to Plone sites with Volto or Plone Aurora."
    "property=og:description": "Video Support for Plone adds video content types, blocks, and a metadata service for YouTube and Vimeo to Plone sites with Volto or Plone Aurora."
    "property=og:title": "Video Support for Plone"
    "keywords": "Plone, Volto, Plone Aurora, video, YouTube, Vimeo, content type, add-on, sc.videos"
---

# 🎬 Video Support for Plone

Video Support for Plone adds videos from YouTube and Vimeo to Plone sites.
Editors paste the address of a video, and the add-on fills in its title, description, duration, channel, and tags.

```{image} /_static/screenshots/volto-video-view.png
:alt: A Video in Volto, with its title, its description, and the player showing the preview image of the video.
```

With the add-on, you can:

-   📄 Add videos to the site as content, with the `Video` type, and group them in series of episodes, with the `VideoSeries` and `Episode` types.
-   🌐 Read the details of a video from its address, through the `@video-metadata` REST service.
-   🧱 Show a video on its own page, with the Video Player block, and embed it in any other page, with the Video block.
-   ▶️ Play videos on click, after a preview image, so the page loads no player until the visitor asks for it.
-   🎨 Restyle the player with CSS custom properties.
-   🔌 Support another video service, by registering a provider.

(index-frontend-label)=

## 🧭 Choose your frontend

A Plone site runs one frontend: Volto or Plone Aurora.
Video Support for Plone has an add-on for each.
Install the backend add-on, `sc.videos`, and the add-on of the frontend your site runs.

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🌋 Volto
:link: how-to-guides/install-volto
:link-type: doc
:img-top: /_static/screenshots/volto-add-video.png
:img-alt: The add form of a Video in Volto, with the Video Player block asking for the address of the video.

Install `@simplesconsultoria/volto-videos`, for sites on Volto 18 or 19.
```

```{grid-item-card} 🌅 Plone Aurora
:link: how-to-guides/install-aurora
:link-type: doc
:img-top: /_static/screenshots/aurora-add-video.png
:img-alt: The first step of adding a Video in Plone Aurora, with a single field for the address of the video.

Install `@simplesconsultoria/aurora-videos`, for sites on Plone Aurora 1.0, in alpha.
```
````

{doc}`how-to-guides/install-backend` shows how to install the backend add-on, which every site needs.

(index-packages-label)=

## 📦 Packages

The project publishes four packages, released together with the same version.

| Package | What it is | License |
| --- | --- | --- |
| `sc.videos` | The backend add-on: content types, behavior, REST service, and providers | GPL version 2 |
| `@simplesconsultoria/volto-videos` | The add-on for sites with Volto | MIT |
| `@simplesconsultoria/aurora-videos` | The add-on for sites with Plone Aurora | MIT |
| `@simplesconsultoria/videos-core` | The player, providers, and helpers, shared by both frontend add-ons | MIT |

The core comes with either frontend add-on.
You do not install it yourself.

(index-docs-label)=

## 📚 Documentation

````{grid} 1 1 2 2
:gutter: 3

```{grid-item-card} 🎓 Tutorials
:link: tutorials/index
:link-type: doc

Create your first Video, and embed it in a page.
```

```{grid-item-card} 🛠️ How-to guides
:link: how-to-guides/index
:link-type: doc

Install the add-ons, configure the YouTube API, add a provider, and customize the player.
```

```{grid-item-card} 📖 Reference
:link: reference/index
:link-type: doc

The content types, the REST API, the settings, the blocks, the widgets, and the CSS variables.
```

```{grid-item-card} 💡 Concepts
:link: concepts/index
:link-type: doc

How the packages fit together, and how the address of a video becomes its metadata.
```
````

(index-links-label)=

## 🔗 Links

-   [GitHub repository](https://github.com/simplesconsultoria/sc-videos)
-   [Storybook, with the components of both frontend add-ons](https://simplesconsultoria.github.io/sc-videos/storybook/)
-   [PyPI: `sc.videos`](https://pypi.org/project/sc.videos/)
-   [npm: `@simplesconsultoria/volto-videos`](https://www.npmjs.com/package/@simplesconsultoria/volto-videos)
-   [npm: `@simplesconsultoria/aurora-videos`](https://www.npmjs.com/package/@simplesconsultoria/aurora-videos)
-   [npm: `@simplesconsultoria/videos-core`](https://www.npmjs.com/package/@simplesconsultoria/videos-core)

(index-credits-label)=

## 🙏 Credits

The development of this add-on was supported by the following entities:

-   [Simples Consultoria](https://www.simplesconsultoria.com.br/)
-   [IFPB - Instituto Federal da Paraíba](https://www.ifpb.edu.br/)
-   [Openlegis](https://www.openlegis.com.br/)

```{toctree}
:maxdepth: 2
:hidden: true

tutorials/index
how-to-guides/index
reference/index
concepts/index
```

```{toctree}
:caption: Appendices
:maxdepth: 1
:hidden: true

glossary
genindex
```
