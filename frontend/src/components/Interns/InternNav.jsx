import { NavLink } from "react-router-dom";

const InternNav = () => {
  const activeClass = "text-indigo-600 font-semibold";
  const inactiveClass = "text-gray-700 hover:text-indigo-600";

  return (
    <>    <aside className="w-64 bg-white shadow-md p-6 flex flex-col h-screen">
      <h2 className="text-2xl font-bold mb-8 text-indigo-600">Admin Dashboard</h2>
      <nav className="flex flex-col space-y-4">
        <NavLink
          to="/intern"
          end
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Home
        </NavLink>

        <NavLink
          to="/intern/get-tasks"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          View Task
        </NavLink>

        <NavLink
          to="/intern/courses"
          className={({ isActive }) => (isActive ? activeClass : inactiveClass)}
        >
          Courses
        </NavLink>

        <NavLink
          to="/intern/profile"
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


    </>
  );
};

export default InternNav;