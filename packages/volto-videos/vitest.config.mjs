import { defineConfig } from 'vitest/config';
import voltoVitestConfig from '@plone/volto/vitest.config.mjs';
import { createRequire } from 'module';
import path from 'path';

const packageDir = path.dirname(new URL(import.meta.url).pathname);
const requireFrom = createRequire(import.meta.url);

// The add-on does not depend on `@kitconcept/volto-light-theme` at runtime;
// the consuming project provides the theme. It is a dev dependency for the
// tests, as this package lives outside the Volto app in `volto/`.
const voltoLightThemeSrc = path.join(
  path.dirname(
    requireFrom.resolve('@kitconcept/volto-light-theme/package.json'),
  ),
  'src',
);

const addonAlias = {
  '@simplesconsultoria/videos-core': path.resolve(
    packageDir,
    '../videos-core/src',
  ),
  '@simplesconsultoria/volto-videos': path.resolve(packageDir, 'src'),
  '@kitconcept/volto-light-theme': voltoLightThemeSrc,
};

// Volto's webpack also looks up bare imports (`redux`, `react-redux`, ...) in
// Volto's own node_modules. pnpm does not expose them to this package, so fall
// back to resolving them from Volto, as webpack does.
const voltoDir = path.dirname(requireFrom.resolve('@plone/volto/package.json'));
const resolveFromVolto = {
  name: 'resolve-from-volto',
  enforce: 'pre',
  async resolveId(source, importer, options) {
    if (
      !importer ||
      source.startsWith('.') ||
      source.startsWith('\0') ||
      path.isAbsolute(source) ||
      importer.startsWith(voltoDir)
    ) {
      return null;
    }
    const resolved = await this.resolve(source, importer, {
      ...options,
      skipSelf: true,
    });
    if (resolved) {
      return resolved;
    }
    return this.resolve(source, path.join(voltoDir, 'package.json'), {
      ...options,
      skipSelf: true,
    });
  },
};

// This package lives in `packages/`, outside the Volto app in `volto/`, so Vite
// finds no workspace above it and serves only this package's files. Allow the
// whole repository: the Volto app (Volto in `core/`, `node_modules`) and the
// other packages.
const server = {
  fs: {
    allow: [path.resolve(packageDir, '../..')],
  },
};

const projects = (voltoVitestConfig.test?.projects ?? []).map((project) => ({
  ...project,
  server,
  plugins: [resolveFromVolto, ...(project.plugins ?? [])],
  resolve: {
    ...project.resolve,
    alias: {
      ...(project.resolve?.alias ?? {}),
      ...addonAlias,
    },
  },
}));

export default defineConfig({
  ...voltoVitestConfig,
  server,
  resolve: {
    alias: {
      ...(voltoVitestConfig.resolve?.alias ?? {}),
      ...addonAlias,
    },
  },
  test: {
    ...voltoVitestConfig.test,
    projects,
  },
});
