import { useMemo, useState } from 'react';
import config from '@plone/registry';
import {
  DEFAULT_DESCRIPTION_TRUNCATION,
  isVideoMetadataPopulated,
} from '@simplesconsultoria/videos-core';
import type { VideoMetadata } from '@simplesconsultoria/videos-core';
import {
  mergeVideoMetadata,
  type VideoValues,
} from '../../helpers/videoValues';
import type { VideoFormContextValue } from './VideoFormContext';

/** Where a video's form is. */
export type VideoFormStep =
  | {
      /** The address step. */
      kind: 'url';
      /** The values the form goes on with, once the new video's metadata is in. */
      base: VideoValues;
      /** The values that Cancel goes back to, when the form had a video. */
      back: VideoValues | null;
    }
  | {
      /** The default form, with `values`. */
      kind: 'form';
      values: VideoValues;
    };

/**
 * The steps of a video's add or edit form: the address step until the
 * metadata of a video comes back, then the default form, and the address step
 * again when the editor removes the address.
 *
 * @param start - The step to start with.
 * @returns The current step, the context for the default form, and the
 *   handlers of the address step.
 */
export function useVideoFormSteps(start: () => VideoFormStep) {
  const [step, setStep] = useState<VideoFormStep>(start);

  const context = useMemo<VideoFormContextValue>(
    () => ({
      onVideoUrlRemoved: (values) =>
        setStep((current) =>
          current.kind === 'form'
            ? {
                kind: 'url',
                // The address widget drops `_metadata` as soon as the address
                // changes. The metadata the form opened with tells which
                // values came from the old video, for `mergeVideoMetadata`.
                base: isVideoMetadataPopulated(values._metadata)
                  ? values
                  : { ...values, _metadata: current.values._metadata },
                // Cancel restores the video the form had, with its metadata.
                back: current.values.videoUrl
                  ? {
                      ...values,
                      videoUrl: current.values.videoUrl,
                      _metadata: current.values._metadata,
                    }
                  : null,
              }
            : current,
        ),
    }),
    [],
  );

  const onFetched = (videoUrl: string, metadata: VideoMetadata) =>
    setStep((current) =>
      current.kind === 'url'
        ? {
            kind: 'form',
            values: mergeVideoMetadata({
              values: current.base,
              videoUrl,
              metadata,
              descriptionSettings:
                config.settings.voltoVideos?.description ??
                DEFAULT_DESCRIPTION_TRUNCATION,
            }),
          }
        : current,
    );

  const back = step.kind === 'url' ? step.back : null;
  const onCancel = back
    ? () => setStep({ kind: 'form', values: back })
    : undefined;

  return { step, context, onFetched, onCancel };
}
