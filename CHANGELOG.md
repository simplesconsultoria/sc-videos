# Change log

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->
## 1.0.0a6 (2026-11-23)

### sc.videos

No significant changes.

### @simplesconsultoria/volto-videos

#### Internal

- Set `repository.url` in `package.json` to the HTTPS form of the repository, with its `directory`, as npm provenance links the published package to it. @ericof [#27](https://github.com/simplesconsultoria/sc-videos/issues/27)

#### Documentation

- The video block documentation now describes the alignment and width options of sites that use `@kitconcept/volto-light-theme`: the theme removes the `align` field from the sidebar and stores the alignment and width in the block's `styles`. @ericof [#26](https://github.com/simplesconsultoria/sc-videos/issues/26)



### Repository


#### Internal

- Published `sc.videos` to PyPI and `@simplesconsultoria/volto-videos` to npm from a GitHub Actions workflow with trusted publishing, run when a GitHub release is published, instead of from `repoplone release`. Moved the Dependabot configuration to `.github/dependabot.yml`, where GitHub reads it, and skipped the change log check for Dependabot pull requests and those labeled `skip changelog`. @ericof [#27](https://github.com/simplesconsultoria/sc-videos/issues/27)
- Fixed the documentation and Storybook builds failing on branches whose name contains `/`, such as those of Dependabot pull requests: the artifact name now replaces `/` with `-`. @ericof



## 1.0.0a5 (2026-10-30)

### sc.videos

No significant changes.




### @simplesconsultoria/volto-videos

#### Feature

- Documented the Video and Video Player blocks, so the `@blocks-schema` endpoint describes them: their fields, examples and restrictions. The sidebar forms now read the block schema from the block configuration and pass the same props to the data form as Volto core. @ericof [#24](https://github.com/simplesconsultoria/sc-videos/issues/24)

#### Bugfix

- Fixed the Video Player block being hidden from the block chooser on Video items, and the Video block being offered on them. The chooser now decides from the serialized `videoUrl` of the item, instead of a catalog-only flag that the content does not serialize. @ericof [#24](https://github.com/simplesconsultoria/sc-videos/issues/24)



### Repository


#### Internal

- Upgraded the Volto version recorded in `.cookieplone.json` from 19.0.0-alpha.29 to 19.6.1, matching the frontend. @ericof [#24](https://github.com/simplesconsultoria/sc-videos/issues/24)



## 1.0.0a4 (2026-10-23)

### sc.videos


#### Bug fixes:

- Fixed the Classic UI video settings control panel failing with a `KeyError` for the `enable_series` record. @ericof [#13](https://github.com/simplesconsultoria/sc-videos/issues/13)



### @simplesconsultoria/volto-videos

#### Bugfix

- Fixed the video URL widget getting a 401 from `@video-metadata` for users who can add videos. The widget called the service with a plain `fetch`, which does not send the Volto login token, so the backend saw the request as anonymous. It now uses Volto's `Api` client, which authenticates the request. @ericof [#22](https://github.com/simplesconsultoria/sc-videos/issues/22)

#### Internal

- Fixed the `@video-metadata` msw handlers, whose `++api++` string pattern made msw answer every request with a 500, and covered `fetchVideoMetadata` with request-level tests. @ericof [#22](https://github.com/simplesconsultoria/sc-videos/issues/22)



### Repository

No significant changes.




## 1.0.0a3 (2026-08-31)

### sc.videos

No significant changes.




### @simplesconsultoria/volto-videos

#### Breaking

- Removed the explicit dependency on `@kitconcept/volto-light-theme`. The add-on no longer declares it under `dependencies`, no longer auto-registers it via `addons`, and no longer sets it as the `theme`. Projects using `volto-videos` must now install `@kitconcept/volto-light-theme` themselves and register it in their `volto.config.js`. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)

#### Internal

- Added a `files` entry to `package.json` so the development `tsconfig.json` is no longer published. `@plone/registry` turns an installed add-on's tsconfig `paths` into webpack aliases resolved relative to the add-on directory, and spreads them last, so shipping workspace-only paths can break a consumer's build. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)
- Declared the `@kitconcept/volto-light-theme` subpath imports in an ambient `src/types/addons.d.ts` instead of adding `paths` entries to `tsconfig.json`, and resolved the theme in `vitest.config.mjs` through Node's resolution algorithm rather than a nested `node_modules` path. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)
- Updated the pinned Volto core from `19.0.0-alpha.29` to `19.3.1`. @ericof



### Repository

No significant changes.




## 1.0.0a2 (2026-04-27)

### sc.videos


#### New features:

- Added German (`de`) translations for the `sc.videos` message catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Italian (`it`) translations for the `sc.videos` message catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Spanish (`es`) translations for the `sc.videos` message catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Brazilian Portuguese (`pt_BR`) translations for the `sc.videos` message catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)


#### Bug fixes:

- Fixed dependency resolution failure on Python 3.12+ by installing `plone-stubs` from git in `requirements-mxdev.txt`. The marker (`python_version >= '3.12'`) lives in the requirements file, since `[tool.uv.sources]` is not honored when `[tool.uv] managed = false` and mxdev sections do not support PEP 508 markers per section. @ericof



### @simplesconsultoria/volto-videos

#### Feature

- Added German (`de`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Italian (`it`) translation catalog to `volto-videos`, including translations for the new caption-related strings. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Spanish (`es`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Brazilian Portuguese (`pt_BR`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added caption support to the Video block. New schema fields `showCaption` (boolean, default `true`), `title`, and `description` are rendered below the player using the `Caption` component from `@kitconcept/volto-light-theme`. Caption `title` and `description` are prepopulated from the selected Video content item's `Title` and `Description` (both via the in-block picker and the sidebar object browser) when the fields are empty. @ericof [#15](https://github.com/simplesconsultoria/sc-videos/issues/15)
- Exposed description truncation as configurable settings under `config.settings.voltoVideos.description` (`maxLength` default `150`, `ellipsis` default `"..."`). Integrators can now customize the truncation applied to descriptions auto-populated by `applyVideoMetadataToForm`. @ericof [#16](https://github.com/simplesconsultoria/sc-videos/issues/16)

#### Internal

- Migrated Edit widget registration to `config.registerWidget`. View widgets still use direct `config.widgets.views.widget` assignment, since Volto does not yet support registering view widgets via the registry API. @ericof [#16](https://github.com/simplesconsultoria/sc-videos/issues/16)



### Repository


#### Documentation

- Documented the Video block caption fields (`showCaption`, `title`, `description`) in the Blocks reference. @ericof [#15](https://github.com/simplesconsultoria/sc-videos/issues/15)
- Documented the new `voltoVideos.description` frontend settings in the Configuration reference and updated the Widgets reference to point at the setting instead of the hardcoded 150-char default. @ericof [#16](https://github.com/simplesconsultoria/sc-videos/issues/16)



## 1.0.0a1 (2026-04-17)

### sc.videos


#### Breaking changes:

- Rename catalog metadata column and indexer from ``getRemoteUrl`` to ``videoUrl`` to disambiguate from Plone's standard ``getRemoteUrl`` index used by Link content type.


#### New features:

- Added `duration`, `duration_range`, and `has_video` catalog indexes with querystring support and duration ranges vocabulary. @ericof [#6](https://github.com/simplesconsultoria/sc-videos/issues/6)
- Added Series and Episode content types with `enable_series` registry setting, `series` catalog index, and querystring support. @ericof [#8](https://github.com/simplesconsultoria/sc-videos/issues/8)
- Renamed Series type to VideoSeries, permission to sc.videos.videoseries.add, and series catalog index to videoseries. @ericof [#10](https://github.com/simplesconsultoria/sc-videos/issues/10)
- Added playlist scraping script, Episode start field, metadata_for_content utility, and refactored utils into a package. @ericof [#11](https://github.com/simplesconsultoria/sc-videos/issues/11)
- Add @video-metadata REST API service for fetching external video metadata.
- Add IVideoMetadataProvider named utility interface for pluggable video provider support.
- Add Vimeo metadata provider using the public oEmbed endpoint.
- Add YouTube API key and enable/disable toggle to the Video Settings control panel.
- Add video integration layer with URL resolution, metadata fetching, and YouTube provider support (API and public oEmbed).
- Move URL patterns from a hardcoded list into each ``IVideoMetadataProvider`` utility via a ``url_pattern`` attribute, making ``resolve_url`` extensible by third-party packages.


#### Bug fixes:

- Support YouTube live stream URLs (`youtube.com/live/<id>`) in `resolve_url`.


#### Internal:

- Add httpx as a backend dependency for external API calls.
- Add typing annotations, rST docstrings with ``:param:`` / ``:returns:`` / ``:raises:`` to all modules under ``sc.videos``.
- Move ``get_video_services`` to ``sc.videos.utils`` and reuse it in both the vocabulary and ``resolve_url``.
- Rename IRemoteVideo.length to IRemoteVideo.duration (Int, seconds).


#### Documentation:

- Add YouTube Data API v3 setup guide to README.
- Add comprehensive documentation for the backend: IRemoteVideo behavior reference, Video content type, @video-metadata REST API, control panel, configuration, and provider system.


#### Tests

- Add tests for ``get_video_services`` and ``image_from_url`` in ``sc.videos.utils``.



### @simplesconsultoria/volto-videos

#### Breaking

- Update VideoBlock to consume the renamed ``videoUrl`` catalog metadata field (previously ``getRemoteUrl``).

#### Feature

- Extensible frontend video provider registry via @plone/registry. @ericof [#4](https://github.com/simplesconsultoria/sc-videos/issues/4)
- Changed block restriction logic to use `has_video` catalog index instead of checking content type. Renamed `Video` interface to `IRemoteVideo`. @ericof [#6](https://github.com/simplesconsultoria/sc-videos/issues/6)
- Added default blocks layout for Series and Episode content types. @ericof [#8](https://github.com/simplesconsultoria/sc-videos/issues/8)
- Renamed initialBlocks.Series to initialBlocks.VideoSeries. @ericof [#10](https://github.com/simplesconsultoria/sc-videos/issues/10)
- Add Storybook stories for all widgets, blocks, MetadataPreview, and VideoPlayer components, with MSW mocking for the ``@video-metadata`` endpoint.
- Add VideoMetadataWidget (hidden widget) for storing video metadata in form state.
- Add VideoPlayer component with YouTube and Vimeo support, preview images, and click-to-play.
- Add VideoURLWidget with metadata fetching from @@video-metadata service and sibling field population.
- Add an in-block ``VideoInput`` placeholder for the Video block. When no video is selected the block now renders a "pick a video" affordance that opens the Volto object browser filtered to ``Video`` content (no external URLs); selection is committed via the block's new ``dataAdapter``.
- Show the ``VideoURLWidget`` directly inside the VideoPlayer block when the parent Video has no URL yet, so editors can paste a URL and fetch metadata without opening the content sidebar.

#### Bugfix

- Drop the local ``catalog:`` block from ``pnpm-workspace.yaml`` so ``.pnpmfile.cjs`` can inject the full Volto catalog from ``core/catalog.json``. Fixes container image builds that were failing with ``Cannot find module '@simplesconsultoria/volto-videos'`` because an incomplete catalog broke workspace-link resolution for ``@plone/volto``.
- Re-sync ``VideoURLWidget`` local state with ``props.value`` so a second instance of the widget (e.g. the content-type sidebar form) reflects URL changes made from the in-block EditForm.
- Stop showing the clear/cancel button on freshly-created Videos. The backend defaults ``_metadata`` to an empty ``{}``, which the widget previously read as truthy and treated as populated metadata.
- VideoURLWidget now collapses line breaks and extra whitespace when populating the description field from fetched metadata, and truncates long descriptions to 150 characters with an ellipsis.

#### Internal

- Add tests for `helpers/blocks`, `helpers/applyMetadata`, and the `MetadataPreview` sidebar component, and wire the `@simplesconsultoria/volto-videos` alias into the vitest config so component tests can resolve addon-relative imports.
- Extract helpers (format, video, videoMetadata) with full test coverage.
- Extract the sidebar metadata preview into a reusable `MetadataPreview` component and move the form-population logic out of `VideoURLWidget` into a tested `applyVideoMetadataToForm` helper.
- Move inline JSX styles from `MetadataPreview` and `VideoURLWidget` to dedicated SCSS files under `theme/components/` and `theme/widgets/`.
- Refactor ``applyVideoMetadataToForm`` to use a declarative field-mapping array instead of repeated ``if`` blocks.
- Share canned video metadata (``YOUTUBE_METADATA`` / ``VIMEO_METADATA``) between Storybook MSW handlers and vitest unit tests via ``src/mocks/videoMetadata.ts``.

#### Documentation

- Add comprehensive documentation for the frontend: Volto blocks reference, widgets reference, CSS custom properties, Storybook branding, and updated README.



### Repository


#### Feature

- Extensible frontend video provider registry via @plone/registry. @ericof [#4](https://github.com/simplesconsultoria/sc-videos/issues/4)
- Added `duration` and `has_video` catalog indexes with querystring support and duration range filtering. @ericof [#6](https://github.com/simplesconsultoria/sc-videos/issues/6)
- Added Series and Episode content types with `enable_series` registry setting and `series` catalog index. @ericof [#8](https://github.com/simplesconsultoria/sc-videos/issues/8)
- Renamed Series type to VideoSeries and series catalog index to videoseries. @ericof [#10](https://github.com/simplesconsultoria/sc-videos/issues/10)
- Added playlist scraping script to populate VideoSeries and Episodes from YouTube playlists. @ericof [#11](https://github.com/simplesconsultoria/sc-videos/issues/11)


#### Documentation

- Draft initial documentation following the Diátaxis framework with 19 content pages (tutorials, how-to guides, concepts, reference), glossary, and updated README files.
- Update README with instructions about how to get a API Key for YouTube. @ericof
