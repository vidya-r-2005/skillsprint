import { Search } from "lucide-react";

function TaskFilters({
  search,
  setSearch,
  activeFilter,
  setActiveFilter,
}) {
  const filters = [
    "All",
    "Today",
    "Upcoming",
    "Completed",
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        {/* Search */}

        <div className="relative w-full max-w-md">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />
        </div>

        {/* Filters */}

        <div className="flex gap-3 flex-wrap">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-xl px-5 py-2 font-medium transition ${
                activeFilter === filter
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default TaskFilters;