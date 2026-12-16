---
myst:
  html_meta:
    "description": "Architecture overview of sc-videos. monorepo layout, backend/frontend data flow"
    "property=og:description": "Architecture overview of sc-videos. monorepo layout, backend/frontend data flow"
    "property=og:title": "🏗️ Architecture overview"
    "keywords": "Plone, architecture, monorepo, sc-videos, backend, frontend, Volto"
---

# 🏗️ Architecture overview

sc-videos is a **monorepo add-on** for Plone 6.1+.
It consists of four packages that are developed, versioned, and released together:

| Package | Registry | Language | Path |
|---|---|---|---|
| `sc.videos` | PyPI | Python | `packages/sc-videos/` |
| `@simplesconsultoria/volto-videos` | npm | TypeScript/React | `packages/volto-videos/` |
| `@simplesconsultoria/aurora-videos` | npm | TypeScript/React | `packages/aurora-videos/` |
| `@simplesconsultoria/videos-core` | npm | TypeScript/React | `packages/videos-core/` |

A Plone project installs the backend and the add-on of its frontend, Volto or Plone Aurora.
Both add-ons depend on the core, which holds the player, the providers and the helpers they share.

## 📁 Repository layout

The packages live in `packages/`.
The apps that develop and demonstrate them, a Plone backend and a project for each frontend, install them from there.

```text
sc-videos/
├── packages/
│   ├── sc-videos/           # sc.videos: the backend add-on, with its tests
│   ├── volto-videos/        # The Volto add-on
│   ├── aurora-videos/       # The Plone Aurora add-on
│   └── videos-core/         # The player, providers, and helpers of both
├── backend/                 # The Plone backend app: the demo sites
├── volto/                   # The Volto app, with its Storybook
├── aurora/                  # The Plone Aurora app, with its Storybook
├── docs/                    # Sphinx documentation (this site)
├── repository.toml          # The packages and apps, for the release
└── Makefile                 # Top-level commands
```

## 🔄 Data flow

The following diagram shows how data flows through the system when an editor creates a Video content item in Volto:

```{mermaid}
sequenceDiagram
    participant Editor
    participant Volto as Volto (Frontend)
    participant API as plone.restapi
    participant Service as @video-metadata
    participant Provider as IVideoMetadataProvider

    Editor->>Volto: Paste video URL
    Volto->>Service: POST /@video-metadata {videoUrl}
    Service->>Service: resolve_url() → match provider
    Service->>Provider: fetch_metadata(video_id)
    Provider->>Provider: Call external API (YouTube/Vimeo)
    Provider-->>Service: VideoMetadata
    Service-->>Volto: JSON response
    Volto->>Volto: applyVideoMetadataToForm()
    Volto->>API: PATCH content fields
    API->>API: Event subscribers populate fields
    API-->>Volto: Updated content
```

## 🧩 Backend components

The backend is a standard Plone add-on built with Dexterity and `plone.restapi`:

- **Content type** (`Video`): a Dexterity container with the `IRemoteVideo` behavior.
- **Behavior** (`IRemoteVideo`): provides `videoUrl`, `duration`, `service`, `channel`, `video_id`, and `_metadata` fields.
- **Custom field** (`VideoURL`): a URI field that validates against registered providers.
- **REST service** (`@video-metadata`): accepts a URL, resolves the provider, fetches metadata, and returns JSON.
- **Integration layer**: extensible provider system with YouTube and Vimeo implementations.
- **Event subscribers**: autopopulate content fields from `_metadata` on create/modify.
- **Control panel**: settings for the YouTube Data API key.
- **Indexer**: exposes `videoUrl` as a catalog metadata column for search results.

See the {doc}`/reference/index` section for detailed specifications.

## 🎨 Frontend components

Each frontend has an add-on, Volto's and Plone Aurora's, and both use the player, the providers, and the helpers of `@simplesconsultoria/videos-core`.
The add-ons register the same blocks and widgets:

- **Two blocks**:
  - **Video Player block**: restricted to Video content; reads `videoUrl` from the parent content and renders an embedded player.
  - **Video block**: available on any content type; lets the editor pick an existing Video via the object browser.
- **Widgets**:
  - **VideoURLWidget**: URL input with a "fetch metadata" button and inline preview.
  - **VideoMetadataWidget**: hidden widget that stores the raw metadata JSON.
  - **VideoInput**: in-block placeholder that opens the object browser filtered to Video content.
- **VideoPlayer component**: click-to-play player with preview image, YouTube and Vimeo embed support.
- **EditForm**: in-block edit placeholder that embeds `VideoURLWidget` directly in the block area.
- **Add and edit forms**, in Plone Aurora only: the forms of `Video` and `Episode` start from the address of the video, as {doc}`/reference/content-type` describes.

## 🔗 How backend and frontend connect

The two packages communicate through Plone's standard REST API:

1. **Content CRUD**: Volto reads and writes Video content via `plone.restapi`'s standard endpoints. The `VideoURL` field's JSON schema provider tells Volto to render the `VideoURLWidget`.
2. **Metadata fetching**: the `@video-metadata` service is a custom REST endpoint the frontend calls when an editor clicks the "fetch" button in the `VideoURLWidget`.
   In Plone Aurora, the browser calls the `/@video-metadata` resource route of the app instead, which calls the service with the credentials of the user.
3. **Catalog metadata**: the `videoUrl` catalog column is included in search results, allowing the Video block to display the URL without fetching the full content object.

:::{seealso}
- {doc}`video-metadata-pipeline`. Detailed walk-through of the metadata flow.
- {doc}`provider-system`. How video providers are registered and resolved.
- {doc}`blocks-and-widgets`. When to use each block and widget.
:::
