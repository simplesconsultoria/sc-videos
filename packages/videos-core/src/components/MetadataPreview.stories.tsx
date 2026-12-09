import type { Meta, StoryObj } from '@storybook/react-vite';
import { VIMEO_METADATA, YOUTUBE_METADATA } from '../../.storybook/fixtures';
import MetadataPreview from './MetadataPreview';

/**
 * What the backend's `@video-metadata` service found for an address. The
 * hosts show it under the URL field, before the editor saves.
 */
const meta = {
  title: 'Components/MetadataPreview',
  component: MetadataPreview,
  // The width of the editor's sidebar, where the hosts show it.
  decorators: [
    (Story) => (
      <div style={{ width: 360, maxWidth: '100%' }}>
        <Story />
      </div>
    ),
  ],
  tags: ['autodocs'],
  args: { metadata: YOUTUBE_METADATA },
} satisfies Meta<typeof MetadataPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const YouTube: Story = { name: 'YouTube' };

export const Vimeo: Story = {
  args: { metadata: VIMEO_METADATA },
};

export const NoThumbnail: Story = {
  args: { metadata: { ...YOUTUBE_METADATA, thumbnail_url: '' } },
};

export const NoChannel: Story = {
  args: { metadata: { ...YOUTUBE_METADATA, channel: '' } },
};

/** YouTube's public oEmbed has no duration: the backend sends `0`. */
export const NoDuration: Story = {
  args: { metadata: { ...YOUTUBE_METADATA, duration: 0 } },
};

export const LongTitle: Story = {
  args: {
    metadata: {
      ...YOUTUBE_METADATA,
      title:
        'An Extremely Long Video Title That Should Still Render Properly in the Sidebar Preview Component',
    },
  },
};

/** Each part shows only when the backend sends it. */
export const TitleOnly: Story = {
  args: {
    metadata: {
      ...YOUTUBE_METADATA,
      thumbnail_url: '',
      channel: '',
      duration: 0,
    },
  },
};
