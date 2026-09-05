import { useState } from "react";

import RoadmapHeader from "./roadmap/RoadmapHeader";
import RoadmapTimeline from "./roadmap/RoadmapTimeline";

function RoadmapTab({ goal }) {
  const [showMilestoneForm, setShowMilestoneForm] = useState(false);

  return (
    <div className="space-y-6">

      <RoadmapHeader
        goal={goal}
        onAddMilestone={() => setShowMilestoneForm(true)}
      />

      <RoadmapTimeline
        goal={goal}
        showMilestoneForm={showMilestoneForm}
        setShowMilestoneForm={setShowMilestoneForm}
      />

    </div>
  );
}

export default RoadmapTab;