import { describe, expect, it, vi } from 'vitest';
import {
  RouterContextProvider,
  type LoaderFunctionArgs,
  type RouterContext,
} from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { loader } from './videoItem';

/** The PloneClient that `ploneClientContext` holds. */
type PloneClient =
  typeof ploneClientContext extends RouterContext<infer T> ? T : never;

vi.mock('@plone/aurora/app/middleware.server', async () => {
  const { createContext } = await import('react-router');
  return { ploneClientContext: createContext() };
});

function makeContext(getContent: ReturnType<typeof vi.fn>) {
  const ctx = new RouterContextProvider();
  ctx.set(ploneClientContext, { getContent } as unknown as PloneClient);
  return ctx;
}

describe('/@video-item route loader', () => {
  it('returns 400 when path is empty', async () => {
    const res = await loader({
      params: { '*': '' },
      request: new Request('http://localhost/@video-item/'),
      context: makeContext(vi.fn()),
    } as unknown as LoaderFunctionArgs<RouterContextProvider>);
    expect(res.status).toBe(400);
  });

  it('hydrates videoUrl and normalizes preview_image into image_scales', async () => {
    const getContent = vi.fn().mockResolvedValue({
      data: {
        '@id': 'http://localhost:8080/Plone/videos/talk',
        '@type': 'Video',
        title: 'Plone Talk',
        description: 'Great talk',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        preview_image: {
          download:
            'http://localhost:8080/Plone/videos/talk/@@images/preview_image.jpeg',
          scales: {
            great: {
              download:
                'http://localhost:8080/Plone/videos/talk/@@images/preview_image-great.jpeg',
            },
          },
        },
        image_scales: null,
      },
    });

    const res = await loader({
      params: { '*': 'videos/talk' },
      request: new Request('http://localhost/@video-item/videos/talk'),
      context: makeContext(getContent),
    } as unknown as LoaderFunctionArgs<RouterContextProvider>);

    expect(res.status).toBe(200);
    expect(getContent).toHaveBeenCalledWith({ path: '/videos/talk' });
    const body = await res.json();
    expect(body.videoUrl).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(body.hasPreviewImage).toBe(true);
    expect(body.image_scales.preview_image[0].scales.great.download).toContain(
      '@@images/preview_image-great.jpeg',
    );
  });
});
