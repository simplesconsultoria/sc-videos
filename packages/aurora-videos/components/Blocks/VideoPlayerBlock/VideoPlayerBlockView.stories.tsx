import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  COLUMN,
  VIMEO_PREVIEW,
  VIMEO_URL,
  YOUTUBE_LIVE_URL,
  YOUTUBE_PREVIEW,
  YOUTUBE_URL,
  withBlockStack,
  withContainer,
  withContentArea,
} from '../../../.storybook/fixtures';
import { VideoPlayerDisplay } from './VideoPlayerBlockView';

/**
 * The Video Player block shows the video of the page it is on. The block
 * reads it from Aurora's route data; these stories pass it directly.
 *
 * The stories sit in Aurora's content column. Left and right alignment do not
 * float in Aurora: the block sits on its side of the column, and the next
 * blocks start below it.
 */
const meta = {
  title: 'Public/Blocks/VideoPlayerBlock',
  component: VideoPlayerDisplay,
  decorators: [withContainer(COLUMN.default), withContentArea],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: { '@type': 'playerBlock' },
    videoUrl: YOUTUBE_URL,
    title: 'Sample Video',
    previewImage: YOUTUBE_PREVIEW,
  },
} satisfies Meta<typeof VideoPlayerDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: 'YouTube' };

/** Without a preview image, the block shows the provider's thumbnail. */
export const NoPreviewImage: Story = {
  args: { previewImage: null },
};

export const Vimeo: Story = {
  args: {
    videoUrl: VIMEO_URL,
    title: 'Vimeo Sample',
    previewImage: VIMEO_PREVIEW,
  },
};

export const YouTubeLive: Story = {
  name: 'YouTube Live',
  args: {
    videoUrl: YOUTUBE_LIVE_URL,
    title: 'Live Stream',
    previewImage: null,
  },
};

export const MediumSize: Story = {
  parameters: { withNextBlocks: true },
  args: {
    data: { '@type': 'playerBlock', styles: { align: 'left', size: 'm' } },
  },
};

export const SmallSize: Story = {
  parameters: { withNextBlocks: true },
  args: {
    data: { '@type': 'playerBlock', styles: { align: 'left', size: 's' } },
  },
};

export const AlignLeft: Story = {
  parameters: { withNextBlocks: true },
  args: { data: { '@type': 'playerBlock', styles: { align: 'left' } } },
};

export const AlignRight: Story = {
  parameters: { withNextBlocks: true },
  args: { data: { '@type': 'playerBlock', styles: { align: 'right' } } },
};

/**
 * Aurora sets a block's width around the block. Here, the block fills the
 * layout's width, as with the **Wide** block width.
 */
export const Wide: Story = {
  parameters: { containerWidth: COLUMN.layout },
};

/** The player loads at once, muted: browsers block autoplay with sound. */
export const Autoplay: Story = {
  args: { data: { '@type': 'playerBlock', autoPlay: true } },
};

/** In the editor, the block shows a preview that never plays. */
export const EditMode: Story = {
  args: { isEditMode: true },
};

/** A page without a video address: the block renders nothing. */
export const MissingVideoUrl: Story = {
  name: 'Missing Video URL',
  args: { videoUrl: undefined },
};

/**
 * The `grey` theme of content made in Volto: a band in the page's muted
 * colour, with room above and below the block.
 */
export const GreyTheme: Story = {
  decorators: [withBlockStack],
  parameters: { block: { className: 'block-playerBlock' } },
  args: { data: { '@type': 'playerBlock', theme: 'grey' } },
};
