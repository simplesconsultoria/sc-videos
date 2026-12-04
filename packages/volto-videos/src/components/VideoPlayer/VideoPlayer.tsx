/**
 * VideoPlayer component (Volto adapter).
 *
 * Delegates playback to `@simplesconsultoria/videos-core`, passing Volto's
 * registered providers, `Image`, and `Icon` components.
 */
import React from 'react';
import Icon from '@plone/volto/components/theme/Icon/Icon';
import Image from '@plone/volto/components/theme/Image/Image';
import PlayIcon from '@plone/volto/icons/play.svg';
import { VideoPlayer as CoreVideoPlayer } from '@simplesconsultoria/videos-core';
import type { VideoPlayerProps } from '@simplesconsultoria/volto-videos/types/videoPlayer';
import { getVideoProviders } from '@simplesconsultoria/volto-videos/helpers/video';

const VideoPlayer: React.FC<VideoPlayerProps> = (props) => {
  return (
    <CoreVideoPlayer
      {...props}
      providers={getVideoProviders()}
      renderImage={({ src, alt, className }) => (
        <Image className={className} src={src} alt={alt} />
      )}
      playIcon={<Icon name={PlayIcon} color="white" size="100%" />}
    />
  );
};

export default VideoPlayer;
