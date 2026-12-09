import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from '../../.storybook/test';
import {
  VIMEO_PREVIEW,
  VIMEO_URL,
  YOUTUBE_LIVE_URL,
  YOUTUBE_PREVIEW,
  YOUTUBE_URL,
  withContainer,
  withContentArea,
} from '../../.storybook/fixtures';
import AuroraVideoPlayer from './AuroraVideoPlayer';

/**
 * The core's player, with the providers registered in Aurora and the
 * add-on's translated labels.
 */
const meta = {
  title: 'Components/VideoPlayer',
  component: AuroraVideoPlayer,
  decorators: [withContainer(640), withContentArea],
  parameters: { layout: 'fullscreen' },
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
} satisfies Meta<typeof AuroraVideoPlayer>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Without a preview image, the player shows the provider's thumbnail. */
export const YouTube: Story = { name: 'YouTube' };

export const YouTubeWithPreview: Story = {
  name: 'YouTube With Preview',
  args: { previewImage: YOUTUBE_PREVIEW },
};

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

/** The player loads at once, muted: browsers block autoplay with sound. */
export const Autoplay: Story = {
  args: { title: 'Autoplay Video', autoplay: true },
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

/** Without a title, the labels come from the add-on's translations. */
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
};

/** The preview editors see: it never plays nor takes focus. */
export const EditMode: Story = {
  args: { isEditMode: true },
};

/** The labels come from the add-on's translations. */
export const PlayOnClick: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Play Sample YouTube Video' }),
    );
    await expect(
      await canvas.findByTitle('Sample YouTube Video'),
    ).toHaveFocus();
  },
};
