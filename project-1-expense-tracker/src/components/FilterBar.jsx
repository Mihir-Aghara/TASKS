import React from 'react';
import { Search, X, ArrowUpDown } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '../constants/categories';

const FilterBar = React.memo(function FilterBar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchInputRef,
}) {
  return (
    <div className="filter-panel">
      <div className="filter-top-row">
        <div className="search-field">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            ref={searchInputRef}
            type="text"
            className="search-input"
            placeholder="Search by title or notes... (Press /)"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search expenses"
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="sort-field">
          <ArrowUpDown size={15} className="sort-icon" aria-hidden="true" />
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label="Sort expenses"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="category-pills" role="tablist" aria-label="Filter by category">
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'All'}
          className={`pill ${selectedCategory === 'All' ? 'pill--active' : ''}`}
          onClick={() => onCategoryChange('All')}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat.id}
            className={`pill ${selectedCategory === cat.id ? 'pill--active' : ''}`}
            onClick={() => onCategoryChange(cat.id)}
          >
            <span className="cat-dot" style={{ backgroundColor: cat.color }} />
            {cat.id}
          </button>
        ))}
      </div>
    </div>
  );
});

export default FilterBar;
