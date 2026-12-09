import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

/**
 * The brand of the repository's Storybooks, the same as the Volto app's in
 * `volto/.storybook/manager.js`. When this Storybook shows the Volto app's as
 * a reference, the sidebar and the toolbar are this one's: keep both brands
 * the same.
 */
const theme = create({
  base: 'light',
  brandTitle: 'SC Videos — Storybook',
  brandUrl: 'https://simplesconsultoria.github.io/sc-videos/',
  brandImage: 'storybook-logo.svg',
  brandTarget: '_self',

  // Brand colors
  colorPrimary: '#f48222',
  colorSecondary: '#f48222',
});

addons.setConfig({ theme });
