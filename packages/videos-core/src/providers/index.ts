import type { VideoProvider } from '../types';
import { vimeoProvider } from './vimeo';
import { youtubeProvider } from './youtube';

export const DEFAULT_PROVIDERS: readonly VideoProvider[] = [
  youtubeProvider,
  vimeoProvider,
];

export { youtubeProvider, vimeoProvider };
