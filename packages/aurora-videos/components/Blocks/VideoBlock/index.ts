import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { VideoBlockSchema } from './schema';

const VideoBlockInfo = {
  id: 'video',
  title: 'Video',
  category: 'media',
  view: React.lazy(() => import('./VideoBlockView')),
  edit: React.lazy(() => import('./VideoBlockEdit')),
  blockSchema: VideoBlockSchema,
} satisfies Partial<BlockConfigBase>;

export default VideoBlockInfo;
