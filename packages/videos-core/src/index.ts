export type {
  DescriptionTruncationSettings,
  FetchVideoMetadataResult,
  VideoInfo,
  VideoMetadata,
  VideoPlayerProps,
  VideoProvider,
  VideoSource,
} from './types';
export { DEFAULT_PROVIDERS, vimeoProvider, youtubeProvider } from './providers';
export {
  getDefaultThumbnail,
  getEmbedUrl,
  resolveVideo,
} from './helpers/video';
export { formatDuration } from './helpers/format';
export {
  DEFAULT_DESCRIPTION_TRUNCATION,
  applyVideoMetadata,
  buildDescription,
  isVideoMetadataPopulated,
} from './helpers/metadata';
export type { ApplyVideoMetadataOptions } from './helpers/metadata';
export { default as VideoPlayer } from './components/VideoPlayer';
export { default as MetadataPreview } from './components/MetadataPreview';
export type { MetadataPreviewProps } from './components/MetadataPreview';
