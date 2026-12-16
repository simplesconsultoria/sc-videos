---
myst:
  html_meta:
    "description": "Embed an existing Video in any page with the Video block, in Volto or Plone Aurora."
    "property=og:description": "Embed an existing Video in any page with the Video block, in Volto or Plone Aurora."
    "property=og:title": "Embed a Video in a page"
    "keywords": "Plone, Volto, Plone Aurora, Video block, embed, object browser, sc-videos"
---

# 📺 Embed a Video in a page

The **Video block** embeds a Video of the site in any page: a Document, a News Item, or any content type with blocks.

It differs from the Video Player block, which belongs to the page of a Video.
The Video block points to a Video, so the same video can appear in many pages.
Each step has a tab for Volto and a tab for Plone Aurora: follow the one of your site.

(embed-video-prerequisites-label)=

## 🔧 Prerequisites

-   The add-ons installed, as {ref}`how-to-install-label` describes.
-   At least one Video on the site, as {doc}`create-a-video` shows.

(embed-video-add-label)=

## 1️⃣ Add a Video block

Open the edit form of a page.

`````{tab-set}
:sync-group: frontend

````{tab-item} Volto
:sync: volto

1.  Select the {guilabel}`+` button to add a block.
1.  Select **Video**, in the **Video** group of the block chooser.

The block shows a placeholder, with a button to browse the site.
````

````{tab-item} Plone Aurora
:sync: aurora

1.  In an empty paragraph, type `/` to open the block menu.
1.  Select **Video**.

The block shows a placeholder, with a {guilabel}`Select video` button.
````
`````

(embed-video-pick-label)=

## 2️⃣ Pick a Video

1.  Select the browse button of the placeholder.
1.  The **object browser** opens.
    In Plone Aurora, it lists only Videos and Episodes.
1.  Go to the Video you want to embed, or search for it.
1.  Select it.

The block now shows the player, with the preview image of the video.

`````{tab-set}
:sync-group: frontend

````{tab-item} Volto
:sync: volto

```{image} /_static/screenshots/volto-video-block.png
:alt: A page in Volto, with a Video block showing the player and the preview image of a video.
```
````

````{tab-item} Plone Aurora
:sync: aurora

```{image} /_static/screenshots/aurora-video-block.png
:alt: A page in Plone Aurora, with a Video block showing the player and the preview image of a video.
```
````
`````

(embed-video-configure-label)=

## 3️⃣ Configure the block

Select the block, and adjust its settings in the sidebar:

| Setting | What it does |
|---|---|
| The Video, {guilabel}`Link to` in Volto | Picks another Video. |
| {guilabel}`Video Auto Play` | Starts the video when the page loads. |
| {guilabel}`Video size` | The width of the player: small, medium, or large. |
| {guilabel}`Alignment` | Where the player sits on the page. |
| {guilabel}`Block width`, in Plone Aurora only | The width of the block on the page. |
| The caption settings | Shows a title and a description under the player. |

(embed-video-save-label)=

## 4️⃣ Save and view

Select {guilabel}`Save` in the toolbar.
The page now shows the video, with a click-to-play preview image.
The player loads the video from its service, YouTube or Vimeo, when the visitor selects it.

```{tip}
You can embed the same Video in many pages.
When the Video changes, for example its title or its preview image, every page that embeds it shows the change.
```

(embed-video-grid-label)=

## 🧩 In a Grid

In Volto, the Video block also works inside a **Grid** block, so you can place videos next to other content in columns.
{doc}`/how-to-guides/use-video-block-in-grid` shows how.

(embed-video-next-label)=

## ⏭️ Next steps

-   {doc}`/how-to-guides/customize-player-theme`: customize the look of the player with CSS custom properties.
-   {doc}`/reference/blocks`: the reference of both blocks.
