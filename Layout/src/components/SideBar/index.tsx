import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <aside className="hidden md:block w-56 bg-white border-r p-4 space-y-2">
      <NavLink to="/dashboard" className="block hover:bg-gray-100 rounded px-3 py-2">
        Dashboard
      </NavLink>
      <NavLink to="/settings" className="block hover:bg-gray-100 rounded px-3 py-2">
        Settings
      </NavLink>
    </aside>
  );
};

export default Sidebar;
