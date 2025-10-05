"use client";
import { useState } from "react";

export default function OfferForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For starter: just alert. Replace with API / state as needed.
    alert(`Offered: ${title}\nTags: ${tags}`);
    setTitle("");
    setDescription("");
    setTags("");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto card p-6">
      <h2 className="text-xl font-semibold mb-4">Offer a skill</h2>

      <label className="block mb-2 text-sm">Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full mb-3 p-3 rounded border" placeholder="e.g., Intro to UI Design" />

      <label className="block mb-2 text-sm">Short description</label>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full mb-3 p-3 rounded border" rows={4} placeholder="What you'll teach..." />

      <label className="block mb-2 text-sm">Tags (comma separated)</label>
      <input value={tags} onChange={(e) => setTags(e.target.value)} className="w-full mb-4 p-3 rounded border" placeholder="design, figma, ux" />

      <button type="submit" className="px-5 py-2 bg-[var(--accent)] text-white rounded">Publish Offer</button>
    </form>
  );
}
