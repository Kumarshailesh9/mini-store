type FilterBarProps = {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  selectedSort: string
  onSortChange: (sort: string) => void
}

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange
}: FilterBarProps) {
  return (
    <div className="flex justify-between">
      {/* Category Filter */}
      <div className="flex gap-2 mb-3">
        <p>Filter</p>
        <select
          className="border"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="all">All</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
          <option value="jewelery">Jewelery</option>
          <option value="electronics">Electronics</option>
        </select>
      </div>

      {/* Sort Dropdown */}
      <div className="flex gap-2 mb-3">
        <p>Sort by</p>
        <select
          className="border"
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
  )
}
