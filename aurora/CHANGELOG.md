# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

## 1.0.0-beta.2 (2026-12-16)


### Feature

- Adding a `Video` or an `Episode` starts with a single field for the address of the video and a button that fetches its metadata; the default add form then opens with the title, description, subjects and details of the video filled in. In the edit form, removing the address goes back to that field, and the new video's metadata replaces the old one's values, keeping what the editor wrote. Requires `@plone/cmsui` 1.0.0-alpha.25 or later. @ericof [#49](https://github.com/simplesconsultoria/sc-videos/issues/49)
- A new `Video` or `Episode` starts with the title, the Video Player block and an empty paragraph, as in Volto, from `config.blocks.initialBlocks`, which Plone Aurora 1.0.0-alpha.35 and later read. @Humanaice 
- Added icons: the video and video player blocks show a video and a play icon in the editor's block menu, the `Video` and `Episode` types a video icon and `VideoSeries` a list icon in the toolbar's Add menu, the contents view and the object browser, and the video control panel a video icon in the site setup. @Humanaice 


### Internal

- Added the `aurora-addon` keyword to the package, so that the Aurora listing finds it. @ericof 
- Named the first stories of the video blocks after their video, `YouTube`, instead of `Default`, and spelled `YouTube` and `URL` as such in the story names. @Humanaice 


### Documentation

- The README registers the add-on in `registry.config.ts` as the Plone Aurora app of the repository does, names its requirements, and links to the new installation guides. @ericof [#51](https://github.com/simplesconsultoria/sc-videos/issues/51)

## 1.0.0-beta.1 (2026-12-04)


### Feature

- Added the Plone Aurora add-on of sc.videos, with the video widgets, blocks and views, on top of @simplesconsultoria/videos-core. @Humanaice 
- Made the video blocks follow Agave and Aurora's block stack: the player's corners use Agave's `--card-radius`, as its images do, and the `grey` theme paints a band with `--block-background`, with room above and after it, and gives way to a block theme. @Humanaice 


### Bugfix

- Raised the contrast of the video URL field's errors and of the empty video blocks. @Humanaice 


### Internal

- Added stories of the add-on's player, blocks, edit form and video URL field to the Aurora app's Storybook, with a Theme menu to see them with Agave, its Nieve skin, or the token contract only, and a Mode menu for its light or dark colors. @Humanaice 
- Listed the development dependencies with their versions instead of Aurora's catalog, so the package can be packed outside an Aurora workspace. @Humanaice 
- Typed the video block editor, the video view and the `@video-item` and `@video-metadata` routes instead of using `any`, and shared the routes' handling of backend errors. @ericof 
- Upgraded Plone Aurora to 1.0.0-alpha.32. @ericof
