import React from 'react';
import type { Meta } from '@storybook/react';
import VideoMetadataWidgetView from './VideoMetadataWidgetView';

export const Default = () => <VideoMetadataWidgetView />;
// The only story, named as the component: Storybook lists it as
// `Widgets/VideoMetadata/View`, without a `Default` entry below it.
Default.storyName = 'View';

const meta: Meta<typeof VideoMetadataWidgetView> = {
  title: 'Widgets/VideoMetadata/View',
  component: VideoMetadataWidgetView,
  decorators: [
    (Story) => (
      <div className="ui segment" style={{ width: '480px' }}>
        <h4>VideoMetadata view widget — renders nothing by design</h4>
        <Story />
      </div>
    ),
  ],
};

export default meta;
