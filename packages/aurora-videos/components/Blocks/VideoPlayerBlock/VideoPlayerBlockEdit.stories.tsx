import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from '../../../.storybook/test';
import { createFormStore, FormProvider } from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import {
  VIMEO_URL,
  YOUTUBE_METADATA,
  YOUTUBE_URL,
  metadataAnswers,
  mockMetadataRoute,
  withContainer,
} from '../../../.storybook/fixtures';
import VideoPlayerBlockEdit from './VideoPlayerBlockEdit';

type EditProps = ComponentProps<typeof VideoPlayerBlockEdit>;

/**
 * The edit form of the Video Player block, on a `Video` or `Episode` page
 * without a video yet. Aurora has no separate edit form component: the
 * block's edit renders it, as Volto's `EditForm` does.
 *
 * Once the page has a video, the block shows the player's preview. The
 * stories answer the add-on's `/@video-metadata` route themselves, as the
 * backend would.
 */
const meta = {
  title: 'Components/EditForm',
  // The block takes Aurora's block props: the stories pass the few it reads.
  render: (args) => <VideoPlayerBlockEdit {...(args as EditProps)} />,
  decorators: [
    withContainer(640),
    (Story, { parameters }) => (
      <FormProvider
        form={createFormStore<Record<string, unknown>>({
          initialValues: { ...parameters.formValues },
          onSubmit: () => {},
        })}
      >
        <WidgetContextProvider mode="edit" path="/videos/sample-video">
          <Story />
        </WidgetContextProvider>
      </FormProvider>
    ),
  ],
  tags: ['autodocs'],
  args: {
    block: 'a1b2c3',
    data: { '@type': 'playerBlock' },
    selected: false,
    onSelectBlock: fn(),
  } as Partial<EditProps>,
} satisfies Meta<Partial<EditProps>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

/** The page has a video: the block shows the player's preview. */
export const WithYouTubeURL: Story = {
  name: 'With YouTube URL',
  parameters: { formValues: { videoUrl: YOUTUBE_URL } },
};

export const WithVimeoURL: Story = {
  parameters: { formValues: { videoUrl: VIMEO_URL } },
};

export const WithMetadata: Story = {
  parameters: {
    formValues: { videoUrl: YOUTUBE_URL, _metadata: YOUTUBE_METADATA },
  },
};

/** A selected block offers a shortcut to its settings in the sidebar. */
export const Selected: Story = {
  args: { selected: true },
};

/** The editor pastes an address and fetches its metadata: the player shows. */
export const FetchSuccess: Story = {
  beforeEach: () => mockMetadataRoute(metadataAnswers.success),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Video URL' }),
      YOUTUBE_URL,
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fetch metadata' }),
    );
    // In the editor, the player is a preview, without a play button.
    await expect(
      await canvas.findByRole('img', { name: YOUTUBE_METADATA.title }),
    ).toBeVisible();
  },
};

/** No provider of the backend matches the address. */
export const FetchUnsupportedUrl: Story = {
  name: 'Fetch Unsupported URL',
  beforeEach: () => mockMetadataRoute(metadataAnswers.unsupported),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Video URL' }),
      'https://example.com/not-a-video',
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fetch metadata' }),
    );
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'Unsupported video URL',
    );
  },
};

/** The request does not reach the backend. */
export const FetchNetworkError: Story = {
  beforeEach: () => mockMetadataRoute(metadataAnswers.networkError),
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Video URL' }),
      YOUTUBE_URL,
    );
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fetch metadata' }),
    );
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'Failed to connect to metadata service',
    );
  },
};
