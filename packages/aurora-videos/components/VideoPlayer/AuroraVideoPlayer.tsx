import { useTranslation } from 'react-i18next';
import { VideoPlayer as CoreVideoPlayer } from '@simplesconsultoria/videos-core';
import type { VideoPlayerProps } from '@simplesconsultoria/videos-core';
import { getVideoProviders } from '../../helpers/video';

export type AuroraVideoPlayerProps = Omit<
  VideoPlayerProps,
  'providers' | 'playLabel'
>;

export default function AuroraVideoPlayer(props: AuroraVideoPlayerProps) {
  const { t } = useTranslation();
  const playLabel = props.title
    ? t('videos.playNamed', {
        title: props.title,
        defaultValue: `Play ${props.title}`,
      })
    : t('videos.play', { defaultValue: 'Play video' });

  const iframeTitle =
    props.iframeTitle ??
    (props.title ||
      t('videos.embeddedVideo', { defaultValue: 'Embedded video' }));

  return (
    <CoreVideoPlayer
      {...props}
      providers={getVideoProviders()}
      playLabel={playLabel}
      iframeTitle={iframeTitle}
    />
  );
}
