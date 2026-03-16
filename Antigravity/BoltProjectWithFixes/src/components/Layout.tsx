import { NavLink, Outlet } from 'react-router-dom';
import '../index.css';

export default function Layout() {
  return (
    <div className="layout-container">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>My App</h2>
        </div>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/example1" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Example 1
            </NavLink>
          </li>
          <li>
            <NavLink to="/example2" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
              Example 2
            </NavLink>
          </li>
        </ul>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
