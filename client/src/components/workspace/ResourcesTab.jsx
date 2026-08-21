import ResourceHeader from "./resources/ResourceHeader";
import ResourceFilter from "./resources/ResourceFilter";
import ResourceGrid from "./resources/ResourceGrid";

function ResourcesTab() {
  return (
    <div className="space-y-6">

      <ResourceHeader />

      <ResourceFilter />

      <ResourceGrid />

    </div>
  );
}

export default ResourcesTab;