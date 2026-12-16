import type { VideoMetadata } from '@simplesconsultoria/videos-core';
import { describe, expect, it } from 'vitest';
import { mergeVideoMetadata } from './videoValues';

const first: VideoMetadata = {
  service: 'youtube',
  video_id: 'first-id',
  title: 'First video',
  text: 'About the first video',
  duration: 100,
  thumbnail_url: 'https://img.example/first.jpg',
  channel: 'First channel',
  subjects: ['first'],
};

const second: VideoMetadata = {
  service: 'vimeo',
  video_id: 'second-id',
  title: 'Second video',
  text: 'About the second video',
  duration: 200,
  thumbnail_url: 'https://img.example/second.jpg',
  channel: 'Second channel',
  subjects: ['second'],
};

const plateBlocks = (title: string) => ({
  main: {
    '@type': 'plate',
    value: [
      { type: 'title', children: [{ text: title }] },
      { type: 'p', children: [{ text: 'Body' }] },
    ],
  },
});

describe('mergeVideoMetadata', () => {
  it('fills in a new item from the metadata', () => {
    const values = mergeVideoMetadata({
      values: {},
      videoUrl: 'https://youtu.be/first-id',
      metadata: first,
    });

    expect(values).toEqual({
      videoUrl: 'https://youtu.be/first-id',
      _metadata: first,
      title: 'First video',
      description: 'About the first video',
      subjects: ['first'],
      duration: 100,
      channel: 'First channel',
      video_id: 'first-id',
      service: 'youtube',
    });
    expect(values).not.toHaveProperty('blocks');
  });

  it('shortens the description', () => {
    const values = mergeVideoMetadata({
      values: {},
      videoUrl: 'https://youtu.be/first-id',
      metadata: { ...first, text: 'a long   description' },
      descriptionSettings: { maxLength: 10, ellipsis: '…' },
    });

    expect(values.description).toBe('a long de…');
  });

  it('replaces what the previous video gave, and the title node', () => {
    const values = mergeVideoMetadata({
      values: {
        '@id': '/videos/first',
        videoUrl: '',
        _metadata: first,
        title: 'First video',
        description: 'About the first video',
        subjects: ['first'],
        duration: 100,
        channel: 'First channel',
        video_id: 'first-id',
        service: 'youtube',
        blocks: plateBlocks('First video'),
      },
      videoUrl: 'https://vimeo.com/second-id',
      metadata: second,
    });

    expect(values).toMatchObject({
      '@id': '/videos/first',
      videoUrl: 'https://vimeo.com/second-id',
      _metadata: second,
      title: 'Second video',
      description: 'About the second video',
      subjects: ['second'],
      duration: 200,
      channel: 'Second channel',
      video_id: 'second-id',
      service: 'vimeo',
      blocks: plateBlocks('Second video'),
    });
  });

  it('keeps what the editor wrote, but not the identity of the old video', () => {
    const values = mergeVideoMetadata({
      values: {
        videoUrl: '',
        _metadata: first,
        title: 'My own title',
        description: 'My own description',
        subjects: ['mine'],
        duration: 100,
        channel: 'First channel',
        video_id: 'first-id',
        service: 'youtube',
        blocks: plateBlocks('My own title'),
      },
      videoUrl: 'https://vimeo.com/second-id',
      metadata: { ...second, channel: '' },
    });

    expect(values).toMatchObject({
      title: 'My own title',
      description: 'My own description',
      subjects: ['mine'],
      duration: 200,
      channel: null,
      video_id: 'second-id',
      service: 'vimeo',
      blocks: plateBlocks('My own title'),
    });
  });

  it('does not change the values it is given', () => {
    const given = { title: 'First video', _metadata: first };

    mergeVideoMetadata({
      values: given,
      videoUrl: 'https://vimeo.com/second-id',
      metadata: second,
    });

    expect(given).toEqual({ title: 'First video', _metadata: first });
  });
});
