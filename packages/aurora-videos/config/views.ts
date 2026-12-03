import type { ConfigType } from '@plone/registry';
import VideoView from '../components/Views/VideoView';
import VideoSeriesView from '../components/Views/VideoSeriesView';

export default function install(config: ConfigType) {
  config.views.contentTypesViews = {
    ...config.views.contentTypesViews,
    Video: VideoView,
    Episode: VideoView,
    VideoSeries: VideoSeriesView,
  };

  return config;
}
