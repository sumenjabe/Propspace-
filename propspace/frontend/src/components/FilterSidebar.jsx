import React, { useState } from 'react';

const FilterSidebar = ({ onFilter }) => {
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleApply = (e) => {
    e.preventDefault();
    onFilter({
      city,
      propertyType,
      minPrice: minPrice !== '' ? Number(minPrice) : '',
      maxPrice: maxPrice !== '' ? Number(maxPrice) : '',
    });
  };

  const handleClear = () => {
    setCity('');
    setPropertyType('All');
    setMinPrice('');
    setMaxPrice('');
    onFilter({
      city: '',
      propertyType: 'All',
      minPrice: '',
      maxPrice: '',
    });
  };

  return (
    <div className="glass" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#ffffff' }}>Search Filters</h3>
      </div>

      <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="label">City Location</label>
          <input 
            type="text" 
            className="input" 
            placeholder="e.g. San Francisco" 
            value={city} 
            onChange={(e) => setCity(e.target.value)}
          />
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="label">Property Type</label>
          <select 
            className="select" 
            value={propertyType} 
            onChange={(e) => setPropertyType(e.target.value)}
          >
            <option value="All">All Types</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Studio">Studio</option>
          </select>
        </div>

        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="label">Price Range (FCFA)</label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input 
              type="number" 
              className="input" 
              placeholder="Min" 
              value={minPrice} 
              onChange={(e) => setMinPrice(e.target.value)}
              min="0"
            />
            <span style={{ color: 'var(--text-muted)' }}>-</span>
            <input 
              type="number" 
              className="input" 
              placeholder="Max" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Apply Filters
          </button>
          <button type="button" onClick={handleClear} className="btn btn-secondary" style={{ width: '100%' }}>
            Clear All
          </button>
        </div>
      </form>
    </div>
  );
};

export default FilterSidebar;
