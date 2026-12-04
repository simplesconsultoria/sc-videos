import type {
  FetchVideoMetadataResult,
  VideoMetadata,
} from '@simplesconsultoria/videos-core';

export const VIDEO_METADATA_ROUTE = '/@video-metadata';
export const VIDEO_ITEM_ROUTE = '/@video-item';

export interface HydratedVideoItem {
  '@id': string;
  '@type'?: string;
  Title?: string;
  title?: string;
  Description?: string;
  description?: string;
  hasPreviewImage?: boolean;
  image_scales?: Record<
    string,
    Array<{
      download?: string;
      scales?: Record<string, { download?: string }>;
    }>
  >;
  videoUrl?: string;
}

export interface FetchVideoItemResult {
  data: HydratedVideoItem | null;
  error: string | null;
}

/**
 * Hydrate a selected Plone `Video` / `Episode` item's `videoUrl` and
 * `image_scales` through Aurora's `/@video-item` resource route. Never throws.
 */
export async function fetchVideoItem(
  itemPath: string,
): Promise<FetchVideoItemResult> {
  const normalized = itemPath
    .replace(/^https?:\/\/[^/]+/, '')
    .replace(/^\/+/, '');
  if (!normalized) {
    return { data: null, error: 'Missing content path' };
  }
  try {
    const response = await fetch(`${VIDEO_ITEM_ROUTE}/${normalized}`, {
      method: 'GET',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
      },
    });
    const body = (await response.json().catch(() => null)) as
      (HydratedVideoItem & { error?: string; message?: string }) | null;
    if (!response.ok || !body) {
      return {
        data: null,
        error: body?.error || body?.message || 'Failed to load video item',
      };
    }
    return { data: body, error: null };
  } catch {
    return { data: null, error: 'Failed to connect to video item service' };
  }
}

/**
 * Fetch external video metadata through Aurora's resource route, which forwards
 * the request with the signed-in user's credentials. Never throws.
 */
export async function fetchVideoMetadata(
  videoUrl: string,
  contextPath: string,
): Promise<FetchVideoMetadataResult> {
  const context = contextPath === '/' ? '' : contextPath.replace(/\/+$/, '');
  try {
    const response = await fetch(`${VIDEO_METADATA_ROUTE}${context}`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ videoUrl }),
    });
    const body = (await response.json().catch(() => null)) as
      (VideoMetadata & { error?: string; message?: string }) | null;
    if (!response.ok || !body || typeof body.video_id !== 'string') {
      return {
        data: null,
        error: body?.error || body?.message || 'Failed to fetch video metadata',
      };
    }
    return { data: body, error: null };
  } catch {
    return { data: null, error: 'Failed to connect to metadata service' };
  }
}
