import SkillCard from "../components/skillcard";
import Image from "next/image";

const sampleOffers = [
  { title: "UI Design Basics", description: "Learn Figma & wireframing", tags: ["design","figma"], avatar: "" },
  { title: "Node.js Intro", description: "Backend fundamentals", tags: ["node","js"], avatar: "" },
  { title: "Photoshop Quickstart", description: "Photo edits & retouch", tags: ["photoshop"], avatar: "" },
];

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <div className="rounded-xl overflow-hidden relative mb-8">
        <Image src="/hero.jpg" alt="hero" width={1600} height={400} className="object-cover w-full h-64" />
        <div className="absolute inset-0 flex flex-col items-start justify-center p-8">
          <h1 className="text-4xl font-bold text-white">SkillSwap — Teach what you know, learn what you don’t</h1>
          <p className="text-white/90 mt-2 max-w-md">A peer-driven micro-learning marketplace — post offers, request lessons, and connect.</p>
        </div>
      </div>

      <h2 className="text-2xl font-semibold mb-4">Latest Offers</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sampleOffers.map((s, i) => (
          <SkillCard key={i} title={s.title} description={s.description} tags={s.tags} avatar={s.avatar} />
        ))}
      </div>
    </section>
  );
}
