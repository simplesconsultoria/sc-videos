---
myst:
  html_meta:
    "description": "Add the video forms, views, and blocks to a Plone site with Volto."
    "property=og:description": "Add the video forms, views, and blocks to a Plone site with Volto."
    "property=og:title": "Install the add-on in a Volto project"
    "keywords": "Plone, Volto, video, install, volto-videos"
---

# 🌋 Install the add-on in a Volto project

This guide shows you how to add the video forms, views, and blocks to a Plone site with {term}`Volto`.
The add-on works with Volto 18 and 19, and is developed and tested with Volto 19.

A site runs either Volto or Plone Aurora.
If your site runs Plone Aurora, follow {doc}`install-aurora` instead.

The add-on needs the backend add-on, `sc.videos`, on the Plone site.
If it isn't there yet, follow {doc}`install-backend` first.

## 📦 Add the dependency

Your Volto project has an add-on of its own, often called the policy package, in its `packages/` folder.
Add `@simplesconsultoria/volto-videos` to the dependencies of your project's add-on, `my-project` in this guide.
Run the command from the folder of your Volto app.

```shell
pnpm --filter my-project add @simplesconsultoria/volto-videos
```

List the package in the `addons` key of the `package.json` of your add-on.

```json
{
  "name": "my-project",
  "addons": ["@simplesconsultoria/volto-videos"]
}
```

Do not add it to the top-level `package.json` of the Volto app.

## 🚀 Start Volto

Start Volto, or build it, as you usually do.

```shell
pnpm start
```

A new Video now starts with the {guilabel}`Video Player` block, which asks for the address of the video.

```{image} /_static/screenshots/volto-add-video.png
:alt: The add form of a Video in Volto, with the title, and the Video Player block asking for the address of the video.
```

The add-on also registers:

-   The views of `Video`, `Episode`, and `VideoSeries`.
-   The {guilabel}`Video` block, which embeds a Video of the site in any page, also inside a {guilabel}`Grid` block.
-   The `VideoURL` and `VideoMetadata` widgets of the video fields.

{doc}`/reference/blocks` and {doc}`/reference/widgets` describe them.

## ✅ Verify

1.  Log in, and open a folder.
1.  Select {menuselection}`Add --> Video`.

The form shows the {guilabel}`Video Player` block, with a field for the address of the video.
{doc}`/tutorials/create-a-video` goes on from there.
