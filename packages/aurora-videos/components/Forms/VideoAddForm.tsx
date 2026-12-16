import AddForm, {
  type AddFormProps,
} from '@plone/cmsui/components/AddForm/AddForm';
import { useTranslation } from 'react-i18next';
import { VideoFormContext } from './VideoFormContext';
import VideoUrlStep from './VideoUrlStep';
import { useVideoFormSteps } from './useVideoFormSteps';

/**
 * The add form of the video types: first the address of the video, then the
 * default add form, filled in with the video's metadata. Removing the address
 * in the form goes back to the address step.
 */
export default function VideoAddForm(props: AddFormProps) {
  const { t } = useTranslation();
  const { step, context, onFetched, onCancel } = useVideoFormSteps(() => ({
    kind: 'url',
    base: props.initialValues ?? {},
    back: null,
  }));

  if (step.kind === 'url') {
    return (
      <VideoUrlStep
        path={props.path}
        heading={t('videos.newItem', {
          type: props.schema.title,
          defaultValue: 'New {{type}}',
        })}
        onFetched={onFetched}
        onCancel={onCancel}
        cancelHref={props.path}
      />
    );
  }

  return (
    <VideoFormContext.Provider value={context}>
      <AddForm {...props} initialValues={step.values} />
    </VideoFormContext.Provider>
  );
}
