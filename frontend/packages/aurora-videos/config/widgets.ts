import type { ConfigType } from '@plone/registry';
import VideoURLWidget from '../components/Widgets/VideoURLWidget';
import VideoMetadataWidget from '../components/Widgets/VideoMetadataWidget';

export default function install(config: ConfigType) {
  config.registerWidget({
    key: 'widget',
    definition: {
      VideoURL: VideoURLWidget,
      VideoMetadata: VideoMetadataWidget,
    },
  });

  return config;
}
