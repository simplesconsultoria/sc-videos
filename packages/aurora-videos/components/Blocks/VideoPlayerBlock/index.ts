import React from 'react';
import { PlayIcon } from '@plone/icons';
import type { BlockConfigBase } from '@plone/types';
import { VideoPlayerBlockSchema } from './schema';

const VideoPlayerBlockInfo = {
  id: 'playerBlock',
  title: 'Video Player',
  icon: PlayIcon,
  category: 'media',
  view: React.lazy(() => import('./VideoPlayerBlockView')),
  edit: React.lazy(() => import('./VideoPlayerBlockEdit')),
  blockSchema: VideoPlayerBlockSchema,
} satisfies Partial<BlockConfigBase>;

export default VideoPlayerBlockInfo;
