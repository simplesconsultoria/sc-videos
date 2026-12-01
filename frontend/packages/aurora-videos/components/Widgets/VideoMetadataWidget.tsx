import type { FormWidgetProps } from '@plone/types';

/**
 * Hidden widget that keeps the fetched video metadata JSON in the form
 * without rendering any visible field.
 */
export function VideoMetadataWidget(_props: FormWidgetProps<unknown>) {
  return null;
}

VideoMetadataWidget.displayName = 'VideoMetadataWidget';
export default VideoMetadataWidget;
