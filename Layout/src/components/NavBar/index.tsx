import { useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
    { path: "/products", label: "Products" },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 flex h-16 items-center justify-between">
        <h1 className="text-lg font-semibold text-blue-600">MyApp</h1>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <span className="material-icons">menu</span>
        </button>

        <nav className="hidden md:flex space-x-6">
          {links.map((l) => (
            <NavLink key={l.path} to={l.path} className="hover:text-blue-600">
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          {links.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              className="block hover:bg-gray-100 rounded px-2 py-2"
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
