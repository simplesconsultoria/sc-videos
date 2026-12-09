import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  COLUMN,
  VIMEO_HREF,
  YOUTUBE_HREF,
  YOUTUBE_LIVE_HREF,
  YOUTUBE_URL,
  withBlockStack,
  withContainer,
  withContentArea,
} from '../../../.storybook/fixtures';
import VideoBlockView, { type VideoBlockData } from './VideoBlockView';

/**
 * The Video block plays a `Video` or `Episode` item of the site, picked in
 * the editor. The stories pass the item as the block's `href`, as Aurora
 * does once the editor picked it.
 *
 * The stories sit in Aurora's content column. Left and right alignment do not
 * float in Aurora: the block sits on its side of the column, and the next
 * blocks start below it.
 */
const meta = {
  title: 'Public/Blocks/VideoBlock',
  component: VideoBlockView,
  decorators: [withContainer(COLUMN.default), withContentArea],
  parameters: { layout: 'fullscreen' },
  tags: ['autodocs'],
  args: {
    data: {
      '@type': 'video',
      href: [{ ...YOUTUBE_HREF, image_scales: {} }],
    } satisfies VideoBlockData,
  },
} satisfies Meta<typeof VideoBlockView>;

export default meta;
type Story = StoryObj<typeof meta>;

const withData = (data: VideoBlockData) => ({
  data: { ...meta.args.data, ...data },
});

/** Without a preview image, the block shows the provider's thumbnail. */
export const Default: Story = { name: 'YouTube' };

export const WithPreviewImage: Story = {
  args: withData({ href: [YOUTUBE_HREF] }),
};

export const Vimeo: Story = {
  args: withData({ href: [VIMEO_HREF] }),
};

export const YouTubeLive: Story = {
  name: 'YouTube Live',
  args: withData({ href: [YOUTUBE_LIVE_HREF] }),
};

export const MediumSize: Story = {
  parameters: { withNextBlocks: true },
  args: withData({
    href: [YOUTUBE_HREF],
    styles: { align: 'left', size: 'm' },
  }),
};

export const SmallSize: Story = {
  parameters: { withNextBlocks: true },
  args: withData({
    href: [YOUTUBE_HREF],
    styles: { align: 'left', size: 's' },
  }),
};

export const AlignLeft: Story = {
  parameters: { withNextBlocks: true },
  args: withData({ href: [YOUTUBE_HREF], styles: { align: 'left' } }),
};

export const AlignRight: Story = {
  parameters: { withNextBlocks: true },
  args: withData({ href: [YOUTUBE_HREF], styles: { align: 'right' } }),
};

/**
 * Aurora sets a block's width around the block. Here, the block fills the
 * layout's width, as with the **Wide** block width.
 */
export const Wide: Story = {
  parameters: { containerWidth: COLUMN.layout },
  args: withData({ href: [YOUTUBE_HREF] }),
};

/** The player loads at once, muted: browsers block autoplay with sound. */
export const Autoplay: Story = {
  args: withData({ href: [YOUTUBE_HREF], autoPlay: true }),
};

/** In the editor, the block shows a preview that never plays. */
export const EditMode: Story = {
  args: { ...withData({ href: [YOUTUBE_HREF] }), isEditMode: true },
};

/** A block without a video renders nothing on the page. */
export const NoHref: Story = {
  args: withData({ href: [] }),
};

/** A block with an address instead of an item, as from a pasted URL. */
export const WithUrl: Story = {
  name: 'With URL',
  args: {
    data: { '@type': 'video', url: YOUTUBE_URL, title: 'Sample YouTube Video' },
  },
};

export const WithCaption: Story = {
  args: withData({
    href: [YOUTUBE_HREF],
    showCaption: true,
    title: 'A short video title',
    description:
      'A longer descriptive caption that explains what the video is about.\nIt can span multiple lines.',
  }),
};

export const WithCaptionTitleOnly: Story = {
  args: withData({
    href: [YOUTUBE_HREF],
    showCaption: true,
    title: 'Title-only caption',
  }),
};

export const CaptionHidden: Story = {
  args: withData({
    href: [YOUTUBE_HREF],
    showCaption: false,
    title: 'This title is stored but not rendered',
    description: 'Because showCaption is false.',
  }),
};

const CAPTION = {
  showCaption: true,
  title: 'A short video title',
  description: 'A caption that follows the colours of the block.',
};

/**
 * The `grey` theme of content made in Volto: a band in the page's muted
 * colour, with room above and below the block.
 */
export const GreyTheme: Story = {
  decorators: [withBlockStack],
  args: withData({ href: [YOUTUBE_HREF], theme: 'grey', ...CAPTION }),
};

/**
 * In a block theme of the site (`data-surface="block"`), `@plone/layout`
 * paints the block, and the caption takes the theme's colours.
 */
export const InABlockTheme: Story = {
  decorators: [withBlockStack],
  parameters: {
    block: {
      theme: {
        '--theme-color': '#1f3a5f',
        '--theme-foreground-color': '#ffffff',
      },
    },
  },
  args: withData({ href: [YOUTUBE_HREF], ...CAPTION }),
};
