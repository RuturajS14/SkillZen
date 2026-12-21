import { Bell, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user } = useAuth();

  return (
    <header className="flex h-20 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-8">
      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Welcome back,
          <span className="ml-2 bg-gradient-to-r from-violet-500 to-pink-500 bg-clip-text text-transparent">
            {user?.fullName}
          </span>
          👋
        </h1>

        <p className="mt-1 text-sm text-zinc-500">
          Continue your interview preparation today.
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="flex items-center rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2">
          <Search size={18} className="text-zinc-500" />

          <input
            type="text"
            placeholder="Search..."
            className="ml-3 w-56 bg-transparent text-white placeholder:text-zinc-500 outline-none"
          />
        </div>

        {/* Notification */}
        <button className="rounded-xl border border-zinc-700 bg-zinc-900 p-3 transition hover:border-violet-500">
          <Bell size={20} className="text-white" />
        </button>

        {/* Avatar */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-pink-500 text-lg font-bold text-white">
          {user?.fullName?.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}

export default Topbar;