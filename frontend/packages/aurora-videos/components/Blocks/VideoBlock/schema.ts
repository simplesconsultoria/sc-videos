import type { JSONSchema } from '@plone/types';

export function VideoBlockSchema(): JSONSchema {
  return {
    title: 'Video',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: ['href', 'autoPlay', 'blockWidth', 'align', 'size'],
      },
      {
        id: 'caption',
        title: 'Caption',
        fields: ['showCaption', 'title', 'description'],
      },
    ],
    properties: {
      href: {
        title: 'Video',
        widget: 'object_browser',
        mode: 'single',
        widgetOptions: {
          pattern_options: {
            selectableTypes: ['Video', 'Episode'],
          },
        },
        selectedItemAttrs: [
          '@id',
          '@type',
          'Title',
          'title',
          'Description',
          'description',
          'hasPreviewImage',
          'image_scales',
          'videoUrl',
        ],
        allowExternals: false,
      },
      autoPlay: {
        title: 'Video Auto Play',
        type: 'boolean',
        default: false,
      },
      blockWidth: {
        title: 'Block width',
        widget: 'width',
        default: 'default',
        styleField: true,
      },
      align: {
        title: 'Alignment',
        widget: 'align',
        default: 'center',
        actions: ['left', 'right', 'center'],
        styleField: true,
      },
      size: {
        title: 'Video size',
        widget: 'size',
        default: 'l',
        styleField: true,
      },
      showCaption: {
        title: 'Display caption',
        type: 'boolean',
        default: true,
      },
      title: {
        title: 'Caption title',
      },
      description: {
        title: 'Caption description',
        widget: 'textarea',
      },
    },
    required: [],
  };
}
