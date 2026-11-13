import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import App from './App';

import * as client from './pages/client/ui';
import * as good from './pages/good/ui';
import * as shop from './pages/shop/ui';
import { rootPath, Routings } from './shared/routing/routings';

const router = createBrowserRouter([
  {
    path: rootPath,
    element: <App />,
    children: [
      { path: Routings.client.list.path, Component: client.list },
      { path: Routings.client.create.path, Component: client.create },
      { path: Routings.client.view.path, Component: client.view },
      { path: Routings.client.edit.path, Component: client.edit },
      { path: Routings.good.list.path, Component: good.list },
      { path: Routings.good.create.path, Component: good.create },
      { path: Routings.good.view.path, Component: good.view },
      { path: Routings.good.edit.path, Component: good.edit },
      { path: Routings.shop.list.path, Component: shop.list },
      { path: Routings.shop.create.path, Component: shop.create },
      { path: Routings.shop.view.path, Component: shop.view },
      { path: Routings.shop.edit.path, Component: shop.edit },
    ],
  },
]);

const rootEl = document.getElementById('root');
if (rootEl) {
  const root = createRoot(rootEl);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}

