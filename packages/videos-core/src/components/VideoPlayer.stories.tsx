import type { Decorator, Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import {
  VIMEO_PREVIEW,
  VIMEO_URL,
  YOUTUBE_LIVE_URL,
  YOUTUBE_PREVIEW,
  YOUTUBE_URL,
} from '../../.storybook/fixtures';
import { DEFAULT_PROVIDERS } from '../providers';
import type { VideoProvider } from '../types';
import VideoPlayer from './VideoPlayer';

/** The player fills its container: a story sets the container's width. */
const withContainer: Decorator = (Story, { parameters }) => (
  <div style={{ width: parameters.containerWidth ?? 640, maxWidth: '100%' }}>
    <Story />
  </div>
);

const meta = {
  title: 'Components/VideoPlayer',
  component: VideoPlayer,
  decorators: [withContainer],
  tags: ['autodocs'],
  args: {
    url: YOUTUBE_URL,
    title: 'Sample YouTube Video',
  },
  argTypes: {
    aspectRatio: {
      control: 'select',
      options: ['aspect-16-9', 'aspect-4-3'],
    },
  },
} satisfies Meta<typeof VideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Without a preview image, the player shows the provider's thumbnail. */
export const YouTube: Story = { name: 'YouTube' };

export const YouTubeWithPreview: Story = {
  name: 'YouTube With Preview',
  args: { previewImage: YOUTUBE_PREVIEW },
};

/** The YouTube provider also takes the addresses of live streams. */
export const YouTubeLive: Story = {
  name: 'YouTube Live',
  args: { url: YOUTUBE_LIVE_URL, title: 'YouTube Live Stream' },
};

export const Vimeo: Story = {
  args: { url: VIMEO_URL, title: 'Sample Vimeo Video' },
};

export const VimeoWithPreview: Story = {
  args: {
    url: VIMEO_URL,
    title: 'Sample Vimeo Video',
    previewImage: VIMEO_PREVIEW,
  },
};

/**
 * The player loads at once, muted: browsers block autoplay with sound.
 */
export const Autoplay: Story = {
  args: { title: 'Autoplay Video', autoplay: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByTitle('Autoplay Video')).toHaveAttribute(
      'src',
      expect.stringContaining('autoplay=1&mute=1'),
    );
  },
};

export const AspectRatio4x3: Story = {
  name: 'Aspect Ratio 4:3',
  args: { title: '4:3 Aspect Ratio', aspectRatio: 'aspect-4-3' },
};

export const NarrowContainer: Story = {
  parameters: { containerWidth: 320 },
  args: { title: 'Narrow Container' },
};

export const WideContainer: Story = {
  parameters: { containerWidth: 1200 },
  args: { title: 'Wide Container' },
};

/** Without a title, the play button and the player get generic names. */
export const NoTitle: Story = {
  args: { title: undefined },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Play video' }),
    ).toBeVisible();
  },
};

/** No provider matches the address: the player renders nothing. */
export const InvalidUrl: Story = {
  name: 'Invalid URL',
  args: { url: 'https://example.com/not-a-video', title: 'Invalid URL' },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.video-player')).toBeNull();
  },
};

/** The preview editors see: it never plays nor takes focus. */
export const EditMode: Story = {
  args: { isEditMode: true },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button')).not.toBeInTheDocument();
  },
};

/** Clicking the play button swaps the preview for the player and focuses it. */
export const PlayOnClick: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Play Sample YouTube Video' }),
    );
    const iframe = await canvas.findByTitle('Sample YouTube Video');
    await expect(iframe).toHaveAttribute(
      'src',
      expect.stringContaining('autoplay=1'),
    );
    await expect(iframe).toHaveFocus();
  },
};

const exampleProvider: VideoProvider = {
  id: 'example',
  name: 'Example',
  urlPattern: /videos\.example\.com\/watch\/(\w+)/,
  getDefaultThumbnail: () => '',
  getEmbedUrl: (videoId, autoplay) =>
    `https://videos.example.com/embed/${videoId}${autoplay ? '?autoplay=1' : ''}`,
};

/**
 * A site can register more providers. Without a thumbnail, the player shows
 * a plain placeholder.
 */
export const CustomProvider: Story = {
  args: {
    url: 'https://videos.example.com/watch/abc123',
    title: 'Video from a custom provider',
    providers: [...DEFAULT_PROVIDERS, exampleProvider],
  },
};
