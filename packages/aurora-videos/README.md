# Video support for Plone Aurora (`@simplesconsultoria/aurora-videos`)

`@simplesconsultoria/aurora-videos` brings `sc.videos` to [Plone Aurora](https://github.com/plone/aurora): video providers (YouTube and Vimeo), the `VideoURL` and `VideoMetadata` form widgets, the `video` and `playerBlock` blocks, content views for `Video`, `Episode`, and `VideoSeries`, and the `/@video-metadata/*` resource route.

It shares [`@simplesconsultoria/videos-core`](../videos-core) with [`@simplesconsultoria/volto-videos`](../volto-videos).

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

Because Aurora uses React 19, develop this package inside an Aurora worktree:

1. Build the core in `sc-videos/frontend`:
   `pnpm --filter @simplesconsultoria/videos-core build`
2. Create an Aurora worktree next to `sc-videos`, add `../sc-videos/frontend/packages/aurora-videos` to `pnpm-workspace.yaml` with `linkWorkspacePackages: true`, `preferWorkspacePackages: true`, and override `@simplesconsultoria/videos-core` to `file:../sc-videos/frontend/packages/videos-core`.
3. Add `@simplesconsultoria/aurora-videos` to `apps/aurora/package.json` and `apps/aurora/registry.config.ts`.
4. Run `pnpm install && pnpm build:deps` in the worktree, then start Aurora against the `sc.videos` Plone backend (`PLONE_API_PATH=http://localhost:8080/Plone`).
