import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  createFormStore,
  FormProvider,
  useFieldValue,
  useSetFieldValue,
} from '@plone/helpers';
import { WidgetContextProvider } from '@plone/cmsui/components/Form/WidgetContext';
import type { AddFormProps } from '@plone/cmsui/components/AddForm/AddForm';
import type { EditFormProps } from '@plone/cmsui/components/EditForm/EditForm';
import type { Content } from '@plone/types';
import { useState, type ReactElement } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router';
import VideoURLWidget from '../Widgets/VideoURLWidget';
import VideoAddForm from './VideoAddForm';
import VideoEditForm from './VideoEditForm';

// cmsui's default forms need the router and the toolbar. The stand-in keeps
// what the video forms rely on: a form store with the values it is given,
// and the address field, with the real widget.
vi.mock('@plone/cmsui/components/AddForm/AddForm', () => ({
  default: (props: AddFormProps) => (
    <StubForm values={props.initialValues ?? {}} />
  ),
}));
vi.mock('@plone/cmsui/components/EditForm/EditForm', () => ({
  default: (props: EditFormProps) => (
    <StubForm values={props.content as unknown as Record<string, unknown>} />
  ),
}));

function StubAddressField() {
  const videoUrl = useFieldValue<string>('videoUrl');
  const setVideoUrl = useSetFieldValue<string>('videoUrl');
  return (
    <WidgetContextProvider mode="edit" path="/videos">
      <VideoURLWidget
        name="videoUrl"
        label="Video URL"
        value={videoUrl ?? ''}
        onChange={setVideoUrl}
        onBlur={() => {}}
      />
    </WidgetContextProvider>
  );
}

function StubForm({ values }: { values: Record<string, unknown> }) {
  const [form] = useState(() =>
    createFormStore<Record<string, unknown>>({
      initialValues: values,
      onSubmit: () => {},
    }),
  );
  return (
    <FormProvider form={form}>
      <div data-testid="default-form">
        <output data-testid="values">{JSON.stringify(form.getValues())}</output>
        <button
          type="button"
          onClick={() => form.setFieldValue('description', 'Typed by hand')}
        >
          Type a description
        </button>
        <StubAddressField />
      </div>
    </FormProvider>
  );
}

const metadataOf = (id: string) => ({
  service: 'youtube',
  video_id: id,
  title: `Video ${id}`,
  text: `About ${id}`,
  duration: 60,
  thumbnail_url: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
  channel: 'Plone Channel',
  subjects: ['plone'],
});

/** Answers each `/@video-metadata` request with the metadata of its video. */
function mockMetadataRoute() {
  return vi
    .spyOn(globalThis, 'fetch')
    .mockImplementation(async (_input, init) => {
      const { videoUrl } = JSON.parse(String(init?.body)) as {
        videoUrl: string;
      };
      if (videoUrl.includes('broken')) {
        return Response.json({ error: 'Unsupported video' }, { status: 400 });
      }
      return Response.json(metadataOf(videoUrl.split('=')[1]));
    });
}

const shownValues = () =>
  JSON.parse(screen.getByTestId('values').textContent ?? '{}') as Record<
    string,
    unknown
  >;

