import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEFAULT_PROVIDERS,
  MetadataPreview,
  VideoPlayer,
  applyVideoMetadata,
  buildDescription,
  formatDuration,
  getDefaultThumbnail,
  getEmbedUrl,
  isVideoMetadataPopulated,
  resolveVideo,
} from '../index';
import type { VideoMetadata, VideoProvider } from '../types';

afterEach(cleanup);

const sampleMetadata: VideoMetadata = {
  service: 'youtube',
  video_id: 'dQw4w9WgXcQ',
  title: 'Plone Conference Talk',
  text: 'Line 1\n\n   Line 2 with extra spaces',
  duration: 3725,
  thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
  channel: 'Plone CMS',
  subjects: ['plone', 'video'],
};

describe('video providers and URL helpers', () => {
  it('resolves YouTube and Vimeo URLs', () => {
    expect(resolveVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toEqual(
      { source: 'youtube', videoId: 'dQw4w9WgXcQ' },
    );
    expect(resolveVideo('https://youtu.be/dQw4w9WgXcQ')).toEqual({
      source: 'youtube',
      videoId: 'dQw4w9WgXcQ',
    });
    expect(resolveVideo('https://vimeo.com/123456789')).toEqual({
      source: 'vimeo',
      videoId: '123456789',
    });
    expect(resolveVideo('https://example.com/not-a-video')).toBeNull();
  });

  it('builds default thumbnails and embed URLs', () => {
    const yt = { source: 'youtube', videoId: 'dQw4w9WgXcQ' };
    expect(getDefaultThumbnail(yt, DEFAULT_PROVIDERS)).toBe(
      'https://img.youtube.com/vi/dQw4w9WgXcQ/sddefault.jpg',
    );
    expect(getEmbedUrl(yt, true, DEFAULT_PROVIDERS)).toContain(
      'https://www.youtube.com/embed/dQw4w9WgXcQ',
    );
    expect(getEmbedUrl(yt, true, DEFAULT_PROVIDERS)).toContain('autoplay=1');
    expect(getEmbedUrl({ source: 'unknown', videoId: '1' }, false)).toBeNull();
  });

  it('supports custom providers', () => {
    const custom: VideoProvider = {
      id: 'peertube',
      name: 'PeerTube',
      urlPattern: /peertube\.example\/w\/([a-z0-9]+)/,
      getDefaultThumbnail: (id) => `https://peertube.example/thumb/${id}.jpg`,
      getEmbedUrl: (id, ap) =>
        `https://peertube.example/embed/${id}?autoplay=${ap ? 1 : 0}`,
    };
    const info = resolveVideo('https://peertube.example/w/abc123', [custom]);
    expect(info).toEqual({ source: 'peertube', videoId: 'abc123' });
    expect(getEmbedUrl(info!, false, [custom])).toBe(
      'https://peertube.example/embed/abc123?autoplay=0',
    );
  });
});

describe('formatDuration and metadata helpers', () => {
  it('formats durations', () => {
    expect(formatDuration(0)).toBe('');
    expect(formatDuration(65)).toBe('01:05');
    expect(formatDuration(3725)).toBe('01:02:05');
  });

  it('detects populated metadata', () => {
    expect(isVideoMetadataPopulated(null)).toBe(false);
    expect(isVideoMetadataPopulated({})).toBe(false);
    expect(isVideoMetadataPopulated({ video_id: '' })).toBe(false);
    expect(isVideoMetadataPopulated(sampleMetadata)).toBe(true);
  });

  it('collapses and truncates descriptions', () => {
    expect(buildDescription('  hello\n  world  ')).toBe('hello world');
    expect(
      buildDescription('a'.repeat(40), { maxLength: 10, ellipsis: '...' }),
    ).toBe('aaaaaaa...');
  });

  it('applies metadata only to empty fields', () => {
    const onChange = vi.fn();
    applyVideoMetadata({
      metadata: sampleMetadata,
      formData: { title: 'Custom Title' },
      onChange,
    });
    expect(onChange).toHaveBeenCalledWith('_metadata', sampleMetadata);
    expect(onChange).not.toHaveBeenCalledWith('title', expect.anything());
    expect(onChange).toHaveBeenCalledWith(
      'description',
      'Line 1 Line 2 with extra spaces',
    );
    expect(onChange).toHaveBeenCalledWith('duration', 3725);
    expect(onChange).toHaveBeenCalledWith('channel', 'Plone CMS');
    expect(onChange).toHaveBeenCalledWith('subjects', ['plone', 'video']);
    expect(onChange).toHaveBeenCalledWith('video_id', 'dQw4w9WgXcQ');
    expect(onChange).toHaveBeenCalledWith('service', 'youtube');
  });
});

describe('VideoPlayer and MetadataPreview', () => {
  it('renders a placeholder and switches to an iframe on play', () => {
    render(
      <VideoPlayer
        url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Demo video"
      />,
    );
    const playButton = screen.getByRole('button', { name: 'Play Demo video' });
    expect(screen.getByAltText('Demo video').getAttribute('src')).toBe(
      'https://img.youtube.com/vi/dQw4w9WgXcQ/sddefault.jpg',
    );
    fireEvent.click(playButton);
    const iframe = screen.getByTitle('Demo video');
    expect(iframe.tagName).toBe('IFRAME');
    expect(iframe.getAttribute('src')).toContain('autoplay=1');
    expect(document.activeElement).toBe(iframe);
  });

  it('renders a non-interactive preview in edit mode even when autoplay is enabled', () => {
    const { container } = render(
      <VideoPlayer
        url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        title="Demo video"
        autoplay
        isEditMode
      />,
    );
    expect(container.querySelector('iframe')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    expect(
      container.querySelector('.video-player__play-button--preview'),
    ).toBeTruthy();
  });

  it('renders MetadataPreview with thumbnail, title, channel and duration', () => {
    render(<MetadataPreview metadata={sampleMetadata} />);
    expect(screen.getByText('Plone Conference Talk')).toBeTruthy();
    expect(screen.getByText(/Plone CMS/)).toBeTruthy();
    expect(screen.getByText(/01:02:05/)).toBeTruthy();
  });
});
