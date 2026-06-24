import React, { useState, useEffect, useContext, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import PropertyCard from '../components/PropertyCard';

/* ─── helper: read a File as base64 data URL ─── */
const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  /* Modal & Form States */
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  /* Form Fields */
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');

  /* Image upload state: array of base64 strings or existing URLs */
  const [imagePreviews, setImagePreviews] = useState([]); // display previews
  const [imageData, setImageData] = useState([]);          // actual base64/url values sent to API
  const fileInputRef = useRef(null);

  /* ── fetch ── */
  const fetchMyProperties = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/properties/my-listings');
      setProperties(data);
    } catch (err) {
      console.error(err);
      setError('Could not load your listings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchMyProperties(); }, []);

  /* Sync editing item from URL query params (?edit=ID) */
  useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId && properties.length > 0) {
      const match = properties.find(p => p._id === editId);
      if (match) handleOpenEdit(match);
    }
  }, [searchParams, properties]);

  /* ── open modals ── */
  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPrice('');
    setCity('');
    setCountry('');
    setPropertyType('Apartment');
    setImagePreviews([]);
    setImageData([]);
    setFormError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleOpenCreate = () => {
    setEditingId(null);
    resetForm();
    setModalOpen(true);
  };

  const handleOpenEdit = (property) => {
    setEditingId(property._id);
    setTitle(property.title);
    setDescription(property.description);
    setPrice(property.price);
    setCity(property.city);
    setCountry(property.country);
    setPropertyType(property.propertyType);
    // show existing images as previews
    const existing = property.images || [];
    setImagePreviews(existing);
    setImageData(existing);
    setFormError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingId(null);
    setSearchParams({});
  };

  /* ── image file picker ── */
  const handleImageFiles = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const base64List = await Promise.all(files.map(toBase64));
    setImagePreviews(prev => [...prev, ...base64List]);
    setImageData(prev => [...prev, ...base64List]);
  };

  const removeImage = (index) => {
    setImagePreviews(prev => prev.filter((_, i) => i !== index));
    setImageData(prev => prev.filter((_, i) => i !== index));
  };

  /* ── submit ── */
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!title.trim() || !description.trim() || !price || !city.trim() || !country.trim() || !propertyType) {
      setFormError('Please fill in all required fields.');
      return;
    }
    if (isNaN(price) || Number(price) <= 0) {
      setFormError('Price must be a valid positive number.');
      return;
    }

    const payload = {
      title,
      description,
      price: Number(price),
      city,
      country,
      propertyType,
      images: imageData,
    };

    setFormLoading(true);
    try {
      if (editingId) {
        const { data } = await api.put(`/properties/${editingId}`, payload);
        setProperties(properties.map(p => p._id === editingId ? data : p));
      } else {
        const { data } = await api.post('/properties', payload);
        setProperties([data, ...properties]);
      }
      handleCloseModal();
    } catch (err) {
      console.error(err);
      setFormError(err.response?.data?.message || 'Operation failed. Please verify inputs.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this listing permanently?')) return;
    try {
      await api.delete(`/properties/${id}`);
      setProperties(properties.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete listing.');
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '40px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>My Property Listings</h1>
          <p>Manage your real estate portfolio on PropSpace</p>
        </div>
        <button onClick={handleOpenCreate} className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add Property
        </button>
      </div>

      {error && (
        <div className="alert alert-error" style={{ marginTop: '20px' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      {loading ? (
        <div className="spinner-container" style={{ minHeight: '40vh' }}>
          <div className="spinner"></div>
          <p>Retrieving your properties...</p>
        </div>
      ) : properties.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">🏢</span>
          <h3>No Listings Yet</h3>
          <p>You haven't listed any property portfolios. Click "Add Property" to create your first listing.</p>
          <button onClick={handleOpenCreate} className="btn btn-primary" style={{ marginTop: '8px' }}>
            List a Property
          </button>
        </div>
      ) : (
        <div className="property-grid" style={{ marginTop: '30px' }}>
          {properties.map(property => (
            <PropertyCard
              key={property._id}
              property={property}
              currentUser={user}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* ─── Modal Popup for Create / Edit ─── */}
      {modalOpen && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '12px' }}>
              <h2 style={{ fontSize: '1.4rem' }}>{editingId ? 'Edit Property Details' : 'List New Property'}</h2>
              <button onClick={handleCloseModal} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {formError && (
              <div className="alert alert-error" style={{ marginBottom: '16px' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                {formError}
              </div>
            )}

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Title */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="label">Property Title *</label>
                <input type="text" className="input" placeholder="e.g. Modern Sunset Condo"
                  value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>

              {/* Description */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="label">Description *</label>
                <textarea className="textarea" placeholder="Provide details about size, amenities, lease details..."
                  value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>

              {/* Price + Type */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label">Price (FCFA) *</label>
                  <input type="number" className="input" placeholder="e.g. 500000"
                    value={price} onChange={(e) => setPrice(e.target.value)} min="1" required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label">Property Type *</label>
                  <select className="select" value={propertyType} onChange={(e) => setPropertyType(e.target.value)} required>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Studio">Studio</option>
                  </select>
                </div>
              </div>

              {/* City + Country */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label">City *</label>
                  <input type="text" className="input" placeholder="e.g. Yaoundé"
                    value={city} onChange={(e) => setCity(e.target.value)} required />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="label">Country *</label>
                  <input type="text" className="input" placeholder="e.g. Cameroon"
                    value={country} onChange={(e) => setCountry(e.target.value)} required />
                </div>
              </div>

              {/* ── Image Upload ── */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="label">Property Images</label>

                {/* Drop-zone style upload button */}
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    border: '2px dashed rgba(99,102,241,0.4)',
                    borderRadius: '12px',
                    padding: '20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s, background 0.2s',
                    background: 'rgba(99,102,241,0.04)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.8)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)'}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="1.5" style={{ marginBottom: '8px' }}>
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
                    Click to select images
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.78rem', marginTop: '4px' }}>
                    JPG, PNG, WEBP — up to 5 files
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  style={{ display: 'none' }}
                  onChange={handleImageFiles}
                />

                {/* Image Thumbnails Preview */}
                {imagePreviews.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
                    {imagePreviews.map((src, idx) => (
                      <div key={idx} style={{ position: 'relative', width: '80px', height: '80px' }}>
                        <img
                          src={src}
                          alt={`preview-${idx}`}
                          style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          style={{
                            position: 'absolute', top: '-6px', right: '-6px',
                            width: '20px', height: '20px', borderRadius: '50%',
                            background: 'var(--accent-danger)', border: 'none',
                            color: '#fff', cursor: 'pointer', fontSize: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            lineHeight: 1,
                          }}
                          title="Remove image"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button type="button" onClick={handleCloseModal} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={formLoading}>
                  {formLoading
                    ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }}></div>
                    : (editingId ? 'Save Changes' : 'Publish Listing')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
