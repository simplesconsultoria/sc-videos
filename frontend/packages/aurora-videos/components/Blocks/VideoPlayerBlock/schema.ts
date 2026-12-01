import type { JSONSchema } from '@plone/types';

export function VideoPlayerBlockSchema(): JSONSchema {
  return {
    title: 'Video Player',
    fieldsets: [
      {
        id: 'default',
        title: 'Default',
        fields: ['autoPlay', 'blockWidth', 'align', 'size'],
      },
    ],
    properties: {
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
    },
    required: [],
  };
}
