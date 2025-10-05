export default function Footer() {
  return (
    <footer className="bg-white mt-8 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} SkillSwap — Teach. Learn. Grow.
      </div>
    </footer>
  );
}
