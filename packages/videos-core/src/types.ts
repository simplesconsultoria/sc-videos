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

/** A video address, resolved by a provider. */
export interface VideoInfo {
  /** The id of the provider that matched the address. */
  source: VideoSource;
  /** The video's id at the provider. */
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

/** How `applyVideoMetadata` shortens the video's description. */
export interface DescriptionTruncationSettings {
  /** The longest description, ellipsis included. */
  maxLength: number;
  /** The text that ends a shortened description. */
  ellipsis: string;
}

export interface FetchVideoMetadataResult {
  data: VideoMetadata | null;
  error: string | null;
}

export interface VideoPlayerProps {
  /** The address of the video. Renders nothing when no provider matches it. */
  url: string;
  /** The video's title: the alt text of the preview and the player's name. */
  title?: string;
  /** The image shown before the video plays. Defaults to the provider's thumbnail. */
  previewImage?: string | null;
  /** Loads the player at once, muted, without the click-to-play preview. */
  autoplay?: boolean;
  /** When true, renders a non-interactive preview so the editor never traps focus or auto-plays. */
  isEditMode?: boolean;
  /** The class that sets the aspect ratio: `aspect-16-9` (default) or `aspect-4-3`. */
  aspectRatio?: string;
  /** More classes for the player's element. */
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
