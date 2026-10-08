import { useEffect, useState } from "react";
import API from "../../services/api";

import ResourceHeader from "./resources/ResourceHeader";
import ResourceFilter from "./resources/ResourceFilter";
import ResourceGrid from "./resources/ResourceGrid";

function ResourcesTab({ goal }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const fetchResources = async () => {
    if (!goal?._id) {
      setError("Goal ID is missing.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const res = await API.get(
        `/resources/goal/${goal._id}`
      );

      setResources(res.data.resources || []);
    } catch (error) {
      console.error("Failed to fetch resources:", error);

      setError(
        error.response?.data?.message ||
        error.message ||
        "Failed to load resources."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResources();
  }, [goal?._id]);

  const filteredResources = resources.filter((resource) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      resource.title
        ?.toLowerCase()
        .includes(searchText) ||
      resource.description
        ?.toLowerCase()
        .includes(searchText);

    if (!matchesSearch) return false;

    if (activeFilter === "All") return true;

    if (activeFilter === "Videos") {
      return resource.type === "Video";
    }

    if (activeFilter === "Courses") {
      return resource.type === "Course";
    }

    if (activeFilter === "Articles") {
      return resource.type === "Article";
    }

    if (activeFilter === "Documentation") {
      return resource.type === "Documentation";
    }

    if (activeFilter === "Books") {
      return resource.type === "Book";
    }

    if (activeFilter === "Practice") {
      return resource.type === "Practice";
    }

    if (activeFilter === "Other") {
      return resource.type === "Other";
    }

    return true;
  });

  return (
    <div className="space-y-6">

      <ResourceHeader
        goal={goal}
        onRefresh={fetchResources}
      />

      <ResourceFilter
        search={search}
        setSearch={setSearch}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {loading && (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500">
          Loading resources...
        </div>
      )}

      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && (
        <ResourceGrid
          resources={filteredResources}
          onRefresh={fetchResources}
          goal={goal}
        />
      )}

    </div>
  );
}

export default ResourcesTab;