import {
  DEFAULT_DESCRIPTION_TRUNCATION,
  buildDescription,
  isVideoMetadataPopulated,
} from '@simplesconsultoria/videos-core';
import type {
  DescriptionTruncationSettings,
  VideoMetadata,
} from '@simplesconsultoria/videos-core';

/** The values of a video's form, by field name. */
export type VideoValues = Record<string, unknown>;

/** Fields that identify the video: they always follow the fetched video. */
const IDENTITY_FIELDS = ['video_id', 'service', 'duration', 'channel'] as const;

/**
 * Fields that describe the video: the editor may have written their own, which
 * a new video does not replace.
 */
const DESCRIPTIVE_FIELDS = ['title', 'description', 'subjects'] as const;

// The region and the node of the Plate document that hold the title. Aurora's
// title binding copies the `title` field into the node, unless the editor's
// cursor is in it: the node is updated too, so the two never disagree.
const MAIN_REGION = 'main';
const TITLE_NODE_TYPE = 'title';

/** The value of each field that a video's metadata fills in. */
function fieldsFrom(
  metadata: VideoMetadata,
  descriptionSettings: DescriptionTruncationSettings,
): Record<string, unknown> {
  return {
    title: metadata.title,
    description: metadata.text
      ? buildDescription(metadata.text, descriptionSettings)
      : undefined,
    subjects: metadata.subjects,
    duration: metadata.duration,
    channel: metadata.channel,
    video_id: metadata.video_id,
    service: metadata.service,
  };
}

function isEmpty(value: unknown): boolean {
  return (
    value === undefined ||
    value === null ||
    value === '' ||
    (Array.isArray(value) && value.length === 0)
  );
}

function isSame(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** `blocks` with the text of the document's title node set to `title`. */
function withTitleNode(blocks: unknown, title: string): unknown {
  if (typeof blocks !== 'object' || blocks === null) return blocks;
  const region = (blocks as Record<string, unknown>)[MAIN_REGION] as
    { value?: unknown } | undefined;
  if (!Array.isArray(region?.value)) return blocks;
  let done = false;
  const value = region.value.map((node: { type?: string }) => {
    if (done || node?.type !== TITLE_NODE_TYPE) return node;
    done = true;
    return { ...node, children: [{ text: title }] };
  });
  return { ...blocks, [MAIN_REGION]: { ...region, value } };
}

/**
 * The form values of a video after its address changes to `videoUrl`, whose
 * metadata is `metadata`.
 *
 * The fields that identify the video (`video_id`, `service`, `duration`,
 * `channel`) and `_metadata` always take the new video's values. The title,
 * the description and the subjects take them when they are empty, or when
 * they still hold what the previous video's metadata gave them: a value the
 * editor wrote stays. A new title is written into the document's title node
 * too.
 *
 * @param values - The current values of the form, eg. the edited item.
 * @param videoUrl - The new address of the video.
 * @param metadata - The metadata of the video at `videoUrl`.
 * @param descriptionSettings - How the description is shortened.
 * @returns The new values; `values` does not change.
 */
export function mergeVideoMetadata({
  values,
  videoUrl,
  metadata,
  descriptionSettings = DEFAULT_DESCRIPTION_TRUNCATION,
}: {
  values: VideoValues;
  videoUrl: string;
  metadata: VideoMetadata;
  descriptionSettings?: DescriptionTruncationSettings;
}): VideoValues {
  const next = fieldsFrom(metadata, descriptionSettings);
  const previous = isVideoMetadataPopulated(values._metadata)
    ? fieldsFrom(values._metadata, descriptionSettings)
    : {};
  const merged: VideoValues = { ...values, videoUrl, _metadata: metadata };

  for (const field of IDENTITY_FIELDS) {
    merged[field] = isEmpty(next[field]) ? null : next[field];
  }
  for (const field of DESCRIPTIVE_FIELDS) {
    const current = values[field];
    if (
      !isEmpty(next[field]) &&
      (isEmpty(current) || isSame(current, previous[field]))
    ) {
      merged[field] = next[field];
    }
  }
  if (
    values.blocks !== undefined &&
    merged.title !== values.title &&
    typeof merged.title === 'string'
  ) {
    merged.blocks = withTitleNode(values.blocks, merged.title);
  }
  return merged;
}
