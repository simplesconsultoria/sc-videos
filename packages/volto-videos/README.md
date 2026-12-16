# Video support for Volto (`@simplesconsultoria/volto-videos`)

`@simplesconsultoria/volto-videos` is the Volto add-on of [`sc.videos`](https://pypi.org/project/sc.videos/), which brings video support to Plone 6.1+ sites.
It adds video providers (YouTube and Vimeo), the `VideoURL` and `VideoMetadata` form widgets, and two blocks:

- **Video Player block** (`playerBlock`): for `Video` content pages, it embeds the player and has a form to enter the video's URL.
- **Video block** (`video`): for any page, including grid blocks, it shows an existing `Video` that you pick with the object browser.

The player plays on click and shows a preview image first.
You can restyle it with CSS custom properties.

It shares [`@simplesconsultoria/videos-core`](https://www.npmjs.com/package/@simplesconsultoria/videos-core) with [`@simplesconsultoria/aurora-videos`](https://www.npmjs.com/package/@simplesconsultoria/aurora-videos).

## Install

The add-on needs the `sc.videos` backend package, installed and activated in your Plone site.

In your Volto project, add `@simplesconsultoria/volto-videos` to the `dependencies` of your policy package's `package.json`, and list it in its `addons`:

```json
{
  "dependencies": {
    "@simplesconsultoria/volto-videos": "^1.0.0-beta.1"
  },
  "addons": [
    "@simplesconsultoria/volto-videos"
  ]
}
```

Then follow the [installation guide](https://simplesconsultoria.github.io/sc-videos/how-to-guides/install-volto.html), and install the backend add-on as [its guide](https://simplesconsultoria.github.io/sc-videos/how-to-guides/install-backend.html) shows.

## Documentation

- [Create your first Video](https://simplesconsultoria.github.io/sc-videos/tutorials/create-a-video.html)
- [Configure the YouTube API](https://simplesconsultoria.github.io/sc-videos/how-to-guides/configure-youtube-api.html)
- [Add a new video provider](https://simplesconsultoria.github.io/sc-videos/how-to-guides/add-a-video-provider.html)
- [Reference](https://simplesconsultoria.github.io/sc-videos/reference/)
- [Storybook](https://simplesconsultoria.github.io/sc-videos/storybook/)

## Development

Develop the add-on in the Volto app of the [sc-videos repository](https://github.com/simplesconsultoria/sc-videos), in `volto/`, which installs it from `packages/volto-videos`.

```shell
cd volto
make install
make start
```

To see the add-on's stories, run `make storybook-start` in `volto/`, or in the repository's root to see them next to the Aurora add-on's.
