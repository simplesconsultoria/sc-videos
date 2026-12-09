import type { ConfigType } from '@plone/registry';
import { ListIcon, VideoIcon } from '@plone/icons';
import install from './contentTypes';

const PageIcon = () => null;
const SettingsIcon = () => null;

const makeConfig = () =>
  ({
    settings: {
      contentIcons: { Document: PageIcon },
      controlPanelsIcons: { default: SettingsIcon },
    },
  }) as unknown as ConfigType;

describe('content type and control panel icons', () => {
  it('adds the icons of the video types to the ones of the site', () => {
    const { settings } = install(makeConfig());

    expect(settings.contentIcons).toEqual({
      Document: PageIcon,
      Video: VideoIcon,
      Episode: VideoIcon,
      VideoSeries: ListIcon,
    });
  });

  it("adds the icon of the add-on's control panel", () => {
    const { settings } = install(makeConfig());

    expect(settings.controlPanelsIcons).toEqual({
      default: SettingsIcon,
      'video-controlpanel': VideoIcon,
    });
  });
});
