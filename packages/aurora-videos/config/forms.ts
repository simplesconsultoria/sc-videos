import type { ConfigType } from '@plone/registry';
import VideoAddForm from '../components/Forms/VideoAddForm';
import VideoEditForm from '../components/Forms/VideoEditForm';

/** The content types with a video address: the `IRemoteVideo` behavior. */
export const VIDEO_TYPES = ['Video', 'Episode'];

/**
 * The add and edit forms of the video types, which start from the address of
 * the video: `@plone/cmsui`'s `@@add` and `@@edit` routes render them instead
 * of the default forms.
 */
export default function install(config: ConfigType) {
  for (const type of VIDEO_TYPES) {
    config.registerComponent({
      name: 'AddForm',
      dependencies: [type],
      component: VideoAddForm,
    });
    config.registerComponent({
      name: 'EditForm',
      dependencies: [type],
      component: VideoEditForm,
    });
  }

  return config;
}
