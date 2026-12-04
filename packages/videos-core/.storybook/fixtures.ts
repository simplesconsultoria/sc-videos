import type { VideoMetadata } from '../src/types';

// The data of the Volto add-on's stories: both Storybooks show the same
// videos, so their stories compare side by side.

export const YOUTUBE_URL = 'https://www.youtube.com/watch?v=x7QX9tQxEBc';
export const YOUTUBE_LIVE_URL = 'https://www.youtube.com/live/ATy8ALW63rQ';
export const VIMEO_URL = 'https://vimeo.com/110591222';

export const YOUTUBE_PREVIEW =
  'https://i.ytimg.com/vi/x7QX9tQxEBc/maxresdefault.jpg';
export const VIMEO_PREVIEW =
  'https://i.vimeocdn.com/video/494898553-7d9ffca85c819d438d3125c608e8cc665a44429ca619f7b2e742149f3e22deb4-d_295x166?region=us';

export const YOUTUBE_METADATA: VideoMetadata = {
  service: 'youtube',
  video_id: 'x7QX9tQxEBc',
  title: 'Sample YouTube Video',
  text: 'A short clip used to exercise the VideoURL widget.',
  duration: 212,
  thumbnail_url: YOUTUBE_PREVIEW,
  channel: 'Sample Channel',
  subjects: ['sample', 'video'],
};

export const VIMEO_METADATA: VideoMetadata = {
  service: 'vimeo',
  video_id: '110591222',
  title: 'Sample Vimeo Video',
  text: 'A Vimeo clip used to exercise the VideoURL widget.',
  duration: 180,
  thumbnail_url: VIMEO_PREVIEW,
  channel: 'Sample Vimeo Channel',
  subjects: ['sample', 'vimeo'],
};
