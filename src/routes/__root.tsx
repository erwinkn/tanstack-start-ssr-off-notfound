/// <reference types="vite/client" />
import type { ReactNode } from 'react';
import { createRootRoute, HeadContent, Outlet, Scripts } from '@tanstack/react-router';

export const Route = createRootRoute({
  loader: () => {
    console.log('[repro] root loader ran in', typeof window === 'undefined' ? 'server' : 'browser');
    return { name: 'x' };
  },
  shellComponent: Shell,
  component: Root,
  notFoundComponent: () => <p id="nf">Not found</p>,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <html>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Root() {
  const data = Route.useLoaderData();
  return (
    <main>
      root name: {data.name}
      <Outlet />
    </main>
  );
}
