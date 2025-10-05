import SkillCard from "../../components/skillcard";

const myOffers = [
  { title: "Intro to React", description: "Start building components", tags: ["react","frontend"], avatar: "" },
  { title: "Basic UI Design", description: "Layout & color basics", tags: ["design"], avatar: "" },
];

export default function ProfilePage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-4">My Profile</h1>
      <p className="text-gray-600 mb-6">Your active offers & requests.</p>

      <h2 className="text-xl font-semibold mb-4">My Offers</h2>
      <div className="grid gap-4">
        {myOffers.map((o, i) => (
          <SkillCard key={i} title={o.title} description={o.description} tags={o.tags} avatar={o.avatar} />
        ))}
      </div>
    </section>
  );
}
