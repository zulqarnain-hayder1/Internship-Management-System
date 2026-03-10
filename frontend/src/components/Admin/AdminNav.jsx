import { NavLink } from "react-router-dom";

const AdminNav = () => {
  const activeClass = "text-indigo-600 font-semibold";
  const inactiveClass = "text-gray-700 hover:text-indigo-600";

  return (
    <aside className="w-64 bg-white shadow-md p-6 flex flex-col h-screen">
      <h2 className="text-2xl font-bold mb-8 text-indigo-600">Admin Dashboard</h2>
      <nav className="flex flex-col space-y-4">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Home
        </NavLink>

        <NavLink
          to="/admin/add-task"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Upload Task
        </NavLink>

        <NavLink
          to="/admin/add-intern"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Add Intern
        </NavLink>

        <NavLink
          to="/admin/profile"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Profile
        </NavLink>
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Logout
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminNav;