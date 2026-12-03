import type { ConfigType } from '@plone/registry';
import {
  vimeoProvider,
  youtubeProvider,
} from '@simplesconsultoria/videos-core';

export default function install(config: ConfigType) {
  config.registerUtility({
    name: 'youtube',
    type: 'videoProvider',
    method: () => youtubeProvider,
  });

  config.registerUtility({
    name: 'vimeo',
    type: 'videoProvider',
    method: () => vimeoProvider,
  });

  return config;
}
