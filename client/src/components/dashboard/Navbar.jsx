import { Bell, Search, Zap } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between rounded-[28px] border border-white bg-white px-6 py-4 shadow-sm">

      {/* Logo */}
      <div className="flex items-center gap-4">

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md">
          <Zap size={22} />
        </div>

        <div>
          <p className="text-sm text-slate-500 font-medium">
            SkillSprint
          </p>

          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard
          </h1>
        </div>

      </div>

      {/* Search */}

      <div className="hidden lg:flex items-center flex-1 max-w-md mx-8">

        <div className="flex items-center w-full rounded-2xl bg-slate-100 px-4 py-3">

          <Search
            size={18}
            className="text-slate-400"
          />

          <input
            type="text"
            placeholder="Search goals..."
            className="ml-3 w-full bg-transparent outline-none placeholder:text-slate-400"
          />

        </div>

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-4">

        <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 hover:bg-slate-50 transition">

          <Bell size={20} />

        </button>

        {/* Avatar */}

        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white font-bold text-lg">

          V

        </div>

      </div>

    </nav>
  );
}

export default Navbar;