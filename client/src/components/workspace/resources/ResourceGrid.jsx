import { Sparkles } from "lucide-react";
import { useState } from "react";
import API from "../../../services/api";
import ResourceCard from "./ResourceCard";

function ResourceGrid({ resources, onRefresh, goal }) {
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAiSuggest = async () => {
    if (!goal?._id) return;
    try {
      setLoadingAi(true);
      await API.post("/ai/suggest-resources", { goalId: goal._id });
      await onRefresh();
    } catch (err) {
      console.error("AI Resource Suggest Error:", err);
      alert(err.response?.data?.message || "Failed to generate AI resources.");
    } finally {
      setLoadingAi(false);
    }
  };

  if (resources.length === 0) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600">
          <Sparkles size={32} />
        </div>

        <h2 className="mt-4 text-xl font-bold text-slate-900">
          No resources found
        </h2>

        <p className="mt-2 text-slate-500 max-w-md mx-auto">
          No resources added yet. Click below to let AI automatically generate tailored documentation, courses, and tutorials for this goal!
        </p>

        {goal?._id && (
          <button
            type="button"
            disabled={loadingAi}
            onClick={handleAiSuggest}
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3.5 font-semibold text-white transition hover:opacity-90 disabled:opacity-50 shadow-md shadow-purple-500/20"
          >
            <Sparkles size={18} className={loadingAi ? "animate-spin" : ""} />
            {loadingAi ? "Generating AI Resources..." : "✨ Auto-Suggest AI Resources"}
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {resources.map((resource) => (
        <ResourceCard
          key={resource._id}
          resource={resource}
          onRefresh={onRefresh}
        />
      ))}
    </section>
  );
}

export default ResourceGrid;