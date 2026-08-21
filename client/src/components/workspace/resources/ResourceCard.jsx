import {
 Play,
  ExternalLink,
  Bookmark,
  Star,
  BookOpen,
  FileText,
  Code2,
  Link2,
} from "lucide-react";

function ResourceCard({ resource }) {
  const icons = {
    Video: <Play size={26} className="text-red-500" />,
    Practice: <Code2 size={26} className="text-green-600" />,
    Article: <FileText size={26} className="text-blue-600" />,
    Book: <BookOpen size={26} className="text-purple-600" />,
    Link: <Link2 size={26} className="text-orange-500" />,
  };

  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Top */}

      <div className="flex items-center justify-between">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">

          {icons[resource.category]}

        </div>

        <button className="rounded-xl p-2 transition hover:bg-slate-100">

          <Bookmark size={20} />

        </button>

      </div>

      {/* Title */}

      <h2 className="mt-6 text-xl font-bold text-slate-900">

        {resource.title}

      </h2>

      <p className="mt-2 text-slate-500">

        {resource.source}

      </p>

      {/* Rating */}

      <div className="mt-5 flex items-center gap-1">

        {[...Array(5)].map((_, i) => (

          <Star
            key={i}
            size={16}
            className={
              i < resource.rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-slate-300"
            }
          />

        ))}

      </div>

      {/* Tags */}

      <div className="mt-6 flex flex-wrap gap-2">

        {resource.tags.map((tag) => (

          <span
            key={tag}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700"
          >
            {tag}
          </span>

        ))}

      </div>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700">

          Open

          <ExternalLink size={18} />

        </button>

        <span className="text-sm text-slate-500">

          {resource.category}

        </span>

      </div>

    </div>
  );
}

export default ResourceCard;