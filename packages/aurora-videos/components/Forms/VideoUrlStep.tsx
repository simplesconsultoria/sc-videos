import { useState, type FormEvent } from 'react';
import { Button, TextField } from '@plone/quanta';
import type { VideoMetadata } from '@simplesconsultoria/videos-core';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { fetchVideoMetadata } from '../../helpers/backend';

export interface VideoUrlStepProps {
  /** The path the metadata is fetched in: the container, or the edited item. */
  path: string;
  /** The heading of the step. */
  heading: string;
  /** Called with the address and its metadata, once the backend returns them. */
  onFetched: (videoUrl: string, metadata: VideoMetadata) => void;
  /** Where Cancel goes, eg. the container of a new item. */
  cancelHref?: string;
  /** Called by Cancel instead of going to `cancelHref`, eg. to keep the current video. */
  onCancel?: () => void;
}

/**
 * The first step of a video's form: a single field for the address of the
 * video, a Cancel button, and a button that fetches the video's metadata from
 * the backend.
 */
export default function VideoUrlStep({
  path,
  heading,
  onFetched,
  cancelHref,
  onCancel,
}: VideoUrlStepProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const url = videoUrl.trim();
    if (!url || isLoading) return;
    setIsLoading(true);
    setError(null);
    const result = await fetchVideoMetadata(url, path);
    setIsLoading(false);
    if (result.data) {
      onFetched(url, result.data);
    } else {
      setError(result.error);
    }
  };

  const handleCancel =
    onCancel ?? (cancelHref ? () => navigate(cancelHref) : undefined);

  return (
    <main className="aurora-video-url-step">
      <form
        className="aurora-video-edit-form aurora-video-url-step__form"
        onSubmit={handleSubmit}
        aria-busy={isLoading || undefined}
      >
        <h1 className="aurora-video-edit-form__title">{heading}</h1>
        <TextField
          // The only field of the step: it takes the focus when the step
          // opens, also after the editor removed the address in the form.
          autoFocus
          type="url"
          inputMode="url"
          name="videoUrl"
          label={t('videos.videoUrl', { defaultValue: 'Video URL' })}
          description={t('videos.urlStepHelp', {
            defaultValue:
              'Paste the address of a YouTube or Vimeo video. Its title, description and other details fill in the form.',
          })}
          placeholder="https://www.youtube.com/watch?v=..."
          value={videoUrl}
          onChange={(next) => {
            setVideoUrl(next);
            setError(null);
          }}
          isRequired
          isDisabled={isLoading}
          isInvalid={Boolean(error)}
          errorMessage={error ?? undefined}
          validationBehavior="aria"
          className="aurora-video-url-widget__input"
        />
        <div className="aurora-video-url-widget__actions">
          {handleCancel && (
            <Button
              type="button"
              variant="neutral"
              isDisabled={isLoading}
              onPress={handleCancel}
            >
              {t('videos.cancel', { defaultValue: 'Cancel' })}
            </Button>
          )}
          <Button
            type="submit"
            variant="primary"
            accent
            aria-busy={isLoading || undefined}
            isDisabled={isLoading || !videoUrl.trim()}
          >
            {isLoading
              ? t('videos.fetchingMetadata', { defaultValue: 'Fetching…' })
              : t('videos.fetchMetadata', { defaultValue: 'Fetch metadata' })}
          </Button>
        </div>
      </form>
    </main>
  );
}
