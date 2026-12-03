import { useRef } from 'react';
import type { BlockEditProps } from '@plone/types';
import {
  useFieldValue,
  useOptionalFormContext,
  useSetFieldValue,
} from '@plone/helpers';
import { useTranslation } from 'react-i18next';
import { isVideoMetadataPopulated } from '@simplesconsultoria/videos-core';
import { focusBlockSettingsSidebar } from '../../../helpers/focusSidebar';
import VideoURLWidget from '../../Widgets/VideoURLWidget';
import {
  VideoPlayerDisplay,
  type VideoPlayerBlockData,
} from './VideoPlayerBlockView';

function FormConnectedPlayerEdit({
  data,
  selected,
  onSelectBlock,
}: {
  data: VideoPlayerBlockData;
  selected?: boolean;
  onSelectBlock?: () => void;
}) {
  const { t } = useTranslation();
  const videoUrl = useFieldValue<string | undefined>('videoUrl');
  const title = useFieldValue<string | undefined>('title');
  const rawMetadata = useFieldValue<unknown>('_metadata');
  const previewImageField = useFieldValue<{
    download?: string;
    scales?: Record<string, { download?: string }>;
  } | null>('preview_image');
  const setVideoUrl = useSetFieldValue<string>('videoUrl');

  const initialUrlRef = useRef<string | undefined>(videoUrl);
  const hasMetadata = isVideoMetadataPopulated(rawMetadata);
  const showPlayer = Boolean(
    videoUrl && (initialUrlRef.current || hasMetadata),
  );

  const settingsShortcut = selected ? (
    <button
      type="button"
      className="aurora-video-block__settings-link"
      onClick={(event) => {
        event.stopPropagation();
        focusBlockSettingsSidebar();
      }}
    >
      {t('videos.editPlayerSettings', {
        defaultValue: 'Edit video player settings',
      })}
    </button>
  ) : null;

  if (showPlayer) {
    const previewImage =
      previewImageField?.scales?.huge?.download ??
      previewImageField?.download ??
      null;
    return (
      // A pointer shortcut only: keyboard users select the block from the
      // editor, as any other Plone block.
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
      <div
        className="aurora-video-block__editor"
        onClick={() => onSelectBlock?.()}
      >
        {settingsShortcut}
        <VideoPlayerDisplay
          data={data}
          videoUrl={videoUrl}
          title={title}
          previewImage={previewImage}
          isEditMode
        />
      </div>
    );
  }

  return (
    <div
      className="aurora-video-edit-form"
      role="group"
      aria-label={t('videos.externalVideo', { defaultValue: 'External Video' })}
    >
      {settingsShortcut}
      <h2 className="aurora-video-edit-form__title">
        {t('videos.externalVideo', { defaultValue: 'External Video' })}
      </h2>
      <VideoURLWidget
        name="videoUrl"
        label={t('videos.videoUrl', { defaultValue: 'Video URL' })}
        value={videoUrl ?? ''}
        onChange={(next) => setVideoUrl(next)}
        onBlur={() => {}}
        placeholder={t('videos.urlPlaceholder', {
          defaultValue:
            'Please, inform the url of a video from YouTube, Vimeo.',
        })}
      />
    </div>
  );
}

export default function VideoPlayerBlockEdit(props: BlockEditProps) {
  const form = useOptionalFormContext();
  const data = (props.data ?? {}) as VideoPlayerBlockData;

  if (!form) return null;
  return (
    <FormConnectedPlayerEdit
      data={data}
      selected={props.selected}
      onSelectBlock={() =>
        (props.onSelectBlock as ((id?: string) => void) | undefined)?.(
          props.block,
        )
      }
    />
  );
}
