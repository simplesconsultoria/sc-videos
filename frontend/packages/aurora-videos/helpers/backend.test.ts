import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchVideoMetadata } from './backend';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchVideoMetadata (Aurora browser helper)', () => {
  it('posts to /@video-metadata with the normalized context path', async () => {
    const metadata = {
      service: 'youtube',
      video_id: 'dQw4w9WgXcQ',
      title: 'Talk',
      text: 'Summary',
      duration: 120,
      thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      channel: 'Plone',
      subjects: ['plone'],
    };
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(metadata), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const result = await fetchVideoMetadata(
      'https://youtu.be/dQw4w9WgXcQ',
      '/videos/',
    );
    expect(result).toEqual({ data: metadata, error: null });
    expect(fetchMock).toHaveBeenCalledWith(
      '/@video-metadata/videos',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
      }),
    );
  });

  it('returns an error message without throwing on failure', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ error: 'Unsupported video URL' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const result = await fetchVideoMetadata('https://example.com', '/');
    expect(result).toEqual({ data: null, error: 'Unsupported video URL' });
  });
});
