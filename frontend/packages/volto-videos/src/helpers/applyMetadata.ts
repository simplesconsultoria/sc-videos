/**
 * Populate empty form fields from fetched video metadata.
 *
 * Only fields that are empty on the current form are written, so user edits
 * are never overwritten.
 */
import config from '@plone/registry';
import { applyVideoMetadata } from '@simplesconsultoria/videos-core';
import type { VideoMetadata } from '@simplesconsultoria/volto-videos/types/widgets';

interface ApplyMetadataOptions {
  metadata: VideoMetadata;
  formData?: Record<string, unknown>;
  onChange: (id: string, value: unknown) => void;
}

export function applyVideoMetadataToForm({
  metadata,
  formData,
  onChange,
}: ApplyMetadataOptions): void {
  applyVideoMetadata({
    metadata,
    formData,
    onChange,
    descriptionSettings: config.settings.voltoVideos.description,
  });
}
