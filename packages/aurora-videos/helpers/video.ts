import config from '@plone/registry';
import {
  DEFAULT_PROVIDERS,
  getDefaultThumbnail as coreGetDefaultThumbnail,
  getEmbedUrl as coreGetEmbedUrl,
  resolveVideo as coreResolveVideo,
} from '@simplesconsultoria/videos-core';
import type { VideoInfo, VideoProvider } from '@simplesconsultoria/videos-core';

/** Return every registered VideoProvider utility, falling back to defaults. */
export function getVideoProviders(): readonly VideoProvider[] {
  const utilities = config.getUtilities({ type: 'videoProvider' });
  if (!utilities.length) return DEFAULT_PROVIDERS;
  return utilities.map((u) => u.method() as VideoProvider);
}

export function resolveVideo(url: string): VideoInfo | null {
  return coreResolveVideo(url, getVideoProviders());
}

export function getDefaultThumbnail(info: VideoInfo): string | null {
  return coreGetDefaultThumbnail(info, getVideoProviders());
}

export function getEmbedUrl(info: VideoInfo, autoplay: boolean): string | null {
  return coreGetEmbedUrl(info, autoplay, getVideoProviders());
}
