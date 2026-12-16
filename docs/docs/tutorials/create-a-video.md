---
myst:
  html_meta:
    "description": "Create your first Video in Plone, with Volto or Plone Aurora, from the address of a YouTube or Vimeo video."
    "property=og:description": "Create your first Video in Plone, with Volto or Plone Aurora, from the address of a YouTube or Vimeo video."
    "property=og:title": "Create your first Video"
    "keywords": "Plone, Volto, Plone Aurora, Video, create, tutorial, sc-videos, YouTube, Vimeo"
---

# 🎬 Create your first Video

In this tutorial you will create a Video, paste the address of a YouTube or Vimeo video, and see the add-on fetch the video's title, description, thumbnail, and duration.
Each step has a tab for Volto and a tab for Plone Aurora: follow the one of your site.

(create-a-video-prerequisites-label)=

## 🔧 Prerequisites

-   The backend add-on, `sc.videos`, installed on the site, as {doc}`/how-to-guides/install-backend` describes.
-   The add-on of your frontend, as {doc}`/how-to-guides/install-volto` or {doc}`/how-to-guides/install-aurora` describes.
-   A user who can add content, such as an editor or a site administrator.

(create-a-video-add-label)=

## 1️⃣ Add a Video

1.  Open the folder where you want to add the video.
1.  Select {menuselection}`Add --> Video` in the toolbar.

`````{tab-set}
:sync-group: frontend

````{tab-item} Volto
:sync: volto

The add form opens, with the **Video Player** block in the main area.
The block shows an input field for the address of the video.

```{image} /_static/screenshots/volto-add-video.png
:alt: The add form of a Video in Volto, with the title, and the Video Player block asking for the address of the video.
```
````

````{tab-item} Plone Aurora
:sync: aurora

A page with a single field opens: the address of the video comes first.

```{image} /_static/screenshots/aurora-add-video.png
:alt: The first step of adding a Video in Plone Aurora, with the Video URL field, and the Cancel and Fetch metadata buttons.
```
````
`````

(create-a-video-paste-label)=

## 2️⃣ Paste the address of a video

Paste the address of a video in the field, for example:

-   YouTube: `https://www.youtube.com/watch?v=x7QX9tQxEBc`
-   Vimeo: `https://vimeo.com/110591222`

```{note}
The field accepts any address that a registered provider recognizes.
Out of the box, YouTube and Vimeo addresses are recognized.
```

(create-a-video-fetch-label)=

## 3️⃣ Fetch the metadata

`````{tab-set}
:sync-group: frontend

````{tab-item} Volto
:sync: volto

Select the **arrow button** (→) to the right of the field.

-   The **Video Player** block switches from the field to the player, with the preview image of the video.
-   The **title** and the **description** of the content are filled in from the metadata, if they were empty.
-   A **metadata preview** in the sidebar shows the thumbnail, the channel, and the duration.
````

````{tab-item} Plone Aurora
:sync: aurora

Select {guilabel}`Fetch metadata`.

The default add form opens, with the **title**, the **description**, the **tags**, and the details of the video filled in.
The **Video Player** block shows the player, with the preview image of the video.

```{image} /_static/screenshots/aurora-add-video-form.png
:alt: The add form of a Video in Plone Aurora, after fetching the metadata, with the title of the video and the player in the Video Player block.
```

To use another video, remove the address in the {guilabel}`Video URL` field of the {guilabel}`Metadata` tab.
The form goes back to the single field.
````
`````

Behind the button, the add-on:

1.  Sends the address to the `@video-metadata` REST service.
1.  The backend finds the provider of the address, YouTube or Vimeo.
1.  The provider fetches the metadata from the video service.
1.  The metadata comes back to the form.

{doc}`/concepts/video-metadata-pipeline` explains each step.

(create-a-video-review-label)=

## 4️⃣ Review and save

1.  Check the title and the description, and edit them if you want.
1.  Select the **Video Player** block, and adjust its settings in the sidebar:
    -   **Auto Play**: start the video when the page loads.
    -   **Size**: small, medium, or large.
    -   **Alignment**: where the player sits on the page.
    -   **Block width**, in Plone Aurora only: the width of the block on the page.
1.  Select {guilabel}`Save` in the toolbar.

(create-a-video-view-label)=

## 5️⃣ View the result

After saving, the page of the Video shows the player, with a click-to-play preview image.
Selecting the play button loads the video from its service.

`````{tab-set}
:sync-group: frontend

````{tab-item} Volto
:sync: volto

```{image} /_static/screenshots/volto-video-view.png
:alt: A Video in Volto, with its title, its description, and the player showing the preview image of the video.
```
````

````{tab-item} Plone Aurora
:sync: aurora

```{image} /_static/screenshots/aurora-video-view.png
:alt: A Video in Plone Aurora, with its title and the player showing the preview image of the video.
```
````
`````

```{tip}
The add-on downloads the thumbnail of the video, and stores it as the `preview_image` of the content.
The player uses it as its poster, and listings of the site use it too.
```

(create-a-video-next-label)=

## ⏭️ Next steps

-   {doc}`embed-video-in-page`: embed the Video in another page, with the Video block.
-   {doc}`/how-to-guides/configure-youtube-api`: get the duration, the full description, and the tags of YouTube videos, with a YouTube API key.
