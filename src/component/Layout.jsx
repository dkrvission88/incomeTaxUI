import { Outlet, Link } from "react-router-dom";
import "./layout.css";

export default function Layout() {
  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2 className="logo">🎉 Admin</h2>

        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/employee">Add Employee</Link>
        <Link to="/admin/quote">Add Quote</Link>
        <Link to="/admin/festival">Add Festival</Link>

      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <Outlet />
      </div>

    </div>
  );
}