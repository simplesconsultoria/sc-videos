# Video Support for Plone

Documentation for Video Support for Plone.
A Plone add-on providing a Video content type that supports external video sources

This project provides a Sphinx-based documentation environment for your Plone project, powered by the [Plone Sphinx Theme](https://github.com/plone/plone-sphinx-theme).
It's generated using the `documentation_starter` template from [Cookieplone](https://github.com/plone/cookieplone).


## Prerequisites

-   [uv](https://docs.astral.sh/uv/) is the recommended tool for managing Python versions and project dependencies.
-   GNU Make and [jq](https://jqlang.org/), as for the rest of the repository.

The documentation has no virtual environment of its own.
It builds with `.venv`, at the root of the repository, which the backend app in `../backend` installs, with the `docs` extra of `../backend/pyproject.toml`.
`conf.py` reads the version of `sc.videos` from it.
`make install` creates the environment, or adds the documentation requirements to it.

To install uv, use the following command, or visit the [uv installation page](https://docs.astral.sh/uv/getting-started/installation/) for alternative methods.

```shell
curl -LsSf https://astral.sh/uv/install.sh | sh
```


## Build documentation

To build the HTML documentation, issue the following command.

```shell
make html
```

To build the HTML documentation and view a live preview while editing your documentation, issue the following command.

```shell
make livehtml
```

To check for broken links in your documentation, issue the following command.

```shell
make linkcheckbroken
```

To check spelling, grammar, and style in your documentation, issue the following command.
You should pay attention to errors and warnings, and suggestions may get noisy.

```shell
make vale
```

To delete the `docs` build directory and install the documentation requirements again, issue the following command.
This is useful to purge cached files in Sphinx builds.

```shell
make init
```

For more `make` commands, issue the following command.

```shell
make help
```


## Customize the Video Support for Plone documentation

This section provides how-to guidance to customize your documentation.

The file `docs/conf.py` controls the configuration of your documentation.
It has extensive comments for each part, often with links to the authoritative documentation for extensions and configuration.

The following sections describe customization not addressed in `docs/conf.py`.


### Manage dependencies

The requirements of the documentation are the `docs` extra in `../backend/pyproject.toml`.
To add or remove one, edit that list, then install it with the following command.

```shell
make install
```

The backend installs the extra outside of mxdev, under the same Plone constraints: on Plone 6.1, the constraints pin a `markdown-it-py` that no `myst-parser` accepts, so the extra can't be part of `backend/mx.ini`.

After installing a dependency, you might need to add it to your documentation's configuration file, `conf.py`, under the `extensions` key.


### Replace static files

You might want to replace the default static files, located in `docs/_static`, `logo.svg` and `favicon.ico`.
Plone Sphinx Theme is configured to use these files when rendering documentation to HTML.

If you rename `logo.svg`, you must update `conf.py`, under the `html_logo`, `ogp_image`, and `latex_logo` keys.


## Publishing

Documentation and Storybook are published to **GitHub Pages** via the CI pipeline.
Every push to `main` that touches `docs/`, `volto/`, `aurora/` or the JavaScript packages in `packages/` rebuilds and deploys the combined site at:

- **Docs**: [simplesconsultoria.github.io/sc-videos](https://simplesconsultoria.github.io/sc-videos/)
- **Storybook**: [simplesconsultoria.github.io/sc-videos/storybook](https://simplesconsultoria.github.io/sc-videos/storybook/)

## Credits and acknowledgements 🙏

Generated using [Cookieplone (2.0.0a1)](https://github.com/plone/cookieplone) and [cookieplone-templates (c0e9ef0)](https://github.com/plone/cookieplone-templates/commit/c0e9ef026f714e960832e00129c0ac2bcd0385f5) on 2026-04-10 16:04:11.973530. A special thanks to all contributors and supporters!
