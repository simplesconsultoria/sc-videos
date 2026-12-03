import type { ReactNode } from 'react';

export type DocumentTitleProps = {
  children: ReactNode;
};

/**
 * Stand-in for the `DocumentTitle` component that `@plone/layout` will
 * provide. Remove it, and import the one of `@plone/layout`, once it is
 * released.
 */
export default function DocumentTitle({ children }: DocumentTitleProps) {
  return <h2>{children}</h2>;
}
