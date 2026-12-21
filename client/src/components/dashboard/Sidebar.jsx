import {
  LayoutDashboard,
  Bot,
  FileText,
  Code2,
  User,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../../services/api";

function Sidebar() {
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },
    {
      name: "AI Interview",
      icon: <Bot size={20} />,
      path: "/interview",
    },
    {
      name: "Resume Analyzer",
      icon: <FileText size={20} />,
      path: "/resume",
    },
    {
      name: "Coding Practice",
      icon: <Code2 size={20} />,
      path: "/coding",
    },
    {
      name: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },
  ];

  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      // Call the backend logout API
      await API.post("/auth/logout");
    } catch (error) {
      console.error("Logout API error:", error);
    } finally {
      // Redirect to login even if the API request fails
      setLoggingOut(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-zinc-800 bg-zinc-950">
      {/* Logo */}
      <div className="border-b border-zinc-800 px-8 py-8">
        <h1 className="text-3xl font-black">
          <span className="text-white">Skill</span>
          <span className="bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-400 bg-clip-text text-transparent">
            Zen
          </span>
        </h1>

        <p className="mt-2 text-sm text-zinc-500">
          AI Interview Platform
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-5">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-xl px-4 py-3 transition-all ${
                isActive
                  ? "bg-violet-600 text-white shadow-lg"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="border-t border-zinc-800 p-5">
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut size={20} />
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;