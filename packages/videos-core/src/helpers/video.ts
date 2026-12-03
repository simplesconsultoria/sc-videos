import { DEFAULT_PROVIDERS } from '../providers';
import type { VideoInfo, VideoProvider } from '../types';

/**
 * Resolve a video URL to its source and ID.
 * Returns null if the URL doesn't match any provider.
 */
export function resolveVideo(
  url: string,
  providers: readonly VideoProvider[] = DEFAULT_PROVIDERS,
): VideoInfo | null {
  for (const provider of providers) {
    const match = url.match(provider.urlPattern);
    if (match) {
      return { source: provider.id, videoId: match[1] };
    }
  }
  return null;
}

/**
 * Return the default thumbnail URL for a resolved video.
 */
export function getDefaultThumbnail(
  info: VideoInfo,
  providers: readonly VideoProvider[] = DEFAULT_PROVIDERS,
): string | null {
  const provider = providers.find((p) => p.id === info.source);
  if (!provider) return null;
  return provider.getDefaultThumbnail(info.videoId);
}

/**
 * Build the embed iframe URL for a resolved video.
 */
export function getEmbedUrl(
  info: VideoInfo,
  autoplay: boolean,
  providers: readonly VideoProvider[] = DEFAULT_PROVIDERS,
): string | null {
  const provider = providers.find((p) => p.id === info.source);
  if (!provider) return null;
  return provider.getEmbedUrl(info.videoId, autoplay);
}
