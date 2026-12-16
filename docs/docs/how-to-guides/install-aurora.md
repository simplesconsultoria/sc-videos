---
myst:
  html_meta:
    "description": "Add the video forms, views, and blocks to a Plone site with Plone Aurora."
    "property=og:description": "Add the video forms, views, and blocks to a Plone site with Plone Aurora."
    "property=og:title": "Install the add-on in a Plone Aurora project"
    "keywords": "Plone, Plone Aurora, video, install, aurora-videos"
---

# 🌅 Install the add-on in a Plone Aurora project

This guide shows you how to add the video forms, views, and blocks to a Plone site with {term}`Plone Aurora`.
The add-on needs `@plone/cmsui` 1.0.0-alpha.25 or later.
It is developed and tested with Plone Aurora 1.0.0-alpha.38.

A site runs either Volto or Plone Aurora.
If your site runs Volto, follow {doc}`install-volto` instead.

The add-on needs the backend add-on, `sc.videos`, on the Plone site.
If it isn't there yet, follow {doc}`install-backend` first.

(install-aurora-dependency-label)=

## 📦 Add the dependency

Add `@simplesconsultoria/aurora-videos` to the dependencies of your Plone Aurora app.
Run the command from the folder of the app.

```shell
pnpm add @simplesconsultoria/aurora-videos
```

Register the add-on in the `registry.config.ts` of the app, after the add-ons of Plone Aurora.
Its {guilabel}`Video` block then replaces the one of `@plone/blocks`.

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@simplesconsultoria/aurora-videos');

export { addons };
```

(install-aurora-start-label)=

## 🚀 Start Plone Aurora

Start Plone Aurora, or build it, as you usually do.

```shell
pnpm start
```

The start command regenerates the loaders of the add-ons.
Adding a Video now starts with a single field for the address of the video.

```{image} /_static/screenshots/aurora-add-video.png
:alt: The first step of adding a Video in Plone Aurora, with the Video URL field, and the Cancel and Fetch metadata buttons.
```

The add-on also registers:

-   The add and edit forms of `Video` and `Episode`, which start from the address of the video.
-   The views of `Video`, `Episode`, and `VideoSeries`.
-   The {guilabel}`Video` and {guilabel}`Video Player` blocks.
-   The `VideoURL` and `VideoMetadata` widgets of the video fields.

{doc}`/reference/content-type`, {doc}`/reference/blocks`, and {doc}`/reference/widgets` describe them.

The add-on reaches the backend through two resource routes of the Plone Aurora app.
The browser calls them instead of the REST API.
They use the Plone client of the request, with the credentials of the user.

| Route | Calls |
| --- | --- |
| `POST /@video-metadata/<content path>` | `<content path>/@video-metadata` |
| `GET /@video-item/<content path>` | the item at `<content path>`, for the {guilabel}`Video` block |

(install-aurora-verify-label)=

## ✅ Verify

1.  Log in, and open the add form of a Video at `/@@add/<folder path>?type=Video`.
1.  Paste the address of a YouTube or Vimeo video, and select {guilabel}`Fetch metadata`.

The default add form opens, with the title, the description, and the details of the video filled in.
{doc}`/tutorials/create-a-video` goes on from there.
