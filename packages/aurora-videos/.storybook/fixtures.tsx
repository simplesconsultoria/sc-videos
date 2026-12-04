import type { Decorator } from '@storybook/react-vite';
import type { VideoMetadata } from '@simplesconsultoria/videos-core';
import type { VideoHref } from '../components/Blocks/VideoBlock/VideoBlockView';

// The data of the Volto add-on's stories: both Storybooks show the same
// videos, so their stories compare side by side.

export const YOUTUBE_URL = 'https://www.youtube.com/watch?v=x7QX9tQxEBc';
export const YOUTUBE_LIVE_URL = 'https://www.youtube.com/live/ATy8ALW63rQ';
export const VIMEO_URL = 'https://vimeo.com/110591222';

export const YOUTUBE_PREVIEW =
  'https://i.ytimg.com/vi/x7QX9tQxEBc/maxresdefault.jpg';
export const VIMEO_PREVIEW =
  'https://i.vimeocdn.com/video/494898553-7d9ffca85c819d438d3125c608e8cc665a44429ca619f7b2e742149f3e22deb4-d_295x166?region=us';

export const YOUTUBE_METADATA: VideoMetadata = {
  service: 'youtube',
  video_id: 'x7QX9tQxEBc',
  title: 'Sample YouTube Video',
  text: 'A short clip used to exercise the VideoURL widget.',
  duration: 212,
  thumbnail_url: YOUTUBE_PREVIEW,
  channel: 'Sample Channel',
  subjects: ['sample', 'video'],
};

export const VIMEO_METADATA: VideoMetadata = {
  service: 'vimeo',
  video_id: '110591222',
  title: 'Sample Vimeo Video',
  text: 'A Vimeo clip used to exercise the VideoURL widget.',
  duration: 180,
  thumbnail_url: VIMEO_PREVIEW,
  channel: 'Sample Vimeo Channel',
  subjects: ['sample', 'vimeo'],
};

// The Video block builds the preview as `${href['@id']}/${download}`.
export const YOUTUBE_HREF: VideoHref = {
  '@id': 'https://i.ytimg.com/vi/x7QX9tQxEBc',
  Title: 'Sample YouTube Video',
  Description: 'A short clip used to exercise the Video block.',
  hasPreviewImage: true,
  image_scales: {
    preview_image: [{ scales: { great: { download: 'maxresdefault.jpg' } } }],
  },
  videoUrl: YOUTUBE_URL,
};

export const VIMEO_HREF: VideoHref = {
  '@id': 'https://i.vimeocdn.com/video',
  Title: 'Sample Vimeo Video',
  Description: 'Vimeo source.',
  hasPreviewImage: true,
  image_scales: {
    preview_image: [
      {
        scales: {
          great: {
            download:
              '494898553-7d9ffca85c819d438d3125c608e8cc665a44429ca619f7b2e742149f3e22deb4-d_295x166?region=us',
          },
        },
      },
    ],
  },
  videoUrl: VIMEO_URL,
};

export const YOUTUBE_LIVE_HREF: VideoHref = {
  '@id': 'https://example.com/live-item',
  Title: 'YouTube Live Stream',
  Description: 'A live URL variant.',
  hasPreviewImage: false,
  image_scales: {},
  videoUrl: YOUTUBE_LIVE_URL,
};

/**
 * Answers the add-on's `/@video-metadata` requests, as its route does with
 * the backend's answer. Returns the function that restores `fetch`, for a
 * story's `beforeEach`.
 */
export function mockMetadataRoute(
  answer: (videoUrl: string) => Response | Promise<Response>,
) {
  const original = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    if (!String(input).startsWith('/@video-metadata')) {
      return original(input, init);
    }
    const { videoUrl } = JSON.parse(String(init?.body ?? '{}'));
    return answer(videoUrl);
  };
  return () => {
    globalThis.fetch = original;
  };
}

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

/** The backend's answers, as in the Volto add-on's MSW handlers. */
export const metadataAnswers = {
  success: (videoUrl: string) => {
    if (videoUrl.includes('vimeo.com')) return json(VIMEO_METADATA);
    if (/youtube\.com|youtu\.be/.test(videoUrl)) return json(YOUTUBE_METADATA);
    return json({ error: 'Unsupported video URL' }, 400);
  },
  unsupported: () => json({ error: 'Unsupported video URL' }, 400),
  networkError: (): Response => {
    throw new TypeError('Failed to fetch');
  },
};

/** The width of Aurora's columns, from its theme. */
export const COLUMN = {
  default: 'var(--default-container-width, 940px)',
  layout: 'var(--layout-container-width, 1440px)',
};

/** The blocks after an aligned block, to show where they start. */
function NextBlocks() {
  return (
    <div style={{ marginTop: '1.5rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>The next block</h2>
      <p style={{ marginTop: '0.75rem' }}>
        In Aurora, a block aligned to the left or right does not float: it sits
        on its side of the column, and the next blocks start below it, across
        the whole column.
      </p>
    </div>
  );
}

/**
 * Sets the width of the story's container, centred: `containerWidth` takes a
 * number of pixels or a CSS width, and defaults to `defaultWidth`. With
 * `withNextBlocks`, a heading and a paragraph follow the story.
 */
export function withContainer(defaultWidth: number | string): Decorator {
  const WithContainer: Decorator = (Story, { parameters }) => (
    <div
      style={{
        width: parameters.containerWidth ?? defaultWidth,
        maxWidth: '100%',
        marginInline: 'auto',
      }}
    >
      <Story />
      {parameters.withNextBlocks && <NextBlocks />}
    </div>
  );
  return WithContainer;
}

/**
 * Renders the story where Aurora renders the page's content: inside
 * `.app-slot` and `.content-area`. A theme sets its tokens there, and the
 * add-on's content styles apply there.
 */
export const withContentArea: Decorator = (Story) => (
  <div className="app-slot">
    <div className="content-area">
      <Story />
    </div>
  </div>
);

/**
 * Renders the story as a block in Aurora's stack of blocks, followed by a
 * paragraph: `@plone/layout` sets the room between blocks there, and paints
 * block backgrounds and block themes. `parameters.block` sets the block's
 * class (`block-video` by default) and the properties of a block theme, such
 * as `--theme-color` and `--theme-foreground-color`.
 */
export const withBlockStack: Decorator = (Story, { parameters }) => {
  const { className = 'block-video', theme } = (parameters.block ?? {}) as {
    className?: string;
    theme?: Record<string, string>;
  };
  return (
    <div className="slate-editor">
      <div
        className={`block ${className}`}
        data-surface={theme ? 'block' : undefined}
        style={theme}
      >
        <div className="block-inner-container">
          <Story />
        </div>
      </div>
      <p className="slate-p">The next block.</p>
    </div>
  );
};
