# Video support for Plone Aurora (`@simplesconsultoria/aurora-videos`)

`@simplesconsultoria/aurora-videos` brings `sc.videos` to [Plone Aurora](https://github.com/plone/aurora): video providers (YouTube and Vimeo), the `VideoURL` and `VideoMetadata` form widgets, the `video` and `playerBlock` blocks, content views for `Video`, `Episode`, and `VideoSeries`, and the `/@video-metadata/*` resource route.

It shares [`@simplesconsultoria/videos-core`](https://www.npmjs.com/package/@simplesconsultoria/videos-core) with [`@simplesconsultoria/volto-videos`](https://www.npmjs.com/package/@simplesconsultoria/volto-videos).

## Install

In an Aurora project, add `@simplesconsultoria/aurora-videos` to `apps/aurora/package.json` and list it in `apps/aurora/registry.config.ts` **after** `@plone/blocks` and `@plone/cmsui`:

```ts
const addons = [
  // ...
  '@plone/blocks',
  '@plone/cmsui',
  // ...
  '@simplesconsultoria/aurora-videos',
];
```

## Development

Develop the add-on in the Plone Aurora app of this repository, in `../../aurora`, which installs it from this folder: see its `README.md`.

```shell
cd ../../aurora
make install
make start
```

To see the add-on's stories, run `make storybook-start` in `aurora/`, or in the repository's root to see them next to the Volto add-on's.
