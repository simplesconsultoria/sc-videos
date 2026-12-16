import type { ConfigType } from '@plone/registry';
import { describe, expect, it, vi } from 'vitest';
import VideoAddForm from '../components/Forms/VideoAddForm';
import VideoEditForm from '../components/Forms/VideoEditForm';
import install from './forms';

describe('add and edit forms of the video types', () => {
  it('registers both forms for Video and Episode, and no other type', () => {
    const registerComponent = vi.fn();

    install({ registerComponent } as unknown as ConfigType);

    expect(registerComponent.mock.calls.map(([call]) => call)).toEqual([
      { name: 'AddForm', dependencies: ['Video'], component: VideoAddForm },
      { name: 'EditForm', dependencies: ['Video'], component: VideoEditForm },
      { name: 'AddForm', dependencies: ['Episode'], component: VideoAddForm },
      { name: 'EditForm', dependencies: ['Episode'], component: VideoEditForm },
    ]);
  });
});
