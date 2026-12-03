import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import type { BlockEditProps } from '@plone/types';
import config from '@plone/registry';
import { useTranslation } from 'react-i18next';
import { fetchVideoItem } from '../../../helpers/backend';
import { focusBlockSettingsSidebar } from '../../../helpers/focusSidebar';
import VideoBlockView, {
  type VideoBlockData,
  type VideoHref,
} from './VideoBlockView';

const asFirstItem = <T,>(value: T | T[] | undefined): T | undefined =>
  Array.isArray(value) ? value[0] : value;

const VIDEO_WIDGET_OPTIONS = {
  pattern_options: {
    selectableTypes: ['Video', 'Episode'],
  },
};

/** The props this block passes to Aurora's `object_browser` widget. */
interface ObjectBrowserWidgetProps {
  label: string;
  mode: 'single' | 'multiple';
  value: VideoHref[];
  widgetOptions: typeof VIDEO_WIDGET_OPTIONS;
  onChange: (selectedItems: VideoHref[]) => void;
  selectedItemAttrs: string[];
}

export default function VideoBlockEdit(props: BlockEditProps) {
  const { data, setBlock } = props;
  const { t } = useTranslation();
  const blockData = useMemo(() => (data ?? {}) as VideoBlockData, [data]);
  const href = asFirstItem(blockData.href);
  const hrefId = href?.['@id'];
  const hasVideo = Boolean(href?.videoUrl || blockData.url);

  const [isHydrating, setIsHydrating] = useState(false);
  const [hydrationError, setHydrationError] = useState<string | null>(null);

  const blockDataRef = useRef(blockData);
  blockDataRef.current = blockData;
  const setBlockRef = useRef(setBlock);
  setBlockRef.current = setBlock;
  const attemptedIdRef = useRef<string | null>(null);

  const ObjectBrowserWidget = config.getWidget('object_browser') as
    ComponentType<ObjectBrowserWidgetProps> | undefined;

  // Aurora's ObjectBrowserWidget only requests `is_folderish` from Plone's
  // catalog search, so newly selected Video / Episode brains arrive without
  // `videoUrl` or `image_scales`. Hydrate them via `/@video-item/*` whether
  // the user picked the video from this placeholder or from the sidebar.
  useEffect(() => {
    if (!hrefId || href?.videoUrl) {
      if (!hrefId) {
        attemptedIdRef.current = null;
        setHydrationError(null);
      }
      setIsHydrating(false);
      return;
    }
    if (attemptedIdRef.current === hrefId) return;
    attemptedIdRef.current = hrefId;

    let cancelled = false;
    setIsHydrating(true);
    setHydrationError(null);

    void fetchVideoItem(hrefId).then((result) => {
      if (cancelled) return;
      setIsHydrating(false);

      if (result.error || !result.data) {
        setHydrationError(
          result.error ||
            t('videos.loadVideoError', {
              defaultValue: 'Could not load the selected video.',
            }),
        );
        return;
      }

      if (!result.data.videoUrl) {
        setHydrationError(
          t('videos.noVideoUrlError', {
            defaultValue:
              'The selected item does not have a video URL. Pick a Video or Episode item.',
          }),
        );
        return;
      }

      const current = blockDataRef.current;
      const hydratedHref: VideoHref = {
        ...asFirstItem(current.href),
        ...result.data,
      };
      setBlockRef.current({
        ...current,
        href: [hydratedHref],
        title: current.title || hydratedHref.Title || hydratedHref.title || '',
        description:
          current.description ||
          hydratedHref.Description ||
          hydratedHref.description ||
          '',
      });
    });

    return () => {
      cancelled = true;
    };
  }, [hrefId, href?.videoUrl, t]);

  const onTargetChange = useCallback(
    (selectedItems: VideoHref[]) => {
      const item = selectedItems?.[0];
      attemptedIdRef.current = null;
      setHydrationError(null);

      if (!item) {
        setBlock({
          ...blockData,
          href: undefined,
        });
        return;
      }
      const nextHref: VideoHref = {
        '@id': item['@id'],
        Title: item.Title ?? item.title ?? '',
        title: item.title ?? item.Title ?? '',
        Description: item.Description ?? item.description ?? '',
        description: item.description ?? item.Description ?? '',
        hasPreviewImage: Boolean(item.hasPreviewImage),
        image_scales: item.image_scales ?? {},
        videoUrl: item.videoUrl,
      };
      setBlock({
        ...blockData,
        href: [nextHref],
        title: blockData.title || nextHref.Title || '',
        description: blockData.description || nextHref.Description || '',
      });
    },
    [blockData, setBlock],
  );

  const settingsShortcut = props.selected ? (
    <button
      type="button"
      className="aurora-video-block__settings-link"
      onClick={(event) => {
        event.stopPropagation();
        focusBlockSettingsSidebar();
      }}
    >
      {t('videos.editBlockSettings', {
        defaultValue: 'Edit video block settings',
      })}
    </button>
  ) : null;

  if (hasVideo) {
    return (
      // A pointer shortcut only: keyboard users select the block from the
      // editor, as any other Plone block.
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
      <div
        className="aurora-video-block__editor"
        onClick={() =>
          (props.onSelectBlock as ((id?: string) => void) | undefined)?.(
            props.block,
          )
        }
      >
        {settingsShortcut}
        <VideoBlockView {...props} isEditMode />
      </div>
    );
  }

  return (
    <div className="aurora-video-block__placeholder">
      {settingsShortcut}
      <p>
        {isHydrating
          ? t('videos.loadingVideo', { defaultValue: 'Loading video…' })
          : t('videos.pickExistingDescription', {
              defaultValue: 'Browse the site for a video to embed',
            })}
      </p>
      {hydrationError && (
        <p role="alert" className="aurora-video-url-widget__error">
          {hydrationError}
        </p>
      )}
      {ObjectBrowserWidget ? (
        <ObjectBrowserWidget
          label={t('videos.pickExisting', {
            defaultValue: 'Select video',
          })}
          mode="single"
          value={href ? [href] : []}
          widgetOptions={VIDEO_WIDGET_OPTIONS}
          onChange={onTargetChange}
          selectedItemAttrs={[
            '@id',
            '@type',
            'Title',
            'title',
            'Description',
            'description',
            'hasPreviewImage',
            'image_scales',
            'videoUrl',
          ]}
        />
      ) : null}
    </div>
  );
}
