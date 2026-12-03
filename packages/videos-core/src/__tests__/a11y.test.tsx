import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { afterEach, describe, expect, it } from 'vitest';
import { MetadataPreview, VideoPlayer } from '../index';

afterEach(cleanup);

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

describe('accessibility', () => {
  it('has no violations in the player before it plays', async () => {
    const { container } = render(
      <VideoPlayer url={YOUTUBE_URL} title="Plone Conference Talk" />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the player without a title or a thumbnail', async () => {
    const { container } = render(
      <VideoPlayer
        url={YOUTUBE_URL}
        providers={[
          {
            id: 'youtube',
            name: 'YouTube',
            urlPattern: /v=([\w-]{11})/,
            getDefaultThumbnail: () => '',
            getEmbedUrl: (id) => `https://www.youtube.com/embed/${id}`,
          },
        ]}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the player preview of the editor', async () => {
    const { container } = render(
      <VideoPlayer
        url={YOUTUBE_URL}
        title="Plone Conference Talk"
        isEditMode
      />,
    );
    expect(screen.queryByRole('button')).toBeNull();
    expect((await axe(container)).violations).toEqual([]);
  });

  it('keeps the playing video reachable with the keyboard', async () => {
    const { container } = render(
      <VideoPlayer url={YOUTUBE_URL} title="Plone Conference Talk" />,
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Play Plone Conference Talk' }),
    );

    const iframe = container.querySelector('iframe');
    expect(iframe).not.toBeNull();
    expect(iframe?.getAttribute('title')).toBe('Plone Conference Talk');
    // An iframe with tabindex="-1" takes the player's own controls out of
    // the tab order (axe rule frame-focusable-content).
    expect(iframe?.getAttribute('tabindex')).not.toBe('-1');
    expect(document.activeElement).toBe(iframe);
    // jsdom cannot load the provider's page in the frame.
    expect((await axe(container, { iframes: false })).violations).toEqual([]);
  });

  it('has no violations in the metadata preview', async () => {
    const { container } = render(
      <MetadataPreview
        metadata={{
          service: 'youtube',
          video_id: 'dQw4w9WgXcQ',
          title: 'Plone Conference Talk',
          text: '',
          duration: 3725,
          thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
          channel: 'Plone CMS',
          subjects: [],
        }}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
