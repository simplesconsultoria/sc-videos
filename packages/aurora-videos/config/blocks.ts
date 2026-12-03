import type { ConfigType } from '@plone/registry';
import type { BlockConfigBase } from '@plone/types';
import VideoBlockInfo from '../components/Blocks/VideoBlock';
import VideoPlayerBlockInfo from '../components/Blocks/VideoPlayerBlock';

export default function install(config: ConfigType) {
  config.blocks.blocksConfig.video = {
    ...config.blocks.blocksConfig.video,
    ...VideoBlockInfo,
  } as BlockConfigBase;
  config.blocks.blocksConfig.playerBlock =
    VideoPlayerBlockInfo as unknown as BlockConfigBase;

  return config;
}
