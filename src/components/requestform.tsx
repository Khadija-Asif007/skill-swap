"use client";
import { useState } from "react";

export default function RequestForm() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Requested: ${title}`);
    setTitle("");
    setDetails("");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto card p-6">
      <h2 className="text-xl font-semibold mb-4">Request a skill</h2>

      <label className="block mb-2 text-sm">What do you want to learn?</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full mb-3 p-3 rounded border" placeholder="e.g., Basics of Node.js" />

      <label className="block mb-2 text-sm">Details / Preferences</label>
      <textarea value={details} onChange={(e) => setDetails(e.target.value)} className="w-full mb-4 p-3 rounded border" rows={4} placeholder="e.g., weeknights, Urdu language ok" />

      <button type="submit" className="px-5 py-2 bg-[var(--accent)] text-white rounded">Publish Request</button>
    </form>
  );
}
