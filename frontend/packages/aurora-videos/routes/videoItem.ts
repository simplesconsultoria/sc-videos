import { RouterContextProvider, type LoaderFunctionArgs } from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { flattenToAppURL } from '@plone/helpers';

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
    const content = flattenToAppURL(data) as Record<string, any>;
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
  } catch (error: any) {
    const status = Number(error?.status);
    return Response.json(
      {
        error:
          error?.data?.error ||
          error?.data?.message ||
          'Failed to load video item',
      },
      { status: status >= 400 && status < 600 ? status : 502 },
    );
  }
}
