import { useState } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded hover:bg-gray-700 transition-colors ${
      isActive ? "bg-gray-700 font-semibold" : ""
    }`;

  return (
    <aside
      className={`bg-gray-800 text-white h-screen shadow-lg transition-all duration-300 ${
        collapsed ? "w-20" : "w-48"
      }`}
    >
      {/* Toggle Button */}
      <div className="flex justify-end p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-white hover:text-gray-300"
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      <ul className="space-y-2 mt-4">
        <li>
          <NavLink to="/" className={linkClasses} title="Home">
            🏠 {!collapsed && "Home"}
          </NavLink>
        </li>
        <li>
          <NavLink to="/search" className={linkClasses} title="Search">
            🔍 {!collapsed && "Search"}
          </NavLink>
        </li>
        <li>
          <NavLink to="/library" className={linkClasses} title="Library">
            📚 {!collapsed && "Library"}
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
