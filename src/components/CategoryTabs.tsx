"use client";

import type { Category } from "@/types/units";
import { CATEGORIES } from "@/lib/units";

type Props = {
  selected: Category;
  onSelect: (category: Category) => void;
};

export function CategoryTabs({ selected, onSelect }: Props) {
  return (
    <div className="flex gap-2 rounded-lg bg-black/5 p-1 dark:bg-white/10">
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
            selected === category.id
              ? "bg-background text-foreground shadow"
              : "text-black/60 hover:text-foreground dark:text-white/60"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
