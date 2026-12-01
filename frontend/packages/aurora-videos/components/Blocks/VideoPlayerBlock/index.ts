import React from 'react';
import type { BlockConfigBase } from '@plone/types';
import { VideoPlayerBlockSchema } from './schema';

const VideoPlayerBlockInfo = {
  id: 'playerBlock',
  title: 'Video Player',
  category: 'media',
  view: React.lazy(() => import('./VideoPlayerBlockView')),
  edit: React.lazy(() => import('./VideoPlayerBlockEdit')),
  blockSchema: VideoPlayerBlockSchema,
} satisfies Partial<BlockConfigBase>;

export default VideoPlayerBlockInfo;
