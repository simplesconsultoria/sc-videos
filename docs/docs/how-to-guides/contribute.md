---
myst:
  html_meta:
    "description": "How to contribute to Video Support for Plone: development setup, tests, news fragments, and pull requests."
    "property=og:description": "How to contribute to Video Support for Plone: development setup, tests, news fragments, and pull requests."
    "property=og:title": "Contribute to Video Support for Plone"
    "keywords": "Plone, contribute, development, testing, sc-videos"
---

# 🤝 Contribute to Video Support for Plone

This guide covers the development workflow for contributors.
{doc}`/concepts/architecture` describes the packages and the apps of the repository.

(contribute-setup-label)=

## 🔧 Development setup

### Prerequisites

-   [uv](https://docs.astral.sh/uv/), for Python.
-   Node.js and pnpm, for the frontends.
-   GNU Make, and [jq](https://jqlang.org/).
-   Docker, optional, to run the stack in containers.

### Clone and install

```shell
git clone git@github.com:simplesconsultoria/sc-videos.git
cd sc-videos
make install
```

`make install` installs the backend app, `backend/`, and both frontend apps, `volto/` and `aurora/`.
Each app installs the packages of `packages/` from the repository.

### Start the servers

Create the demo sites, `volto` and `aurora`, with their example content, then start the backend.

```shell
make backend-create-site
make backend-start
```

In another terminal, start the frontend you work on.

```shell
make volto-start    # Volto, at http://localhost:3000
make aurora-start   # Plone Aurora, at http://localhost:3100
```

(contribute-test-label)=

## 🧪 Test

```shell
make test
```

`make test` runs the tests of the backend and of both frontends.
Run the tests of one app with `make backend-test`, `make volto-test`, or `make aurora-test`.

-   The backend uses pytest.
    The tests of the add-on live in `packages/sc-videos/tests/`, and the tests of the demo in `backend/tests/`.
-   The frontends use `vitest`.
    The tests live next to the source code, as `*.test.ts` and `*.test.tsx` files.

### Lint and format

```shell
make lint
make format
```

`make lint` checks the backend with Ruff, and the frontends with ESLint, Prettier, and `stylelint`.
`make format` applies the automatic fixes.

(contribute-storybook-label)=

## 📖 Storybook

```shell
make storybook-start
```

It starts the Storybooks of both apps, and opens the one of the Plone Aurora app at `http://localhost:6106`, which shows the stories of the Volto app too.
`make storybook-build` builds them, and `make storybook-test` tests every story of the build.

(contribute-docs-label)=

## 📚 Documentation

```shell
make docs-install
make docs-livehtml
```

The documentation builds with the virtual environment of the backend app.
`make docs-livehtml` serves it at `http://localhost:8050`, and rebuilds it on changes.
`make docs-vale` checks its style.

The screenshots in `docs/docs/_static/screenshots/` come from `make docs-screenshots`, never from a manual capture.
It needs the backend, Volto, and Plone Aurora running with the demo sites, and changes nothing on them.
A new screenshot is a new step of `docs/scripts/capture_screenshots.py`.

(contribute-changelog-label)=

## 📝 Changelog

The repository uses [towncrier](https://towncrier.readthedocs.io/) for its change logs.
Each package in `packages/` has its own `news/` folder, and the repository has one at its root, for the apps, the documentation, and the tooling.

When you make a change, add a news fragment to the folder of what you changed.

```shell
# For a change tracked by a GitHub issue:
echo "Added support for Dailymotion videos." > packages/sc-videos/news/42.feature

# For a change without an issue:
echo "Fixed the alignment of the metadata preview." > packages/volto-videos/news/+preview.bugfix
```

The fragment types are `breaking`, `feature`, `bugfix`, `internal`, and `documentation`.

```{note}
A fragment without an issue starts with `+`, for example `+preview.bugfix`.
```

(contribute-branches-label)=

## 🌿 Branch naming

Feature branches that address a GitHub issue are named after it:

```text
issue-42
```

(contribute-pull-requests-label)=

## 📤 Pull requests

1.  Create your branch from `main`.
1.  Make your changes, add tests, and add a news fragment.
1.  Run `make test` and `make lint`.
1.  Push, and open a pull request against `main`.

```{seealso}
-   {doc}`/concepts/architecture`: the structure of the repository.
-   {doc}`/how-to-guides/add-a-video-provider`: an example of a substantial contribution.
```
