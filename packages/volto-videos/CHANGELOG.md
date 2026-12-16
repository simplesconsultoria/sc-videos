# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 1.0.0-beta.2 (2026-12-16)


### Internal

- The only story of the video metadata view widget is named after it, so the Storybook lists it without a `Default` entry. @Humanaice 


### Documentation

- Added a README for the Volto add-on, which its npm page shows, instead of the repository's README. @ericof [#40](https://github.com/simplesconsultoria/sc-videos/issues/40)
- The README links to the new installation guides of the Volto add-on and of the backend add-on. @ericof [#51](https://github.com/simplesconsultoria/sc-videos/issues/51)

## 1.0.0-beta.1 (2026-12-04)


### Bugfix

- Fixed the layout of the video blocks: the preview image fills the player instead of showing bars, and a block aligned left or right keeps a gap to the text that wraps around it. @Humanaice 
- Improved the accessibility of the video widgets and player: translated names for the URL field and its buttons, Enter fetches the metadata, errors are announced, the focus returns to the field when it is cleared, the editor form's title is a level 2 heading, and the play button has a stronger focus ring, a high contrast style and no animation when reduced motion is preferred. @Humanaice 


### Internal

- Fixed the example acceptance test, which saved the page before the lazy edit form was loaded. @Humanaice 
- Moved the video player, the metadata preview, the providers and the video helpers to @simplesconsultoria/videos-core, and kept the player non-interactive in the block editor. @Humanaice 
- Showed the stories of the Volto add-on in the repository's Storybook, with the text around floated blocks and the values the widget stories start with. @Humanaice 
- Tested the accessibility of the video block, the video URL widget and the metadata preview with axe. @Humanaice 

## 1.0.0-alpha.6 (2026-11-23)

### Internal

- Set `repository.url` in `package.json` to the HTTPS form of the repository, with its `directory`, as npm provenance links the published package to it. @ericof [#27](https://github.com/simplesconsultoria/sc-videos/issues/27)

### Documentation

- The video block documentation now describes the alignment and width options of sites that use `@kitconcept/volto-light-theme`: the theme removes the `align` field from the sidebar and stores the alignment and width in the block's `styles`. @ericof [#26](https://github.com/simplesconsultoria/sc-videos/issues/26)

## 1.0.0-alpha.5 (2026-10-30)

### Feature

- Documented the Video and Video Player blocks, so the `@blocks-schema` endpoint describes them: their fields, examples and restrictions. The sidebar forms now read the block schema from the block configuration and pass the same props to the data form as Volto core. @ericof [#24](https://github.com/simplesconsultoria/sc-videos/issues/24)

### Bugfix

- Fixed the Video Player block being hidden from the block chooser on Video items, and the Video block being offered on them. The chooser now decides from the serialized `videoUrl` of the item, instead of a catalog-only flag that the content does not serialize. @ericof [#24](https://github.com/simplesconsultoria/sc-videos/issues/24)

## 1.0.0-alpha.4 (2026-10-23)

### Bugfix

- Fixed the video URL widget getting a 401 from `@video-metadata` for users who can add videos. The widget called the service with a plain `fetch`, which does not send the Volto login token, so the backend saw the request as anonymous. It now uses Volto's `Api` client, which authenticates the request. @ericof [#22](https://github.com/simplesconsultoria/sc-videos/issues/22)

### Internal

- Fixed the `@video-metadata` msw handlers, whose `++api++` string pattern made msw answer every request with a 500, and covered `fetchVideoMetadata` with request-level tests. @ericof [#22](https://github.com/simplesconsultoria/sc-videos/issues/22)

## 1.0.0-alpha.3 (2026-08-31)

### Breaking

- Removed the explicit dependency on `@kitconcept/volto-light-theme`. The add-on no longer declares it under `dependencies`, no longer auto-registers it via `addons`, and no longer sets it as the `theme`. Projects using `volto-videos` must now install `@kitconcept/volto-light-theme` themselves and register it in their `volto.config.js`. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)

### Internal

- Added a `files` entry to `package.json` so the development `tsconfig.json` is no longer published. `@plone/registry` turns an installed add-on's tsconfig `paths` into webpack aliases resolved relative to the add-on directory, and spreads them last, so shipping workspace-only paths can break a consumer's build. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)
- Declared the `@kitconcept/volto-light-theme` subpath imports in an ambient `src/types/addons.d.ts` instead of adding `paths` entries to `tsconfig.json`, and resolved the theme in `vitest.config.mjs` through Node's resolution algorithm rather than a nested `node_modules` path. @ericof [#20](https://github.com/simplesconsultoria/sc-videos/issues/20)
- Updated the pinned Volto core from `19.0.0-alpha.29` to `19.3.1`. @ericof

## 1.0.0-alpha.2 (2026-04-27)

### Feature

- Added German (`de`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Italian (`it`) translation catalog to `volto-videos`, including translations for the new caption-related strings. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Spanish (`es`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added Brazilian Portuguese (`pt_BR`) translations for the `volto-videos` frontend catalog. @ericof [#14](https://github.com/simplesconsultoria/sc-videos/issues/14)
- Added caption support to the Video block. New schema fields `showCaption` (boolean, default `true`), `title`, and `description` are rendered below the player using the `Caption` component from `@kitconcept/volto-light-theme`. Caption `title` and `description` are prepopulated from the selected Video content item's `Title` and `Description` (both via the in-block picker and the sidebar object browser) when the fields are empty. @ericof [#15](https://github.com/simplesconsultoria/sc-videos/issues/15)
- Exposed description truncation as configurable settings under `config.settings.voltoVideos.description` (`maxLength` default `150`, `ellipsis` default `"..."`). Integrators can now customize the truncation applied to descriptions auto-populated by `applyVideoMetadataToForm`. @ericof [#16](https://github.com/simplesconsultoria/sc-videos/issues/16)

### Internal

- Migrated Edit widget registration to `config.registerWidget`. View widgets still use direct `config.widgets.views.widget` assignment, since Volto does not yet support registering view widgets via the registry API. @ericof [#16](https://github.com/simplesconsultoria/sc-videos/issues/16)

## 1.0.0-alpha.1 (2026-04-17)

### Breaking

- Update VideoBlock to consume the renamed ``videoUrl`` catalog metadata field (previously ``getRemoteUrl``).

### Feature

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

### Bugfix

- Drop the local ``catalog:`` block from ``pnpm-workspace.yaml`` so ``.pnpmfile.cjs`` can inject the full Volto catalog from ``core/catalog.json``. Fixes container image builds that were failing with ``Cannot find module '@simplesconsultoria/volto-videos'`` because an incomplete catalog broke workspace-link resolution for ``@plone/volto``.
- Re-sync ``VideoURLWidget`` local state with ``props.value`` so a second instance of the widget (e.g. the content-type sidebar form) reflects URL changes made from the in-block EditForm.
- Stop showing the clear/cancel button on freshly-created Videos. The backend defaults ``_metadata`` to an empty ``{}``, which the widget previously read as truthy and treated as populated metadata.
- VideoURLWidget now collapses line breaks and extra whitespace when populating the description field from fetched metadata, and truncates long descriptions to 150 characters with an ellipsis.

### Internal

- Add tests for `helpers/blocks`, `helpers/applyMetadata`, and the `MetadataPreview` sidebar component, and wire the `@simplesconsultoria/volto-videos` alias into the vitest config so component tests can resolve addon-relative imports.
- Extract helpers (format, video, videoMetadata) with full test coverage.
- Extract the sidebar metadata preview into a reusable `MetadataPreview` component and move the form-population logic out of `VideoURLWidget` into a tested `applyVideoMetadataToForm` helper.
- Move inline JSX styles from `MetadataPreview` and `VideoURLWidget` to dedicated SCSS files under `theme/components/` and `theme/widgets/`.
- Refactor ``applyVideoMetadataToForm`` to use a declarative field-mapping array instead of repeated ``if`` blocks.
- Share canned video metadata (``YOUTUBE_METADATA`` / ``VIMEO_METADATA``) between Storybook MSW handlers and vitest unit tests via ``src/mocks/videoMetadata.ts``.

### Documentation

- Add comprehensive documentation for the frontend: Volto blocks reference, widgets reference, CSS custom properties, Storybook branding, and updated README.
