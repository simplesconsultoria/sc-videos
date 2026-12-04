import { formatDuration } from '../helpers/format';
import type { VideoMetadata } from '../types';

export interface MetadataPreviewProps {
  /** The metadata, as the backend's `@video-metadata` service returns it. */
  metadata: VideoMetadata;
}

/**
 * Shows the thumbnail, title, channel, and duration that the backend found
 * for a video. Each part shows only when the backend sends it.
 */
export default function MetadataPreview({ metadata }: MetadataPreviewProps) {
  return (
    <div className="video-metadata-preview">
      {metadata.thumbnail_url && (
        <img
          src={metadata.thumbnail_url}
          alt={metadata.title || ''}
          className="video-thumbnail"
        />
      )}
      <div className="video-metadata-info">
        {metadata.title && (
          <strong className="video-title">{metadata.title}</strong>
        )}
        {metadata.channel && (
          <span className="video-channel"> — {metadata.channel}</span>
        )}
        {metadata.duration > 0 && (
          <span className="video-duration">
            {' '}
            ({formatDuration(metadata.duration)})
          </span>
        )}
      </div>
    </div>
  );
}
