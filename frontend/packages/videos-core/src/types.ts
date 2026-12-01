import type { ReactNode } from 'react';

/**
 * A video provider that knows how to resolve URLs, build default thumbnails,
 * and construct embed iframe URLs for a video hosting service.
 */
export interface VideoProvider {
  /** Unique provider identifier (matches the backend's IVideoMetadataProvider.id). */
  id: string;
  /** Human-readable display name. */
  name: string;
  /** Regex with a capture group that extracts the video ID from a URL. */
  urlPattern: RegExp;
  /** Return the default thumbnail URL for a video ID. */
  getDefaultThumbnail(videoId: string): string;
  /** Return the embed iframe URL for a video ID. */
  getEmbedUrl(videoId: string, autoplay: boolean): string;
}

/** Provider identifier; widened so custom providers can register any id. */
export type VideoSource = string;

export interface VideoInfo {
  source: VideoSource;
  videoId: string;
}

/** Structured metadata returned by the backend's `@video-metadata` service. */
export interface VideoMetadata {
  service: string;
  video_id: string;
  title: string;
  text: string;
  duration: number;
  thumbnail_url: string;
  channel: string;
  subjects: string[];
}

export interface DescriptionTruncationSettings {
  maxLength: number;
  ellipsis: string;
}

export interface FetchVideoMetadataResult {
  data: VideoMetadata | null;
  error: string | null;
}

export interface VideoPlayerProps {
  url: string;
  title?: string;
  previewImage?: string | null;
  autoplay?: boolean;
  /** When true, renders a non-interactive preview so the editor never traps focus or auto-plays. */
  isEditMode?: boolean;
  aspectRatio?: string;
  className?: string;
  /** Providers used to resolve `url`. Defaults to YouTube and Vimeo. */
  providers?: readonly VideoProvider[];
  /** Accessible label for the play button. */
  playLabel?: string;
  /** Accessible title for the embedded iframe. */
  iframeTitle?: string;
  /** Optional custom renderer for the placeholder image (e.g. Volto's Image). */
  renderImage?: (props: {
    src: string;
    alt: string;
    className: string;
  }) => ReactNode;
  /** Optional custom play icon rendered inside the play button. */
  playIcon?: ReactNode;
}
