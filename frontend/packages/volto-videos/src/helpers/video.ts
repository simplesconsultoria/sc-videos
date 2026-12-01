/**
 * Video URL resolution, thumbnail, and embed URL helpers.
 *
 * All provider logic is looked up from the @plone/registry utility system,
 * so third-party add-ons can register new providers without patching this module.
 */
import config from '@plone/registry';
import {
  getDefaultThumbnail as coreGetDefaultThumbnail,
  getEmbedUrl as coreGetEmbedUrl,
  resolveVideo as coreResolveVideo,
} from '@simplesconsultoria/videos-core';
import type {
  VideoInfo,
  VideoProvider,
} from '@simplesconsultoria/volto-videos/types/videoPlayer';

/**
 * Return every registered VideoProvider.
 */
export function getVideoProviders(): VideoProvider[] {
  const utilities = config.getUtilities({ type: 'videoProvider' });
  return utilities.map((u) => u.method());
}

/**
 * Resolve a video URL to its source and ID.
 * Returns null if the URL doesn't match any registered provider.
 */
export function resolveVideo(url: string): VideoInfo | null {
  return coreResolveVideo(url, getVideoProviders());
}

/**
 * Return the default thumbnail URL for a video.
 */
export function getDefaultThumbnail(info: VideoInfo): string | null {
  return coreGetDefaultThumbnail(info, getVideoProviders());
}

/**
 * Build the embed iframe URL for a video.
 */
export function getEmbedUrl(info: VideoInfo, autoplay: boolean): string | null {
  return coreGetEmbedUrl(info, autoplay, getVideoProviders());
}
