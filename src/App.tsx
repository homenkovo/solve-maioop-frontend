import './App.css';
import { Outlet, NavLink } from 'react-router';
import { Layout, Menu } from 'antd';

const { Header, Content, Footer } = Layout;

import { rootPath, Routings } from './shared/routing/routings';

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
    <Layout>
      <Header>
        <Menu items={menuItems} theme={theme} mode="horizontal" defaultSelectedKeys="home"></Menu>
      </Header>
      <Content>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default App;
