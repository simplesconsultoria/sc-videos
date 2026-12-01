import { useRouteLoaderData } from 'react-router';
import { hasBlocksData } from '@plone/helpers';
import config from '@plone/registry';
import RenderBlocks from '@plone/layout/blocks/RenderBlocks';
import DocumentTitle from '@plone/layout/components/DocumentTitle/DocumentTitle';
import type { RootLoader } from '@plone/aurora/app/root';

export default function VideoSeriesView() {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const Container = config.getComponent('Container').component!;
  const Link = config.getComponent('Link').component!;

  if (!rootData?.content) return null;
  const content = rootData.content;

  if (hasBlocksData(content)) {
    return <RenderBlocks content={content} />;
  }

  const items = Array.isArray(content.items) ? content.items : [];

  return (
    <Container width="default">
      <div className="sc-video-series-view">
        <DocumentTitle>{content.title}</DocumentTitle>
        {Boolean(content.description) && (
          <p className="documentDescription">{content.description}</p>
        )}
        {items.length > 0 && (
          <ul className="sc-video-series-view__list">
            {items.map((item) => (
              <li key={item['@id']}>
                <Link href={item['@id']}>{item.title || item['@id']}</Link>
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Container>
  );
}