const enterAddress = (url: string) => {
  fireEvent.change(screen.getByRole('textbox', { name: /Video URL/ }), {
    target: { value: url },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Fetch metadata' }));
};

const addProps = {
  type: 'Video',
  schema: { title: 'Video', fieldsets: [], properties: {} },
  path: '/videos',
} as unknown as AddFormProps;

const editProps = (content: Record<string, unknown>) =>
  ({
    content: content as unknown as Content,
    schema: { title: 'Video', fieldsets: [], properties: {} },
  }) as unknown as EditFormProps;

/** Renders `form` at the add or edit route, below a page for `/videos`. */
const renderAtRoute = (form: ReactElement) =>
  render(
    <MemoryRouter initialEntries={['/videos/@@form']}>
      <Routes>
        <Route path="/videos" element={<p>The videos folder</p>} />
        <Route path="/videos/@@form" element={form} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('VideoAddForm', () => {
  it('asks for the address only, then opens the default form with the metadata', async () => {
    const fetchSpy = mockMetadataRoute();
    renderAtRoute(<VideoAddForm {...addProps} />);

    expect(screen.queryByTestId('default-form')).not.toBeInTheDocument();
    expect(screen.getAllByRole('textbox')).toHaveLength(1);
    expect(
      screen.getByRole('heading', { name: 'New Video' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveFocus();
    // Cancel comes first, and both are buttons.
    expect(
      screen.getAllByRole('button').map((button) => button.textContent),
    ).toEqual(['Cancel', 'Fetch metadata']);

    enterAddress('https://www.youtube.com/watch?v=abc');

    expect(await screen.findByTestId('default-form')).toBeInTheDocument();
    expect(fetchSpy).toHaveBeenCalledWith(
      '/@video-metadata/videos',
      expect.objectContaining({ method: 'POST' }),
    );
    expect(shownValues()).toMatchObject({
      videoUrl: 'https://www.youtube.com/watch?v=abc',
      title: 'Video abc',
      description: 'About abc',
      video_id: 'abc',
      _metadata: metadataOf('abc'),
    });
  });

  it('goes back to the container on Cancel', () => {
    renderAtRoute(<VideoAddForm {...addProps} />);

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(screen.getByText('The videos folder')).toBeInTheDocument();
  });

  it('stays on the address step and shows why when the fetch fails', async () => {
    mockMetadataRoute();
    renderAtRoute(<VideoAddForm {...addProps} />);

    enterAddress('https://www.youtube.com/watch?v=broken');

    expect(await screen.findByText('Unsupported video')).toBeInTheDocument();
    expect(screen.queryByTestId('default-form')).not.toBeInTheDocument();
  });

  it('goes back to the address step when the address is cleared', async () => {
    mockMetadataRoute();
    renderAtRoute(<VideoAddForm {...addProps} />);
    enterAddress('https://www.youtube.com/watch?v=abc');
    await screen.findByTestId('default-form');

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

    expect(screen.queryByTestId('default-form')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: /Video URL/ })).toHaveValue('');
    // React Aria moves the focus after a virtual click, such as this one, on
    // the next frame.
    await waitFor(() => expect(screen.getByRole('textbox')).toHaveFocus());
  });
});

describe('VideoEditForm', () => {
  const content = {
    '@id': '/videos/abc',
    '@type': 'Video',
    title: 'Video abc',
    description: 'About abc',
    videoUrl: 'https://www.youtube.com/watch?v=abc',
    video_id: 'abc',
    service: 'youtube',
    _metadata: metadataOf('abc'),
  };

  it('opens the default form for an item with an address', () => {
    renderAtRoute(<VideoEditForm {...editProps(content)} />);

    expect(screen.getByTestId('default-form')).toBeInTheDocument();
    expect(shownValues()).toEqual(content);
  });

  it('starts with the address step for an item without an address', () => {
    renderAtRoute(
      <VideoEditForm {...editProps({ ...content, videoUrl: '' })} />,
    );

    expect(screen.queryByTestId('default-form')).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Change the video of Video abc' }),
    ).toBeInTheDocument();
  });

  it('switches to the address step when the address is removed, and back with the new video', async () => {
    mockMetadataRoute();
    renderAtRoute(<VideoEditForm {...editProps(content)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Type a description' }));

    // Deleting the address by hand removes it too, not only Clear.
    fireEvent.change(screen.getByRole('textbox', { name: /Video URL/ }), {
      target: { value: '' },
    });

    expect(screen.queryByTestId('default-form')).not.toBeInTheDocument();
    enterAddress('https://www.youtube.com/watch?v=xyz');

    expect(await screen.findByTestId('default-form')).toBeInTheDocument();
    expect(shownValues()).toMatchObject({
      '@id': '/videos/abc',
      videoUrl: 'https://www.youtube.com/watch?v=xyz',
      // The title came from the old video: it follows the new one.
      title: 'Video xyz',
      // The editor's description stays.
      description: 'Typed by hand',
      video_id: 'xyz',
      _metadata: metadataOf('xyz'),
    });
  });

  it('keeps the current video when the address step is cancelled', () => {
    renderAtRoute(<VideoEditForm {...editProps(content)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Type a description' }));
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(screen.getByTestId('default-form')).toBeInTheDocument();
    expect(shownValues()).toMatchObject({
      videoUrl: 'https://www.youtube.com/watch?v=abc',
      description: 'Typed by hand',
      video_id: 'abc',
      _metadata: metadataOf('abc'),
    });
  });

  it('still follows a new video after a cancelled address step', async () => {
    mockMetadataRoute();
    renderAtRoute(<VideoEditForm {...editProps(content)} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
    enterAddress('https://www.youtube.com/watch?v=xyz');

    expect(await screen.findByTestId('default-form')).toBeInTheDocument();
    expect(shownValues()).toMatchObject({
      // Both still held the old video's values.
      title: 'Video xyz',
      description: 'About xyz',
      _metadata: metadataOf('xyz'),
    });
  });
});
