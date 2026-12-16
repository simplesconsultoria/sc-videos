import EditForm, {
  type EditFormProps,
} from '@plone/cmsui/components/EditForm/EditForm';
import type { Content } from '@plone/types';
import { useTranslation } from 'react-i18next';
import { VideoFormContext } from './VideoFormContext';
import VideoUrlStep from './VideoUrlStep';
import { useVideoFormSteps } from './useVideoFormSteps';

/**
 * The edit form of the video types: the default edit form, until the editor
 * removes the address of the video. Then the address step asks for another
 * one, and the form comes back with the new video's metadata and the other
 * changes the editor made. An item without an address starts with the
 * address step.
 */
export default function VideoEditForm(props: EditFormProps) {
  const { t } = useTranslation();
  const { content } = props;
  const { step, context, onFetched, onCancel } = useVideoFormSteps(() => {
    const values = content as unknown as Record<string, unknown>;
    return values.videoUrl
      ? { kind: 'form', values }
      : { kind: 'url', base: values, back: null };
  });

  if (step.kind === 'url') {
    return (
      <VideoUrlStep
        path={content['@id']}
        heading={t('videos.changeVideo', {
          title: content.title,
          defaultValue: 'Change the video of {{title}}',
        })}
        onFetched={onFetched}
        onCancel={onCancel}
        cancelHref={content['@id']}
      />
    );
  }

  return (
    <VideoFormContext.Provider value={context}>
      <EditForm
        {...props}
        content={{ ...content, ...step.values } as unknown as Content}
      />
    </VideoFormContext.Provider>
  );
}
