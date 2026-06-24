import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';

const Home = () => {
  const { user } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    city: '',
    propertyType: 'All',
    minPrice: '',
    maxPrice: '',
  });

  // State for delete action
  const [deleteError, setDeleteError] = useState('');

  const fetchProperties = async (currentFilters) => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (currentFilters.city) params.city = currentFilters.city;
      if (currentFilters.propertyType && currentFilters.propertyType !== 'All') {
        params.propertyType = currentFilters.propertyType;
      }
      if (currentFilters.minPrice) params.minPrice = currentFilters.minPrice;
      if (currentFilters.maxPrice) params.maxPrice = currentFilters.maxPrice;

      const { data } = await api.get('/properties', { params });
      setProperties(data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Could not load properties. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties(filters);
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchProperties(newFilters);
  };

  const handlePropertyDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this property listing permanently?')) {
      return;
    }
    try {
      await api.delete(`/properties/${id}`);
      setProperties(properties.filter(p => p._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
      setDeleteError(err.response?.data?.message || 'Failed to delete listing.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px' }}>
      <header style={{ marginTop: '40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
          Find Your <span style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ideal Space</span>
        </h1>
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem' }}>
          Explore the finest selection of houses, apartments, and studio rentals. Filter by location and budget to find your next home.
        </p>
      </header>

      {deleteError && (
        <div className="alert alert-error" style={{ marginTop: '20px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {deleteError}
        </div>
      )}

      <div className="feed-layout">
        <aside>
          <FilterSidebar onFilter={handleFilterChange} />
        </aside>

        <main style={{ minWidth: 0 }}>
          {loading ? (
            <div className="spinner-container" style={{ minHeight: '40vh' }}>
              <div className="spinner"></div>
              <p>Scanning PropSpace marketplace...</p>
            </div>
          ) : error ? (
            <div className="alert alert-error">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              {error}
            </div>
          ) : properties.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state-icon">🔍</span>
              <h3>No Properties Found</h3>
              <p>We couldn't find any listings matching your search queries. Try expanding your filters or exploring a different city.</p>
            </div>
          ) : (
            <div className="property-grid">
              {properties.map((property) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  currentUser={user}
                  onEdit={() => window.location.href = '/dashboard?edit=' + property._id}
                  onDelete={handlePropertyDelete}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Home;
