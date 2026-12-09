import React from 'react';
import { VideoIcon } from '@plone/icons';
import type { BlockConfigBase } from '@plone/types';
import { VideoBlockSchema } from './schema';

const VideoBlockInfo = {
  id: 'video',
  title: 'Video',
  icon: VideoIcon,
  category: 'media',
  view: React.lazy(() => import('./VideoBlockView')),
  edit: React.lazy(() => import('./VideoBlockEdit')),
  blockSchema: VideoBlockSchema,
} satisfies Partial<BlockConfigBase>;

export default VideoBlockInfo;
