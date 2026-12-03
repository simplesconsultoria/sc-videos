import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  RouterContextProvider,
  type ActionFunctionArgs,
  type RouterContext,
} from 'react-router';
import { ploneClientContext } from '@plone/aurora/app/middleware.server';
import { action } from './videoMetadata';

/** The PloneClient that `ploneClientContext` holds. */
type PloneClient =
  typeof ploneClientContext extends RouterContext<infer T> ? T : never;

vi.mock('@plone/aurora/app/middleware.server', async () => {
  const { createContext } = await import('react-router');
  return { ploneClientContext: createContext() };
});

afterEach(() => {
  vi.restoreAllMocks();
});

function makeContext(fetchVideoMetadata: ReturnType<typeof vi.fn>) {
  const ctx = new RouterContextProvider();
  ctx.set(ploneClientContext, { fetchVideoMetadata } as unknown as PloneClient);
  return ctx;
}

describe('POST /@video-metadata/*', () => {
  it('rejects non-POST methods with 405', async () => {
    const res = await action({
      params: { '*': 'videos' },
      request: new Request('http://localhost/@video-metadata/videos', {
        method: 'GET',
      }),
      context: makeContext(vi.fn()),
    } as unknown as ActionFunctionArgs<RouterContextProvider>);
    expect(res.status).toBe(405);
  });

  it('rejects missing or empty videoUrl with 400', async () => {
    const res = await action({
      params: { '*': 'videos' },
      request: new Request('http://localhost/@video-metadata/videos', {
        method: 'POST',
        body: JSON.stringify({ videoUrl: '' }),
        headers: { 'Content-Type': 'application/json' },
      }),
      context: makeContext(vi.fn()),
    } as unknown as ActionFunctionArgs<RouterContextProvider>);
    expect(res.status).toBe(400);
  });

  it('forwards the request to PloneClient and returns metadata', async () => {
    const payload = {
      service: 'youtube',
      video_id: 'dQw4w9WgXcQ',
      title: 'Demo',
      text: 'Desc',
      duration: 60,
      thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      channel: 'Channel',
      subjects: [],
    };
    const fetchVideoMetadata = vi.fn().mockResolvedValue({ data: payload });
    const res = await action({
      params: { '*': 'videos' },
      request: new Request('http://localhost/@video-metadata/videos', {
        method: 'POST',
        body: JSON.stringify({
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        }),
        headers: { 'Content-Type': 'application/json' },
      }),
      context: makeContext(fetchVideoMetadata),
    } as unknown as ActionFunctionArgs<RouterContextProvider>);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual(payload);
    expect(fetchVideoMetadata).toHaveBeenCalledWith({
      path: '/videos',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    });
  });

  it('propagates backend errors cleanly', async () => {
    const fetchVideoMetadata = vi.fn().mockRejectedValue({
      status: 400,
      data: { error: 'Unsupported video URL' },
    });
    const res = await action({
      params: { '*': '' },
      request: new Request('http://localhost/@video-metadata/', {
        method: 'POST',
        body: JSON.stringify({ videoUrl: 'https://example.com/nope' }),
        headers: { 'Content-Type': 'application/json' },
      }),
      context: makeContext(fetchVideoMetadata),
    } as unknown as ActionFunctionArgs<RouterContextProvider>);
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: 'Unsupported video URL' });
  });
});
