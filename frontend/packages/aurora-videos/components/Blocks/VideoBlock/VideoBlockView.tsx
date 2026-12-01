import type { BlockViewProps } from '@plone/types';
import AuroraVideoPlayer from '../../VideoPlayer/AuroraVideoPlayer';

export interface VideoHref {
  '@id'?: string;
  Title?: string;
  title?: string;
  Description?: string;
  description?: string;
  hasPreviewImage?: boolean;
  image_scales?: Record<
    string,
    Array<{
      download?: string;
      scales?: Record<string, { download?: string }>;
    }>
  >;
  videoUrl?: string;
}

export interface VideoBlockData {
  '@type'?: string;
  href?: VideoHref[] | VideoHref;
  url?: string;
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
  showCaption?: boolean;
  title?: string;
  description?: string;
  preview_image?: string;
}

const asFirstItem = <T,>(value: T | T[] | undefined): T | undefined =>
  Array.isArray(value) ? value[0] : value;

export function resolvePreviewImage(
  href?: VideoHref,
  fallback?: string,
): string | null {
  const scaleDownload =
    href?.image_scales?.preview_image?.[0]?.scales?.great?.download ??
    href?.image_scales?.preview_image?.[0]?.download ??
    null;
  if (scaleDownload && href?.['@id']) {
    const base = href['@id'].replace(/\/+$/, '');
    return scaleDownload.startsWith('/') || /^https?:/.test(scaleDownload)
      ? scaleDownload
      : `${base}/${scaleDownload}`;
  }
  return fallback ?? null;
}

export type VideoBlockViewProps = {
  data: BlockViewProps['data'];
  className?: BlockViewProps['className'];
  isEditMode?: BlockViewProps['isEditMode'];
};

export default function VideoBlockView(props: VideoBlockViewProps) {
  const data = (props.data ?? {}) as VideoBlockData;
  const href = asFirstItem(data.href);
  const videoUrl = href?.videoUrl || data.url;
  if (!videoUrl) return null;

  const title = href?.Title || href?.title || data.title || '';
  const previewImage = resolvePreviewImage(href, data.preview_image);
  const showCaption = data.showCaption !== false;
  const captionTitle = data.title || '';
  const captionDescription = data.description || '';
  const hasCaption = Boolean(
    showCaption && (captionTitle || captionDescription),
  );

  const align = data.styles?.align || data.align || 'center';
  const size = data.styles?.size || data.size || 'l';
  const theme = data.styles?.theme || data.theme || undefined;

  return (
    <div
      className="block-video__wrapper"
      data-align={align}
      data-size={size}
      data-theme={theme}
    >
      <figure className="block-video__figure">
        <AuroraVideoPlayer
          url={videoUrl}
          title={title}
          previewImage={previewImage}
          autoplay={Boolean(data.autoPlay)}
          isEditMode={props.isEditMode}
        />
        {hasCaption && (
          <figcaption className="block-video__caption">
            {captionTitle && (
              <strong className="block-video__caption-title">
                {captionTitle}
              </strong>
            )}
            {captionDescription && (
              <p className="block-video__caption-description">
                {captionDescription}
              </p>
            )}
          </figcaption>
        )}
      </figure>
    </div>
  );
}
