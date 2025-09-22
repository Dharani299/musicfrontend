import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const linkClasses = ({ isActive }) =>
    `block px-4 py-2 rounded hover:bg-gray-700 transition-colors ${
      isActive ? "bg-gray-700 font-semibold" : ""
    }`;

  return (
    <aside className="w-48 bg-gray-800 text-white p-4 h-screen shadow-lg">
      <ul className="space-y-2">
        <li>
          <NavLink to="/" className={linkClasses}>
            🏠 Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/search" className={linkClasses}>
            🔍 Search
          </NavLink>
        </li>
        <li>
          <NavLink to="/library" className={linkClasses}>
            📚 Library
          </NavLink>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;
