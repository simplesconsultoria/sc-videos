/**
 * Fetch video metadata from the @@video-metadata service.
 */
import Api from '@plone/volto/helpers/Api/Api';
import { isVideoMetadataPopulated } from '@simplesconsultoria/videos-core';
import type { FetchVideoMetadataResult } from '@simplesconsultoria/videos-core';
import type { VideoMetadata } from '@simplesconsultoria/volto-videos/types/widgets';

export { isVideoMetadataPopulated };
export type { FetchVideoMetadataResult };

/**
 * Volto's `Api` attaches its HTTP methods at runtime, so TypeScript cannot
 * see them; this types the one we use.
 */
interface ApiClient {
  post: <T>(path: string, options: { data: unknown }) => Promise<T>;
}

/**
 * Fetch video metadata from the backend service.
 *
 * Goes through Volto's `Api` client, which resolves the API URL and sends
 * the `auth_token` cookie as a Bearer token. A plain `fetch` reaches Plone
 * as Anonymous, because plone.restapi never reads that cookie.
 *
 * Returns either the metadata or an error message, never throws.
 */
export async function fetchVideoMetadata(
  videoUrl: string,
  contextUrl: string,
): Promise<FetchVideoMetadataResult> {
  const api = new Api() as unknown as ApiClient;
  try {
    const data = await api.post<VideoMetadata>(
      `${contextUrl}/@video-metadata`,
      { data: { videoUrl } },
    );
    return { data, error: null };
  } catch (err: any) {
    if (!err?.response) {
      return { data: null, error: 'Failed to connect to metadata service' };
    }
    return {
      data: null,
      error: err.response.body?.error ?? 'Failed to fetch video metadata',
    };
  }
}
