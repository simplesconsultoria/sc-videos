# Changelog

<!-- You should *NOT* be adding new change log entries to this file.
     You should create a file in the news directory instead.
     For helpful instructions, please see:
     https://6.docs.plone.org/contributing/index.html#contributing-change-log-label
-->

<!-- towncrier release notes start -->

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
