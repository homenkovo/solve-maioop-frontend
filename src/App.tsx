import './App.css';
import { Outlet, NavLink } from 'react-router';

const App = () => {
  return (
    <div className="content">
      <h1>App</h1>

      <Outlet />

      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/clients">Clients</NavLink>
      <NavLink to="/goods">Goods</NavLink>
      <NavLink to="/shops">Shops</NavLink>
    </div>
  );
};

export default App;
