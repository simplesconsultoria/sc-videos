import React from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { IntlProvider } from 'react-intl';
import { MemoryRouter } from 'react-router-dom';
import { VideoBlockView } from '@simplesconsultoria/volto-videos/components/Blocks/VideoBlock/View';
import type {
  VideoBlockData,
  VideoHref,
} from '@simplesconsultoria/volto-videos/components/Blocks/VideoBlock';
import VideoURLWidget from '@simplesconsultoria/volto-videos/components/Widgets/VideoURLWidget';
import MetadataPreview from '@simplesconsultoria/volto-videos/components/Sidebar/MetadataPreview';

afterEach(cleanup);

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

const HREF: VideoHref = {
  '@id': 'https://example.com/a-video',
  Title: 'A Video',
  title: 'A Video',
  Description: 'd',
  hasPreviewImage: false,
  image_scales: {} as unknown as VideoHref['image_scales'],
  videoUrl: YOUTUBE_URL,
};

const blockData: VideoBlockData = {
  href: [HREF],
  align: 'center',
  size: 'l',
  showCaption: true,
  title: 'The title',
  description: 'The description',
};

function renderWidget(value: string) {
  return render(
    <IntlProvider locale="en" messages={{}}>
      <MemoryRouter initialEntries={['/videos/edit']}>
        <VideoURLWidget
          id="videoUrl"
          title="Video URL"
          description="The address of the video on YouTube or Vimeo"
          value={value}
          onChange={() => {}}
          onBlur={() => {}}
          onClick={() => {}}
        />
      </MemoryRouter>
    </IntlProvider>,
  );
}

describe('accessibility', () => {
  it('has no violations in the published video block', async () => {
    const { container } = render(<VideoBlockView data={blockData} />);
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the video block preview of the editor', async () => {
    const { container } = render(
      <VideoBlockView data={blockData} isEditMode />,
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the empty video URL widget', async () => {
    const { container } = renderWidget('');
    expect((await axe(container)).violations).toEqual([]);
  });

  it('has no violations in the video URL widget with its actions', async () => {
    const { container } = renderWidget(YOUTUBE_URL);
    expect((await axe(container)).violations).toEqual([]);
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
