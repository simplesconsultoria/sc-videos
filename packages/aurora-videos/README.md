# Video support for Plone Aurora (`@simplesconsultoria/aurora-videos`)

`@simplesconsultoria/aurora-videos` brings `sc.videos` to [Plone Aurora](https://github.com/plone/aurora): video providers (YouTube and Vimeo), the `VideoURL` and `VideoMetadata` form widgets, the `video` and `playerBlock` blocks, content views for `Video`, `Episode`, and `VideoSeries`, add and edit forms for `Video` and `Episode` that start from the address of the video, and the `/@video-metadata/*` resource route.

It shares [`@simplesconsultoria/videos-core`](https://www.npmjs.com/package/@simplesconsultoria/videos-core) with [`@simplesconsultoria/volto-videos`](https://www.npmjs.com/package/@simplesconsultoria/volto-videos).

## Install

The add-on needs the `sc.videos` backend package, installed and activated in your Plone site, and `@plone/cmsui` 1.0.0-alpha.25 or later.

Add `@simplesconsultoria/aurora-videos` to the dependencies of your Plone Aurora app, and register it in the app's `registry.config.ts`, after the add-ons of Plone Aurora:

```ts
import { addons } from '@plone/aurora/registry.config';

addons.push('@simplesconsultoria/aurora-videos');

export { addons };
```

The [installation guide](https://simplesconsultoria.github.io/sc-videos/how-to-guides/install-aurora.html) has the details, and the [guide of the backend add-on](https://simplesconsultoria.github.io/sc-videos/how-to-guides/install-backend.html) shows how to install it.

## Development

Develop the add-on in the Plone Aurora app of this repository, in `../../aurora`, which installs it from this folder: see its `README.md`.

```shell
cd ../../aurora
make install
make start
```

To see the add-on's stories, run `make storybook-start` in `aurora/`, or in the repository's root to see them next to the Volto add-on's.
