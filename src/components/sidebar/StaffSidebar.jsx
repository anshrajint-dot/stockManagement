import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function StaffSidebar() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive ? "staff-link active" : "staff-link";

  return (
    <>
      {/* Mobile Toggle */}
      <button className="staff-sidebar-toggle" onClick={() => setOpen(true)}>
        ☰
      </button>

      {/* Overlay */}
      {open && <div className="staff-overlay" onClick={() => setOpen(false)} />}

      <aside className={`staff-sidebar ${open ? "open" : ""}`}>
        <div className="staff-sidebar-header">
          <h3>Staff Panel</h3>
          <button className="staff-close" onClick={() => setOpen(false)}>✕</button>
        </div>

        <nav className="staff-menu">
          <NavLink
            to="/staff"
            end
            className={navClass}
            onClick={() => setOpen(false)}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/staff/sales"
            className={navClass}
            onClick={() => setOpen(false)}
          >
            Sales Entry
          </NavLink>

          <NavLink
            to="/staff/stock"
            className={navClass}
            onClick={() => setOpen(false)}
          >
            Stock View
          </NavLink>

          <NavLink
            to="/login"
            className="staff-link logout"
          >
            Logout
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
