import {
  FaHome,
  FaUsers,
  FaFileAlt,
  FaBuilding,
  FaTruck,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/admin",
    },
    {
      name: "Customers",
      icon: <FaUsers />,
      path: "/customer",
    },
    {
      name: "Documents",
      icon: <FaFileAlt />,
      path: "/documents",
    },
    {
      name: "Apartments",
      icon: <FaBuilding />,
      path: "/apartments",
    },
    {
      name: "Vendors",
      icon: <FaTruck />,
      path: "/vendors",
    },
    {
      name: "Reports",
      icon: <FaChartBar />,
      path: "/reports",
    },
    {
      name: "Settings",
      icon: <FaCog />,
      path: "/settings",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col shadow-lg">

      {/* Logo */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-4xl font-bold text-blue-400">
          QuickMove AI
        </h1>

        <p className="text-slate-400 mt-2 text-sm">
          Operations Portal
        </p>
      </div>

      {/* Navigation */}
      <div className="flex-1 mt-5">

        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center gap-4 px-6 py-4 transition-all duration-200
              ${
                location.pathname === item.path
                  ? "bg-blue-600"
                  : "hover:bg-slate-800"
              }`}
          >
            <span className="text-lg">{item.icon}</span>

            <span className="text-lg">{item.name}</span>
          </Link>
        ))}

      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-4 px-6 py-5 bg-red-600 hover:bg-red-700 transition"
      >
        <FaSignOutAlt />

        <span>Logout</span>
      </button>

    </div>
  );
}

export default Sidebar;