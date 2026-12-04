import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import type { BlockEditProps } from '@plone/types';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VideoBlockEdit from './VideoBlockEdit';
import VideoBlockView, { resolvePreviewImage } from './VideoBlockView';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('VideoBlockView (Aurora)', () => {
  it('renders a referenced Video item with preview image and caption', () => {
    render(
      <VideoBlockView
        data={{
          '@type': 'video',
          href: [
            {
              '@id': '/videos/demo',
              Title: 'Demo Talk',
              videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
              image_scales: {
                preview_image: [
                  {
                    scales: {
                      great: { download: '@@images/preview_image/great' },
                    },
                  },
                ],
              },
            },
          ],
          showCaption: true,
          title: 'Caption heading',
          description: 'Caption summary',
        }}
      />,
    );

    expect(screen.getByText('Caption heading')).toBeInTheDocument();
    expect(screen.getByText('Caption summary')).toBeInTheDocument();
    const img = screen.getByAltText('Demo Talk');
    expect(img).toHaveAttribute(
      'src',
      '/videos/demo/@@images/preview_image/great',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Play Demo Talk' }));
    expect(screen.getByTitle('Demo Talk').tagName).toBe('IFRAME');
  });

  it('falls back to direct url for standard Aurora video blocks', () => {
    render(
      <VideoBlockView
        data={{
          '@type': 'video',
          url: 'https://vimeo.com/123456789',
        }}
      />,
    );
    expect(
      screen.getByRole('button', { name: 'Play video' }),
    ).toBeInTheDocument();
  });

  it('resolves preview images from href scales', () => {
    expect(
      resolvePreviewImage({
        '@id': '/videos/clip/',
        image_scales: {
          preview_image: [{ download: '@@images/preview_image' }],
        },
      }),
    ).toBe('/videos/clip/@@images/preview_image');
  });

  it('keeps the player non-interactive in edit mode and exposes a sidebar shortcut when selected', () => {
    const sidebar = document.createElement('aside');
    sidebar.id = 'sidebar';
    const form = document.createElement('form');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    form.appendChild(checkbox);
    sidebar.appendChild(form);
    document.body.appendChild(sidebar);

    try {
      const onSelectBlock = vi.fn();
      const { container } = render(
        <VideoBlockEdit
          {...({
            block: 'vid-1',
            selected: true,
            onSelectBlock,
            setBlock: vi.fn(),
            onChangeBlock: vi.fn(),
            data: {
              '@type': 'video',
              autoPlay: true,
              url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
            },
          } as unknown as BlockEditProps)}
        />,
      );

      // Must not auto-play iframe inside the editor.
      expect(container.querySelector('iframe')).toBeNull();
      expect(
        screen.queryByRole('button', { name: /Play/i }),
      ).not.toBeInTheDocument();

      const settingsBtn = screen.getByRole('button', {
        name: 'Edit video block settings',
      });
      fireEvent.click(settingsBtn);
      expect(document.activeElement).toBe(checkbox);
    } finally {
      sidebar.remove();
    }
  });

  it('hydrates videoUrl and preview image via /@video-item when ObjectBrowser returns a bare brain', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          '@id': '/videos/demo',
          '@type': 'Video',
          Title: 'Hydrated Video',
          title: 'Hydrated Video',
          Description: 'Hydrated summary',
          description: 'Hydrated summary',
          hasPreviewImage: true,
          image_scales: {
            preview_image: [
              { download: '/videos/demo/@@images/preview_image' },
            ],
          },
          videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    );

    const setBlock = vi.fn();
    render(
      <VideoBlockEdit
        {...({
          block: 'vid-2',
          selected: true,
          onSelectBlock: vi.fn(),
          setBlock,
          onChangeBlock: vi.fn(),
          data: {
            '@type': 'video',
            href: [
              {
                '@id': '/videos/demo',
                title: 'Hydrated Video',
              },
            ],
          },
        } as unknown as BlockEditProps)}
      />,
    );

    await waitFor(() => {
      expect(setBlock).toHaveBeenCalledWith(
        expect.objectContaining({
          href: [
            expect.objectContaining({
              '@id': '/videos/demo',
              videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
              hasPreviewImage: true,
            }),
          ],
          title: 'Hydrated Video',
          description: 'Hydrated summary',
        }),
      );
    });
    expect(fetchSpy).toHaveBeenCalledWith(
      '/@video-item/videos/demo',
      expect.objectContaining({ method: 'GET' }),
    );
  });
});
