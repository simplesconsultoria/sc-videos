import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { Button, TextField } from '@plone/quanta';
import { useOptionalFormContext } from '@plone/helpers';
import { useWidgetContext } from '@plone/cmsui/components/Form/WidgetContext';
import config from '@plone/registry';
import type { FormWidgetProps } from '@plone/types';
import { useTranslation } from 'react-i18next';
import {
  DEFAULT_DESCRIPTION_TRUNCATION,
  MetadataPreview,
  applyVideoMetadata,
  isVideoMetadataPopulated,
} from '@simplesconsultoria/videos-core';
import type { VideoMetadata } from '@simplesconsultoria/videos-core';
import { fetchVideoMetadata } from '../../helpers/backend';
import { useVideoFormContext } from '../Forms/VideoFormContext';

export type VideoURLWidgetProps = FormWidgetProps<string> & {
  /** Optional explicit metadata override (used in standalone/embedded tests). */
  metadata?: VideoMetadata | null;
  /** Optional callback notified whenever metadata is fetched or cleared. */
  onMetadataChange?: (metadata: VideoMetadata | undefined) => void;
};

export function VideoURLWidget({
  name,
  value,
  onChange,
  onBlur,
  label,
  description,
  placeholder,
  required,
  disabled,
  readOnly,
  invalid,
  errorMessage,
  className,
  metadata: metadataProp,
  onMetadataChange,
}: VideoURLWidgetProps) {
  const { t } = useTranslation();
  const form = useOptionalFormContext();
  const { path } = useWidgetContext();
  const videoForm = useVideoFormContext();

  const containerRef = useRef<HTMLDivElement>(null);
  const [localValue, setLocalValue] = useState<string>(value ?? '');
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [fetchedMetadata, setFetchedMetadata] = useState<
    VideoMetadata | undefined
  >(undefined);

  useEffect(() => {
    const next = value ?? '';
    setLocalValue((current) => (current === next ? current : next));
  }, [value]);

  const rawMetadata =
    metadataProp !== undefined
      ? metadataProp
      : (fetchedMetadata ?? form?.getFieldValue('_metadata'));
  const metadata = isVideoMetadataPopulated(rawMetadata)
    ? rawMetadata
    : undefined;

  const setMetadata = useCallback(
    (next: VideoMetadata | undefined) => {
      setFetchedMetadata(next);
      form?.setFieldValue('_metadata', next);
      onMetadataChange?.(next);
    },
    [form, onMetadataChange],
  );

  // In the add and edit forms of a video type, removing the address takes the
  // form back to its address step.
  const notifyRemoved = () => {
    if (videoForm && form) videoForm.onVideoUrlRemoved(form.getValues());
  };

  const handleChange = (next: string) => {
    setLocalValue(next);
    setFetchError(null);
    setStatusMessage('');
    setMetadata(undefined);
    onChange(next);
    if (!next.trim()) notifyRemoved();
  };

  const handleClear = () => {
    setLocalValue('');
    setFetchError(null);
    setStatusMessage(
      t('videos.urlCleared', { defaultValue: 'Video URL cleared.' }),
    );
    setMetadata(undefined);
    onChange('');
    if (videoForm && form) {
      notifyRemoved();
      return;
    }
    containerRef.current?.querySelector<HTMLInputElement>('input')?.focus();
  };

  const handleFetch = useCallback(async () => {
    const url = localValue.trim();
    if (!url || isLoading) return;
    setIsLoading(true);
    setFetchError(null);
    setStatusMessage('');
    setMetadata(undefined);

    const result = await fetchVideoMetadata(url, path);
    setFetchError(result.error);
    setIsLoading(false);

    if (result.data) {
      setFetchedMetadata(result.data);
      setStatusMessage(
        t('videos.metadataLoaded', {
          title: result.data.title,
          defaultValue: `Video metadata loaded: ${result.data.title}`,
        }),
      );
      const descriptionSettings =
        config.settings.voltoVideos?.description ??
        DEFAULT_DESCRIPTION_TRUNCATION;
      if (form) {
        const currentValues: Record<string, unknown> = {
          title: form.getFieldValue('title'),
          description: form.getFieldValue('description'),
          duration: form.getFieldValue('duration'),
          channel: form.getFieldValue('channel'),
          subjects: form.getFieldValue('subjects'),
          video_id: form.getFieldValue('video_id'),
          service: form.getFieldValue('service'),
        };
        applyVideoMetadata({
          metadata: result.data,
          formData: currentValues,
          descriptionSettings,
          onChange: (field, fieldValue) => {
            form.setFieldValue(field, fieldValue);
          },
        });
      }
      onMetadataChange?.(result.data);
    }
  }, [form, isLoading, localValue, onMetadataChange, path, setMetadata, t]);

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (
      event.key === 'Enter' &&
      !event.nativeEvent.isComposing &&
      !metadata &&
      localValue.trim().length > 0 &&
      !readOnly &&
      !disabled
    ) {
      event.preventDefault();
      void handleFetch();
    }
  };

  return (
    <div
      ref={containerRef}
      className={['aurora-video-url-widget', className]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="aurora-video-url-widget__row">
        <TextField
          type="url"
          inputMode="url"
          name={name}
          value={localValue}
          onChange={handleChange}
          onBlur={onBlur}
          onKeyDown={handleKeyDown}
          label={label}
          description={description}
          placeholder={placeholder ?? 'https://www.youtube.com/watch?v=...'}
          isRequired={required}
          isDisabled={disabled || isLoading}
          isReadOnly={readOnly}
          isInvalid={invalid || Boolean(fetchError)}
          errorMessage={errorMessage}
          validationBehavior="aria"
          className="aurora-video-url-widget__input"
        />
        {!readOnly && !disabled && localValue.trim().length > 0 && (
          <div className="aurora-video-url-widget__actions">
            {!metadata && (
              <Button
                type="button"
                variant="neutral"
                accent
                aria-busy={isLoading || undefined}
                isDisabled={isLoading}
                onPress={handleFetch}
              >
                {isLoading
                  ? t('videos.fetchingMetadata', { defaultValue: 'Fetching…' })
                  : t('videos.fetchMetadata', {
                      defaultValue: 'Fetch metadata',
                    })}
              </Button>
            )}
            <Button
              type="button"
              variant="neutral"
              isDisabled={isLoading}
              onPress={handleClear}
            >
              {t('videos.clearUrl', { defaultValue: 'Clear' })}
            </Button>
          </div>
        )}
      </div>

      <span className="aurora-sr-only" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </span>

      {fetchError && (
        <p role="alert" className="aurora-video-url-widget__error">
          {fetchError}
        </p>
      )}

      {metadata && !isLoading && <MetadataPreview metadata={metadata} />}
    </div>
  );
}

VideoURLWidget.displayName = 'VideoURLWidget';
export default VideoURLWidget;
