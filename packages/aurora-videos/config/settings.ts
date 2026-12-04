import type { ConfigType } from '@plone/registry';
import { DEFAULT_DESCRIPTION_TRUNCATION } from '@simplesconsultoria/videos-core';
import type { DescriptionTruncationSettings } from '@simplesconsultoria/videos-core';

export interface VideosSettings {
  description: DescriptionTruncationSettings;
}

declare module '@plone/types' {
  export interface SettingsConfig {
    voltoVideos?: VideosSettings;
  }
}

export default function install(config: ConfigType) {
  config.settings.voltoVideos = {
    description: { ...DEFAULT_DESCRIPTION_TRUNCATION },
    ...config.settings.voltoVideos,
  };

  return config;
}
