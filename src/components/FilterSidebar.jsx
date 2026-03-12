import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './FilterSidebar.css';

const FilterSection = ({ title, options, selected, onChange, type = 'checkbox' }) => {
    const [isOpen, setIsOpen] = useState(true);

    const handleChange = (value) => {
        if (type === 'checkbox') {
            const newSelected = selected.includes(value)
                ? selected.filter(item => item !== value)
                : [...selected, value];
            onChange(newSelected);
        } else {
            onChange(value);
        }
    };

    return (
        <div className="filter-section">
            <div className="filter-header" onClick={() => setIsOpen(!isOpen)}>
                <h3>{title}</h3>
                {isOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
            </div>
            {isOpen && (
                <div className="filter-options">
                    {options.map((option) => (
                        <label key={option} className="filter-option">
                            <input
                                type={type}
                                value={option}
                                checked={type === 'checkbox' ? selected.includes(option) : selected === option}
                                onChange={() => handleChange(option)}
                            />
                            <span className="checkmark"></span>
                            {option}
                        </label>
                    ))}
                </div>
            )}
        </div>
    );
};

const FilterSidebar = ({ filters, setFilters }) => {

    // Helper to update a specific filter category
    const updateFilter = (category, value) => {
        setFilters(prev => ({ ...prev, [category]: value }));
    };

    // Options mapping based on product data
    const filterOptions = {
        category: ['T-Shirts', 'Shirts', 'Shoes', 'Jackets', 'Pants', 'Accessories'],
        sizes: ['S', 'M', 'L', 'XL', '30', '32', '34', '36', '8', '9', '10', '11'],
        brand: ['Nike', 'Adidas', 'Levis', 'H&M', 'Zara', 'Ray-Ban'],
        color: ['Black', 'White', 'Blue', 'Beige'],
        design: ['Graphic', 'Solid', 'Aviator'],
        fit: ['Slim', 'Regular'],
        sleeve: ['Short', 'Long'],
        neck: ['Round', 'Collared'],
        ratings: ['4', '3', '2', '1'], // implies >=
        offers: ['10% Off', 'No Offer'],
    };

    return (
        <aside className="filter-sidebar">
            <div className="filter-title-row">
                <h2>Filters</h2>
                <button
                    className="clear-filters-btn"
                    onClick={() => setFilters({})}
                >
                    Clear All
                </button>
            </div>

            <FilterSection
                title="Category"
                options={filterOptions.category}
                selected={filters.category || []}
                onChange={(val) => updateFilter('category', val)}
            />

            <FilterSection
                title="Sizes"
                options={filterOptions.sizes}
                selected={filters.sizes || []}
                onChange={(val) => updateFilter('sizes', val)}
            />

            <FilterSection
                title="Brand"
                options={filterOptions.brand}
                selected={filters.brand || []}
                onChange={(val) => updateFilter('brand', val)}
            />

            <FilterSection
                title="Color"
                options={filterOptions.color}
                selected={filters.color || []}
                onChange={(val) => updateFilter('color', val)}
            />

            <FilterSection
                title="Design"
                options={filterOptions.design}
                selected={filters.design || []}
                onChange={(val) => updateFilter('design', val)}
            />

            <FilterSection
                title="Fit"
                options={filterOptions.fit}
                selected={filters.fit || []}
                onChange={(val) => updateFilter('fit', val)}
            />

            <FilterSection
                title="Sleeve"
                options={filterOptions.sleeve}
                selected={filters.sleeve || []}
                onChange={(val) => updateFilter('sleeve', val)}
            />

            <FilterSection
                title="Neck"
                options={filterOptions.neck}
                selected={filters.neck || []}
                onChange={(val) => updateFilter('neck', val)}
            />

            <FilterSection
                title="Ratings"
                options={filterOptions.ratings}
                selected={filters.rating || ''}
                onChange={(val) => updateFilter('rating', val)}
                type="radio"
            />

            <FilterSection
                title="Offers"
                options={filterOptions.offers}
                selected={filters.offers || []}
                onChange={(val) => updateFilter('offers', val)}
            />

        </aside>
    );
};

export default FilterSidebar;
