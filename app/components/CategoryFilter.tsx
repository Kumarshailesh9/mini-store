"use client";

type FilterBarProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSort: string;
  onSortChange: (sort: string) => void;
};

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-3">
      {/* Category Filter */}
      <div className="flex items-center gap-2">
        <label
          htmlFor="category"
          className="font-medium text-gray-700 whitespace-nowrap"
        >
          Filter:
        </label>
        <select
          id="category"
          className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All</option>
          <option value="men&apos;s clothing">Men&apos;s Clothing</option>
          <option value="women&apos;s clothing">Women&apos;s Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {/* Sort Dropdown */}
      <div className="flex items-center gap-2">
        <label
          htmlFor="sort"
          className="font-medium text-gray-700 whitespace-nowrap"
        >
          Sort by:
        </label>
        <select
          id="sort"
          className="border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="lth">Price - Low to High</option>
          <option value="htl">Price - High to Low</option>
          <option value="hr">Highest Rated</option>
          <option value="atz">Name - A to Z</option>
          <option value="zta">Name - Z to A</option>
        </select>
      </div>
    </div>
  );
}
