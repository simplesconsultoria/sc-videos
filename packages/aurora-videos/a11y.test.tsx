import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { axe } from 'jest-axe';
import type { BlockEditProps } from '@plone/types';
import { createFormStore, FormProvider } from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VideoBlockEdit from './components/Blocks/VideoBlock/VideoBlockEdit';
import VideoBlockView from './components/Blocks/VideoBlock/VideoBlockView';
import VideoURLWidget from './components/Widgets/VideoURLWidget';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

function renderWidget(value: string) {
  const form = createFormStore<Record<string, unknown>>({
    initialValues: { videoUrl: value },
    onSubmit: () => {},
  });
  return render(
    <FormProvider form={form}>
      <WidgetContextProvider mode="edit" path="/videos">
        <VideoURLWidget
          name="videoUrl"
          label="Video URL"
          description="The address of the video on YouTube or Vimeo"
          value={value}
          onChange={() => {}}
          onBlur={() => {}}
        />
      </WidgetContextProvider>
    </FormProvider>,
  );
}

describe('accessibility', () => {
  it('has no violations in the empty video URL widget', async () => {
    const { container } = renderWidget('');
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the video URL widget with its actions', async () => {
    const { container } = renderWidget(YOUTUBE_URL);
    expect(
      screen.getByRole('button', { name: 'Fetch metadata' }),
    ).toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations when fetching the metadata fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'Video not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    const { container } = renderWidget(YOUTUBE_URL);
    screen.getByRole('button', { name: 'Fetch metadata' }).click();
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the published video block', async () => {
    const { container } = render(
      <VideoBlockView
        data={{
          '@type': 'video',
          href: [
            {
              '@id': '/videos/demo',
              Title: 'Demo Talk',
              videoUrl: YOUTUBE_URL,
            },
          ],
          showCaption: true,
          title: 'Caption heading',
          description: 'Caption summary',
        }}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the video block editor', async () => {
    const { container } = render(
      <VideoBlockEdit
        {...({
          block: 'vid-1',
          selected: true,
          onSelectBlock: vi.fn(),
          setBlock: vi.fn(),
          onChangeBlock: vi.fn(),
          data: { '@type': 'video', url: YOUTUBE_URL },
        } as unknown as BlockEditProps)}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the empty video block editor', async () => {
    const { container } = render(
      <VideoBlockEdit
        {...({
          block: 'vid-2',
          selected: true,
          onSelectBlock: vi.fn(),
          setBlock: vi.fn(),
          onChangeBlock: vi.fn(),
          data: { '@type': 'video' },
        } as unknown as BlockEditProps)}
      />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });
});
