import { Search } from "lucide-react";
import { useState } from "react";

function ResourceFilter() {

  const [active, setActive] = useState("All");

  const filters = [
    "All",
    "Videos",
    "Practice",
    "Articles",
    "Books",
    "Links",
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div className="relative w-full max-w-md">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            placeholder="Search resources..."
            className="w-full rounded-2xl border border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
          />

        </div>

        <div className="flex flex-wrap gap-3">

          {filters.map((filter) => (

            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`rounded-xl px-5 py-2 font-medium transition ${
                active === filter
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

export default ResourceFilter;