import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installContentTypes from './config/contentTypes';
import installForms from './config/forms';
import installInitialBlocks from './config/initialBlocks';
import installProviders from './config/providers';
import installRoutes from './config/routes';
import installSettings from './config/settings';
import installViews from './config/views';
import installWidgets from './config/widgets';

/**
 * Plone Aurora add-on for `sc.videos`: video providers, `VideoURL` and
 * `VideoMetadata` widgets, `video` and `playerBlock` blocks, the initial
 * blocks of `Video` and `Episode`, content views and icons for `Video`,
 * `Episode`, and `VideoSeries`, the icon of its control panel, add and edit
 * forms for `Video` and `Episode` that start from the video's address, and
 * the `/@video-metadata` resource route. List it after `@plone/cmsui` and
 * `@plone/blocks` so its video block and widgets take precedence.
 */
export default function install(config: ConfigType) {
  installSettings(config);
  installProviders(config);
  installWidgets(config);
  installBlocks(config);
  installInitialBlocks(config);
  installContentTypes(config);
  installForms(config);
  installViews(config);
  installRoutes(config);

  return config;
}
