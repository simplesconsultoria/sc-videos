import { apiRequest } from '@plone/client';
import type PloneClient from '@plone/client';
import type { RequestResponse } from '@plone/client';
import type { VideoMetadata } from '@simplesconsultoria/videos-core';

/**
 * `POST <path>/@video-metadata` of `sc.videos`: resolves an external video URL
 * and returns its structured metadata.
 */
export async function fetchVideoMetadata(
  this: PloneClient,
  { path, videoUrl }: { path: string; videoUrl: string },
): Promise<RequestResponse<VideoMetadata>> {
  const context = path === '/' ? '' : path.replace(/\/+$/, '');
  return apiRequest('post', `${context}/@video-metadata`, {
    config: this.config,
    data: { videoUrl },
  });
}

export const clientEndpoints = {
  fetchVideoMetadata,
};

declare module '@plone/client' {
  interface PloneClientExtensions {
    fetchVideoMetadata: typeof fetchVideoMetadata;
  }
}
