import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}

export default function VlogCategoryFilter({ categories, activeCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="mt-2 px-4">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {categories.map((c) => {
          const isActive = activeCategory === c;
          return (
            <button
              key={c}
              onClick={() => onSelect(c)}
              className={`shrink-0 px-6 py-2 rounded-full text-xs font-bold font-header transition-all duration-200 font-poppins ${isActive
                ? 'bg-[#2D126B] text-white border border-[#2D126B]'
                : 'bg-white text-[#2D126B] border border-[#2D126B]'
                }`}
            >
              {c}
            </button>
          );
        })}
      </div>
    </div>
  );
}
