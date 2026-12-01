import { useRouteLoaderData } from 'react-router';
import { hasBlocksData } from '@plone/helpers';
import config from '@plone/registry';
import RenderBlocks from '@plone/layout/blocks/RenderBlocks';
import DocumentTitle from '@plone/layout/components/DocumentTitle/DocumentTitle';
import type { RootLoader } from '@plone/aurora/app/root';
import { formatDuration } from '@simplesconsultoria/videos-core';
import AuroraVideoPlayer from '../VideoPlayer/AuroraVideoPlayer';

interface VideoContent {
  '@type': string;
  title?: string;
  description?: string;
  videoUrl?: string;
  duration?: number;
  channel?: string;
  preview_image?: {
    download?: string;
    scales?: Record<string, { download?: string }>;
  };
  blocks?: Record<string, any>;
}

function hasPlayerBlock(content: VideoContent): boolean {
  const blocks = content.blocks;
  if (!blocks || typeof blocks !== 'object') return false;
  const nodes = blocks.main?.value ?? blocks.__somersault__?.value;
  if (Array.isArray(nodes)) {
    return nodes.some((node: any) => node?.['@type'] === 'playerBlock');
  }
  return Object.values(blocks).some((b: any) => b?.['@type'] === 'playerBlock');
}

export default function VideoView() {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const Container = config.getComponent('Container').component!;

  if (!rootData?.content) return null;
  const content = rootData.content as unknown as VideoContent;
  const previewImage =
    content.preview_image?.scales?.huge?.download ??
    content.preview_image?.download ??
    null;
  const hasBlocks = hasBlocksData(rootData.content);
  const durationLabel = content.duration
    ? formatDuration(content.duration)
    : '';

  if (hasBlocks) {
    return (
      <>
        {content.videoUrl && !hasPlayerBlock(content) && (
          <Container width="default">
            <div className="sc-video-view__player">
              <AuroraVideoPlayer
                url={content.videoUrl}
                title={content.title}
                previewImage={previewImage}
              />
            </div>
          </Container>
        )}
        <RenderBlocks content={rootData.content} />
      </>
    );
  }

  return (
    <Container width="default">
      <div className="sc-video-view">
        <DocumentTitle>{content.title}</DocumentTitle>
        {Boolean(content.description) && (
          <p className="documentDescription">{content.description}</p>
        )}
        {content.videoUrl && (
          <div className="sc-video-view__player">
            <AuroraVideoPlayer
              url={content.videoUrl}
              title={content.title}
              previewImage={previewImage}
            />
          </div>
        )}
        {(content.channel || durationLabel) && (
          <p className="sc-video-view__meta">
            {content.channel && <span>{content.channel}</span>}
            {content.channel && durationLabel && <span> · </span>}
            {durationLabel && <span>{durationLabel}</span>}
          </p>
        )}
      </div>
    </Container>
  );
}
