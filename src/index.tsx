import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import App from './App';

import { Clients } from './pages/clients/Clients';
import { Goods } from './pages/goods/Goods';
import { Shops } from './pages/shops/Shops';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "clients", Component: Clients },
      { path: "goods", Component: Goods },
      { path: "shops", Component: Shops },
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

