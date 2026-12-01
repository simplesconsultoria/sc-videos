import type { ConfigType } from '@plone/registry';
import installBlocks from './config/blocks';
import installProviders from './config/providers';
import installRoutes from './config/routes';
import installSettings from './config/settings';
import installViews from './config/views';
import installWidgets from './config/widgets';

/**
 * Plone Aurora add-on for `sc.videos`: video providers, `VideoURL` and
 * `VideoMetadata` widgets, `video` and `playerBlock` blocks, content views
 * for `Video`, `Episode`, and `VideoSeries`, and the `/@video-metadata`
 * resource route. List it after `@plone/cmsui` and `@plone/blocks` so its
 * video block and widgets take precedence.
 */
export default function install(config: ConfigType) {
  installSettings(config);
  installProviders(config);
  installWidgets(config);
  installBlocks(config);
  installViews(config);
  installRoutes(config);

  return config;
}
