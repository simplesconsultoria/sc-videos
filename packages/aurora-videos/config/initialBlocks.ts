import type { ConfigType } from '@plone/registry';

/**
 * The document that a new `Video` or `Episode` starts with in the editor: the
 * title, the video player block, which asks for the item's video URL, and an
 * empty paragraph. The same layout as the Volto add-on, written as a Plate
 * document, the shape that Plone Aurora's `config.blocks.initialBlocks` takes.
 * Plone Aurora has no description block, so the description stays a field of
 * the form.
 */
export const getPlayerDocument = () => [
  { type: 'title', children: [{ text: '' }] },
  {
    type: 'ploneBlock',
    '@type': 'playerBlock',
    autoPlay: false,
    size: 'l',
    align: 'center',
    blockWidth: 'layout',
    children: [{ text: '' }],
  },
  { type: 'p', children: [{ text: '' }] },
];

export default function install(config: ConfigType) {
  config.blocks.initialBlocks = {
    ...config.blocks.initialBlocks,
    Video: getPlayerDocument(),
    Episode: getPlayerDocument(),
  };

  return config;
}
