import type { DescriptionTruncationSettings, VideoMetadata } from '../types';

export const DEFAULT_DESCRIPTION_TRUNCATION: DescriptionTruncationSettings = {
  maxLength: 150,
  ellipsis: '...',
};

/**
 * Whether `_metadata` represents a real fetched payload or just the empty
 * default (`{}`) the backend uses for unset content.
 */
export function isVideoMetadataPopulated(
  metadata: unknown,
): metadata is VideoMetadata {
  if (typeof metadata !== 'object' || metadata === null) return false;
  const candidate = metadata as Partial<VideoMetadata>;
  return (
    typeof candidate.video_id === 'string' && candidate.video_id.length > 0
  );
}

/**
 * Collapse whitespace and truncate a video description for form display.
 */
export function buildDescription(
  text: string,
  settings: DescriptionTruncationSettings = DEFAULT_DESCRIPTION_TRUNCATION,
): string {
  const { maxLength, ellipsis } = settings;
  const collapsed = text.replace(/\s+/g, ' ').trim();
  if (collapsed.length <= maxLength) {
    return collapsed;
  }
  const cut = maxLength - ellipsis.length;
  return collapsed.substring(0, cut) + ellipsis;
}

export interface ApplyVideoMetadataOptions {
  metadata: VideoMetadata;
  formData?: Record<string, unknown>;
  onChange: (id: string, value: unknown) => void;
  descriptionSettings?: DescriptionTruncationSettings;
}

const FIELD_MAPPINGS: ReadonlyArray<{
  field: string;
  source: keyof VideoMetadata;
}> = [
  { field: 'title', source: 'title' },
  { field: 'description', source: 'text' },
  { field: 'duration', source: 'duration' },
  { field: 'channel', source: 'channel' },
  { field: 'subjects', source: 'subjects' },
  { field: 'video_id', source: 'video_id' },
  { field: 'service', source: 'service' },
];

/**
 * Populate empty form fields from fetched video metadata without overwriting
 * values the editor has already filled in.
 */
export function applyVideoMetadata({
  metadata,
  formData,
  onChange,
  descriptionSettings = DEFAULT_DESCRIPTION_TRUNCATION,
}: ApplyVideoMetadataOptions): void {
  onChange('_metadata', metadata);

  for (const { field, source } of FIELD_MAPPINGS) {
    const raw = metadata[source];
    if (!formData?.[field] && raw) {
      const value =
        field === 'description' && typeof raw === 'string'
          ? buildDescription(raw, descriptionSettings)
          : raw;
      onChange(field, value);
    }
  }
}
