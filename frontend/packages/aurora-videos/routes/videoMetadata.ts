import { RouterContextProvider, type ActionFunctionArgs } from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';

/**
 * `POST /@video-metadata/<content path>` with `{"videoUrl": "<url>"}`:
 * proxies `sc.videos`'s `@video-metadata` REST service through Aurora's
 * server client, forwarding the authenticated user's credentials.
 */
export async function action({
  params,
  request,
  context,
}: ActionFunctionArgs<RouterContextProvider>) {
  if (request.method !== 'POST') {
    return Response.json(
      { error: 'Method not allowed' },
      { status: 405, headers: { Allow: 'POST' } },
    );
  }
  const body = (await request.json().catch(() => null)) as {
    videoUrl?: unknown;
  } | null;
  if (typeof body?.videoUrl !== 'string' || !body.videoUrl.trim()) {
    return Response.json(
      { error: 'Invalid payload: expected a "videoUrl" string' },
      { status: 400 },
    );
  }

  const cli = context.get(ploneClientContext);
  try {
    const { data } = await cli.fetchVideoMetadata({
      path: `/${params['*'] || ''}`,
      videoUrl: body.videoUrl,
    });
    return Response.json(data);
  } catch (error: any) {
    const status = Number(error?.status);
    return Response.json(
      {
        error:
          error?.data?.error ||
          error?.data?.message ||
          'Failed to fetch video metadata',
      },
      { status: status >= 400 && status < 600 ? status : 502 },
    );
  }
}
