import type { ConfigType } from '@plone/registry';

export default function install(config: ConfigType) {
  config.registerRoute({
    type: 'prefix',
    path: '@video-metadata',
    children: [
      {
        type: 'route',
        path: '*',
        file: '@simplesconsultoria/aurora-videos/routes/videoMetadata.ts',
      },
    ],
  });

  config.registerRoute({
    type: 'prefix',
    path: '@video-item',
    children: [
      {
        type: 'route',
        path: '*',
        file: '@simplesconsultoria/aurora-videos/routes/videoItem.ts',
      },
    ],
  });

  return config;
}
