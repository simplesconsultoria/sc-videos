import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createFormStore, FormProvider } from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import VideoURLWidget from './VideoURLWidget';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('VideoURLWidget (Aurora)', () => {
  it('fetches metadata and populates empty form fields without overwriting user edits', async () => {
    const metadata = {
      service: 'youtube',
      video_id: 'dQw4w9WgXcQ',
      title: 'Fetched Title',
      text: 'Fetched description',
      duration: 185,
      thumbnail_url: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      channel: 'Plone Channel',
      subjects: ['plone'],
    };
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(metadata), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const form = createFormStore<Record<string, unknown>>({
      initialValues: {
        title: 'Existing Title',
        description: '',
        videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      },
      onSubmit: () => {},
    });
    const onChange = vi.fn();

    render(
      <FormProvider form={form}>
        <WidgetContextProvider mode="edit" path="/videos">
          <VideoURLWidget
            name="videoUrl"
            label="Video URL"
            value="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            onChange={onChange}
            onBlur={() => {}}
          />
        </WidgetContextProvider>
      </FormProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Fetch metadata' }));

    await waitFor(() => {
      expect(screen.getByText('Fetched Title')).toBeInTheDocument();
    });
    expect(form.getFieldValue('title')).toBe('Existing Title');
    expect(form.getFieldValue('description')).toBe('Fetched description');
    expect(form.getFieldValue('channel')).toBe('Plone Channel');
    expect(form.getFieldValue('duration')).toBe(185);
    expect(form.getFieldValue('video_id')).toBe('dQw4w9WgXcQ');
    expect(form.getFieldValue('service')).toBe('youtube');
    expect(form.getFieldValue('_metadata')).toEqual(metadata);
    expect(
      screen.getByText('Video metadata loaded: Fetched Title'),
    ).toHaveAttribute('aria-live', 'polite');

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    expect(document.activeElement).toBe(screen.getByRole('textbox'));
  });
});
