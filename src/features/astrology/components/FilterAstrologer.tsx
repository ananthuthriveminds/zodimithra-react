import React, { useState } from "react";
import { X } from "lucide-react";
import { filterData } from "./FilterData";
import type { FilterCategory } from "./FilterData";

type SelectedFilters = {
  [key in FilterCategory]?: string[];
};

interface FilterAstrologerProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (filters: SelectedFilters) => void;
}

const categories: {
  id: FilterCategory;
  label: string;
}[] = [
  { id: "sortBy", label: "Sort By" },
  { id: "skill", label: "Skill" },
  { id: "language", label: "Language" },
  { id: "gender", label: "Gender" },
  { id: "country", label: "Country" },
  { id: "topAstrologers", label: "Top Astrologers" },
];

const FilterAstrologer: React.FC<FilterAstrologerProps> = ({
  isOpen,
  onClose,
  onApply,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<FilterCategory>("sortBy");

  const [selectedFilters, setSelectedFilters] =
    useState<SelectedFilters>({});

  const toggleOption = (
    category: FilterCategory,
    option: string
  ) => {
    setSelectedFilters((prev) => {
      const current = prev[category] || [];

      const exists = current.includes(option);

      return {
        ...prev,
        [category]: exists
          ? current.filter((item) => item !== option)
          : [...current, option],
      };
    });
  };

  const resetFilters = () => {
    setSelectedFilters({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end">
      <div className="w-full h-[85vh] bg-white rounded-t-3xl overflow-hidden">

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <h2 className="text-lg font-semibold">
            Sort & Filter
          </h2>

          <button onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="flex h-[calc(75vh-130px)]">

          {/* Left Menu */}
          <div className="w-1/3 border-r overflow-y-auto">
            {categories.map((item) => (
              <button
                key={item.id}
                onClick={() =>
                  setActiveCategory(item.id)
                }
                className={`w-full px-4 py-4 text-left text-sm transition-all
                ${
                  activeCategory === item.id
                    ? "bg-white text-black border-l-5 border-solid border-[#D1197E] font-medium"
                    : "text-gray-600 bg-[#D9D9D9] border-l-5 border-solid border-[#D9D9D9]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Options */}
          <div className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              {filterData[activeCategory].map(
                (option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={
                        selectedFilters[
                          activeCategory
                        ]?.includes(option) ?? false
                      }
                      onChange={() =>
                        toggleOption(
                          activeCategory,
                          option
                        )
                      }
                      className="w-5 h-5 rounded border-gray-300 text-pink-600 focus:ring-pink-500"
                    />

                    <span className="text-sm text-gray-700">
                      {option}
                    </span>
                  </label>
                )
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t p-4 flex gap-3">
          <button
            onClick={resetFilters}
            className="flex-1 h-12 border rounded-xl font-medium"
          >
            Reset
          </button>

          <button
            onClick={() => onApply(selectedFilters)}
            className="flex-1 h-12 rounded-xl bg-pink-600 text-white font-medium"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterAstrologer;