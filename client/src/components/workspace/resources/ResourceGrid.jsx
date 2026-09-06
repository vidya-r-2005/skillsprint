import ResourceCard from "./ResourceCard";

function ResourceGrid({ resources, onRefresh }) {
  if (resources.length === 0) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          No resources found
        </h2>

        <p className="mt-2 text-slate-500">
          Add a learning resource for this goal to get started.
        </p>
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