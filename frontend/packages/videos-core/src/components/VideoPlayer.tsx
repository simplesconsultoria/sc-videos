import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getDefaultThumbnail,
  getEmbedUrl,
  resolveVideo,
} from '../helpers/video';
import { DEFAULT_PROVIDERS } from '../providers';
import type { VideoPlayerProps } from '../types';

function DefaultPlayIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      width="36"
      height="36"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M11,10.71 L11,25.29 L23.96,18 L11,10.71 Z M9,28.71 L9,7.29 L28.04,18 L9,28.71 Z"
      />
    </svg>
  );
}

/**
 * Modular, accessible click-to-play video player supporting any provider
 * (YouTube and Vimeo out of the box). Host-neutral: works in Volto and Aurora.
 */
export default function VideoPlayer({
  url,
  title,
  previewImage,
  autoplay = false,
  isEditMode = false,
  aspectRatio = 'aspect-16-9',
  className,
  providers = DEFAULT_PROVIDERS,
  playLabel,
  iframeTitle,
  renderImage,
  playIcon,
}: VideoPlayerProps) {
  const [isActive, setIsActive] = useState(false);
  const activatedByUserRef = useRef(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const play = useCallback(() => {
    if (isEditMode) return;
    activatedByUserRef.current = true;
    setIsActive(true);
  }, [isEditMode]);

  useEffect(() => {
    if (isActive && activatedByUserRef.current) {
      activatedByUserRef.current = false;
      iframeRef.current?.focus();
    }
  }, [isActive]);

  const videoInfo = url ? resolveVideo(url, providers) : null;
  if (!videoInfo) return null;

  const shouldRenderIframe = !isEditMode && (isActive || autoplay);
  const placeholder =
    previewImage || getDefaultThumbnail(videoInfo, providers) || '';
  const embedUrl = getEmbedUrl(videoInfo, shouldRenderIframe, providers);
  if (!embedUrl) return null;

  const classes = [
    'video-player',
    `video-player--${videoInfo.source}`,
    aspectRatio,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {shouldRenderIframe ? (
        <iframe
          ref={iframeRef}
          allowFullScreen
          height="100%"
          width="100%"
          src={embedUrl}
          style={{ border: 0 }}
          title={iframeTitle ?? (title || `Video from ${videoInfo.source}`)}
          allow="autoplay; encrypted-media; fullscreen"
        />
      ) : (
        <>
          {placeholder ? (
            renderImage ? (
              renderImage({
                src: placeholder,
                alt: title || '',
                className: 'video-player__placeholder',
              })
            ) : (
              <img
                className="video-player__placeholder"
                src={placeholder}
                alt={title || ''}
                loading="lazy"
              />
            )
          ) : (
            <div
              aria-hidden="true"
              className="video-player__placeholder video-player__placeholder--fallback"
            />
          )}
          {isEditMode ? (
            <span
              aria-hidden="true"
              className="video-player__play-button video-player__play-button--preview"
            >
              {playIcon ?? <DefaultPlayIcon />}
            </span>
          ) : (
            <button
              type="button"
              className="video-player__play-button"
              onClick={play}
              aria-label={playLabel ?? (title ? `Play ${title}` : 'Play video')}
            >
              {playIcon ?? <DefaultPlayIcon />}
            </button>
          )}
        </>
      )}
    </div>
  );
}
