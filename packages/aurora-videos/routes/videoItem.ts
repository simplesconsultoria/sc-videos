import { RouterContextProvider, type LoaderFunctionArgs } from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { flattenToAppURL } from '@plone/helpers';
import { backendErrorResponse } from '../helpers/backendError';

/** The fields of a Plone content item this route reads. */
interface VideoItemContent {
  '@id'?: string;
  '@type'?: string;
  title?: string;
  Title?: string;
  description?: string;
  Description?: string;
  preview_image?: unknown;
  image_scales?: Record<string, unknown[]> | null;
  hasPreviewImage?: boolean;
  videoUrl?: unknown;
}

/**
 * `GET /@video-item/<content path>`:
 * Loads a Plone content item through Aurora's authenticated server client and
 * returns the normalized `VideoHref` payload (`videoUrl`, `image_scales`,
 * `hasPreviewImage`, `Title`, `Description`, etc.) needed by the Video block.
 *
 * Aurora's stock `/@objectBrowserWidget` route only requests `is_folderish`
 * from Plone's catalog search, so selected `Video` / `Episode` brains lack
 * `videoUrl` and `image_scales` until hydrated through this endpoint.
 */
export async function loader({
  params,
  context,
}: LoaderFunctionArgs<RouterContextProvider>) {
  const rawPath = (params['*'] || '').replace(/^\/+/, '');
  if (!rawPath) {
    return Response.json({ error: 'Missing content path' }, { status: 400 });
  }

  const cli = context.get(ploneClientContext);
  try {
    const { data } = await cli.getContent({ path: `/${rawPath}` });
    const content = flattenToAppURL(data) as VideoItemContent;
    const previewImage = content?.preview_image ?? null;
    const imageScales =
      content?.image_scales ??
      (previewImage ? { preview_image: [previewImage] } : {});

    return Response.json({
      '@id': content?.['@id'] ?? `/${rawPath}`,
      '@type': content?.['@type'],
      Title: content?.title ?? content?.Title ?? '',
      title: content?.title ?? content?.Title ?? '',
      Description: content?.description ?? content?.Description ?? '',
      description: content?.description ?? content?.Description ?? '',
      hasPreviewImage: Boolean(
        previewImage ||
        content?.hasPreviewImage ||
        imageScales?.preview_image?.length,
      ),
      image_scales: imageScales,
      videoUrl: typeof content?.videoUrl === 'string' ? content.videoUrl : '',
    });
  } catch (error) {
    return backendErrorResponse(error, 'Failed to load video item');
  }
}
