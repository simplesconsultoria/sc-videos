import type { ConfigType } from '@plone/registry';
import { ListIcon, VideoIcon } from '@plone/icons';

/**
 * The icons of the add-on's content types, in the toolbar's Add menu, the
 * contents view and the object browser: a video for `Video` and `Episode`,
 * and a list, a playlist, for `VideoSeries`. And the icon of its control
 * panel, `video-controlpanel`, in the site setup.
 */
export default function install(config: ConfigType) {
  config.settings.contentIcons = {
    ...config.settings.contentIcons,
    Video: VideoIcon,
    Episode: VideoIcon,
    VideoSeries: ListIcon,
  };

  config.settings.controlPanelsIcons = {
    ...config.settings.controlPanelsIcons,
    'video-controlpanel': VideoIcon,
  };

  return config;
}
