import './App.css';
import React from 'react';
import { Outlet, NavLink } from 'react-router';
import { Layout, Menu } from 'antd';
const { Header, Content, Footer } = Layout;
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { rootPath, Routings } from './shared/routing/routings';
const queryClient = new QueryClient();

const menuItems = [
  {
    key: "home",
    label: <NavLink to={rootPath}>Home</NavLink>
  },
  {
    key: "shops",
    label: <NavLink to={Routings.shop.list.toNavigate()}>Shops</NavLink>
  },
  {
    key: "goods",
    label: <NavLink to={Routings.good.list.toNavigate()}>Goods</NavLink>
  },
  {
    key: "clients",
    label: <NavLink to={Routings.client.list.toNavigate()}>Clients</NavLink>
  },
];

const theme = "dark";

const App = () => {
  return (
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <Layout>
          <Header>
            <Menu items={menuItems} theme={theme} mode="horizontal" defaultSelectedKeys="home"></Menu>
          </Header>
          <Content>
            <Outlet />
          </Content>
        </Layout>
      </QueryClientProvider>
    </React.StrictMode>
  );
};

export default App;
