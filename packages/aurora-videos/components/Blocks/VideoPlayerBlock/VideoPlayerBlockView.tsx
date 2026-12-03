import { useRouteLoaderData } from 'react-router';
import type { BlockViewProps } from '@plone/types';
import type { RootLoader } from '@plone/aurora/app/root';
import AuroraVideoPlayer from '../../VideoPlayer/AuroraVideoPlayer';

export interface VideoPlayerBlockData {
  '@type'?: string;
  autoPlay?: boolean;
  size?: string;
  align?: string;
  theme?: string;
  styles?: {
    align?: string;
    size?: string;
    theme?: string;
    [key: string]: unknown;
  };
}

interface VideoContentLike {
  title?: string;
  videoUrl?: string;
  preview_image?: {
    download?: string;
    scales?: Record<string, { download?: string }>;
  };
}

export function VideoPlayerDisplay({
  data,
  videoUrl,
  title,
  previewImage,
  isEditMode = false,
}: {
  data: VideoPlayerBlockData;
  videoUrl?: string;
  title?: string;
  previewImage?: string | null;
  isEditMode?: boolean;
}) {
  if (!videoUrl) return null;

  const align = data.styles?.align || data.align || 'center';
  const size = data.styles?.size || data.size || 'l';
  const theme = data.styles?.theme || data.theme || undefined;

  return (
    <div
      className="block-playerBlock__wrapper"
      data-align={align}
      data-size={size}
      data-theme={theme}
    >
      <figure className="block-playerBlock__figure">
        <AuroraVideoPlayer
          url={videoUrl}
          title={title}
          previewImage={previewImage}
          autoplay={Boolean(data.autoPlay)}
          isEditMode={isEditMode}
        />
      </figure>
    </div>
  );
}

export default function VideoPlayerBlockView(props: BlockViewProps) {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const content = (rootData?.content ?? {}) as unknown as VideoContentLike;
  const data = (props.data ?? {}) as VideoPlayerBlockData;
  const previewImage =
    content.preview_image?.scales?.huge?.download ??
    content.preview_image?.download ??
    null;

  return (
    <VideoPlayerDisplay
      data={data}
      videoUrl={content.videoUrl}
      title={content.title}
      previewImage={previewImage}
    />
  );
}
