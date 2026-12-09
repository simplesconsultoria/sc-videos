import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from '../../.storybook/test';
import { createFormStore, FormProvider } from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import {
  VIMEO_URL,
  YOUTUBE_METADATA,
  YOUTUBE_URL,
  metadataAnswers,
  mockMetadataRoute,
} from '../../.storybook/fixtures';
import VideoURLWidget from './VideoURLWidget';

/**
 * The **Video URL** field of the `Video` and `Episode` forms. It asks the
 * backend for the video's metadata, shows it, and fills the empty fields of
 * the form. The stories answer the add-on's `/@video-metadata` route
 * themselves, as the backend would.
 */
const meta = {
  title: 'Widgets/VideoURL/Edit',
  component: VideoURLWidget,
  decorators: [
    (Story, { args, parameters }) => (
      <FormProvider
        form={createFormStore<Record<string, unknown>>({
          initialValues: { videoUrl: args.value, ...parameters.formValues },
          onSubmit: () => {},
        })}
      >
        <WidgetContextProvider mode="edit" path="/videos">
          {/* The width of the editor's sidebar. */}
          <div style={{ width: 560, maxWidth: '100%' }}>
            <Story />
          </div>
        </WidgetContextProvider>
      </FormProvider>
    ),
  ],
  tags: ['autodocs'],
  args: {
    name: 'videoUrl',
    label: 'Video URL',
    description: 'The address of the video on YouTube or Vimeo',
    value: '',
    onChange: fn(),
    onBlur: fn(),
  },
} satisfies Meta<typeof VideoURLWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithYouTubeValue: Story = {
  name: 'With YouTube Value',
  args: { value: YOUTUBE_URL },
};

export const WithVimeoValue: Story = {
  args: { value: VIMEO_URL },
};

/** Saved content: the form has the metadata, so the widget shows it. */
export const WithExistingMetadata: Story = {
  args: { value: YOUTUBE_URL },
  parameters: { formValues: { _metadata: YOUTUBE_METADATA } },
};

/**
 * Quanta greys out a disabled field's text. WCAG asks no contrast of inactive
 * controls, but axe does not tie the description to the disabled field.
 */
export const Disabled: Story = {
  args: { value: YOUTUBE_URL, disabled: true },
  parameters: {
    a11y: { config: { rules: [{ id: 'color-contrast', enabled: false }] } },
  },
};

/** The backend finds the video: the widget shows its metadata. */
export const FetchSuccess: Story = {
  args: { value: YOUTUBE_URL },
  beforeEach: () => mockMetadataRoute(metadataAnswers.success),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fetch metadata' }),
    );
    await expect(await canvas.findByText(YOUTUBE_METADATA.title)).toBeVisible();
  },
};

/** No provider of the backend matches the address. */
export const FetchUnsupportedUrl: Story = {
  name: 'Fetch Unsupported URL',
  args: { value: 'https://example.com/not-a-video' },
  beforeEach: () => mockMetadataRoute(metadataAnswers.unsupported),
  play: async ({ canvas, userEvent }) => {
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
  args: { value: YOUTUBE_URL },
  beforeEach: () => mockMetadataRoute(metadataAnswers.networkError),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Fetch metadata' }),
    );
    await expect(await canvas.findByRole('alert')).toHaveTextContent(
      'Failed to connect to metadata service',
    );
  },
};
