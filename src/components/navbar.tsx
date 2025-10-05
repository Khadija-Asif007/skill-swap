"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-[var(--accent)]">SkillSwap</Link>

        <div className="flex gap-6 items-center">
          <Link href="/" className={`hover:text-[var(--accent)] ${pathname === "/" ? "text-[var(--accent)] font-semibold" : "text-gray-700"}`}>Home</Link>
          <Link href="/offer" className={`hover:text-[var(--accent)] ${pathname === "/offer" ? "text-[var(--accent)] font-semibold" : "text-gray-700"}`}>Offer</Link>
          <Link href="/request" className={`hover:text-[var(--accent)] ${pathname === "/request" ? "text-[var(--accent)] font-semibold" : "text-gray-700"}`}>Request</Link>
          <Link href="/profile" className={`hover:text-[var(--accent)] ${pathname === "/profile" ? "text-[var(--accent)] font-semibold" : "text-gray-700"}`}>Profile</Link>
        </div>
      </div>
    </nav>
  );
}
