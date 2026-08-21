import RoadmapHeader from "./roadmap/RoadmapHeader";
import RoadmapTimeline from "./roadmap/RoadmapTimeline";

function RoadmapTab({ goal }) {
  return (
    <div className="space-y-6">
      <RoadmapHeader goal={goal} />
      <RoadmapTimeline goal={goal} />
    </div>
  );
}

export default RoadmapTab;