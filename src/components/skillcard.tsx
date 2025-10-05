"use client";
import Image from "next/image";

interface Props {
  title: string;
  description: string;
  tags?: string[];
  avatar?: string;
}

export default function SkillCard({ title, description, tags = [], avatar }: Props) {
  return (
    <div className="card p-4">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
          {avatar ? (
            <Image src={avatar} alt={title} width={64} height={64} className="object-cover" />
          ) : (
            <div className="text-gray-400">🎓</div>
          )}
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
          <div className="mt-3 flex gap-2 flex-wrap">
            {tags.map((t) => (
              <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-700">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
