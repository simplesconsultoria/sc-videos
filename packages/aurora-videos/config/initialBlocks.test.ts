import type { ConfigType } from '@plone/registry';
import install from './initialBlocks';

const makeConfig = () =>
  ({
    blocks: {
      initialBlocks: {
        Document: [{ type: 'title', children: [{ text: '' }] }],
      },
    },
  }) as unknown as ConfigType;

type Node = Record<string, unknown> & { children?: unknown[] };

describe('initial blocks of the video types', () => {
  it.each(['Video', 'Episode'])(
    'starts a new %s with the title, the video player and a paragraph',
    (type) => {
      const { blocks } = install(makeConfig());
      const document = (blocks.initialBlocks as Record<string, Node[]>)[type];

      expect(document.map((node) => node.type)).toEqual([
        'title',
        'ploneBlock',
        'p',
      ]);
      expect(document[1]).toMatchObject({
        '@type': 'playerBlock',
        autoPlay: false,
      });
    },
  );

  it('writes a Plate document: every node has children', () => {
    const { blocks } = install(makeConfig());
    const document = (blocks.initialBlocks as Record<string, Node[]>).Video;

    for (const node of document) {
      expect(node.children).toEqual([{ text: '' }]);
    }
  });

  it('keeps the initial blocks of the other types', () => {
    const { blocks } = install(makeConfig());

    expect(blocks.initialBlocks).toHaveProperty('Document');
    expect(blocks.initialBlocks).not.toHaveProperty('VideoSeries');
  });

  it('gives each type its own copy of the document', () => {
    const { blocks } = install(makeConfig());
    const initialBlocks = blocks.initialBlocks as Record<string, Node[]>;

    expect(initialBlocks.Video).not.toBe(initialBlocks.Episode);
    expect(initialBlocks.Video[1]).not.toBe(initialBlocks.Episode[1]);
  });
});
