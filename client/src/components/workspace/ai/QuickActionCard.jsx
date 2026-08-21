function QuickActionCard({ icon: Icon, title, description }) {
  return (
    <button className="bg-white border border-slate-200 rounded-2xl p-5 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
      <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
        <Icon className="text-blue-600" size={22} />
      </div>

      <h3 className="mt-4 font-semibold text-slate-800">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </button>
  );
}

export default QuickActionCard;