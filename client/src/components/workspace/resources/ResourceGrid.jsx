import ResourceCard from "./ResourceCard";

function ResourceGrid() {

  const resources = [
    {
      id: 1,
      title: "NeetCode",
      source: "YouTube Channel",
      category: "Video",
      rating: 5,
      tags: ["Arrays", "Binary Search", "Graphs"],
    },
    {
      id: 2,
      title: "Take U Forward",
      source: "YouTube Playlist",
      category: "Video",
      rating: 5,
      tags: ["DP", "Trees", "Greedy"],
    },
    {
      id: 3,
      title: "LeetCode",
      source: "Practice Platform",
      category: "Practice",
      rating: 5,
      tags: ["Problems", "Contests"],
    },
    {
      id: 4,
      title: "GeeksforGeeks",
      source: "Articles & Practice",
      category: "Article",
      rating: 4,
      tags: ["DSA", "Interview"],
    },
    {
      id: 5,
      title: "Introduction to Algorithms",
      source: "Book",
      category: "Book",
      rating: 5,
      tags: ["Reference", "Algorithms"],
    },
    {
      id: 6,
      title: "CP Algorithms",
      source: "Website",
      category: "Link",
      rating: 5,
      tags: ["Competitive Programming"],
    },
  ];

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

      {resources.map((resource) => (

        <ResourceCard
          key={resource.id}
          resource={resource}
        />

      ))}

    </section>
  );
}

export default ResourceGrid;