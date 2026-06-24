import React from 'react';

const PropertyCard = ({ property, currentUser, onEdit, onDelete }) => {
  const isOwner = currentUser && property.owner && (property.owner._id === currentUser._id || property.owner === currentUser._id);
  
  const defaultPropertyImage = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80';
  const defaultOwnerAvatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150';

  const typeBadgeClass = () => {
    switch (property.propertyType) {
      case 'Apartment': return 'badge-apartment';
      case 'House': return 'badge-house';
      case 'Studio': return 'badge-studio';
      default: return 'badge-apartment';
    }
  };

  return (
    <div className="glass glass-interactive animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <div style={{ position: 'relative', height: '200px', width: '100%', overflow: 'hidden' }}>
        <img 
          src={property.images?.[0] || defaultPropertyImage} 
          alt={property.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          className="property-card-img"
          onError={(e) => { e.target.src = defaultPropertyImage; }}
        />
        <div style={{ position: 'absolute', top: '12px', left: '12px', zIndex: 10 }}>
          <span className={`badge ${typeBadgeClass()}`}>{property.propertyType}</span>
        </div>
        <div style={{ 
          position: 'absolute', 
          bottom: '12px', 
          right: '12px', 
          zIndex: 10,
          background: 'rgba(6, 9, 19, 0.75)',
          backdropFilter: 'blur(8px)',
          padding: '6px 12px',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: '1.1rem',
          fontWeight: 700,
          color: '#ffffff'
        }}>
          {property.price?.toLocaleString()} FCFA
        </div>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--primary)' }}>
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{property.city}, {property.country}</span>
        </div>

        <h3 style={{ fontSize: '1.15rem', marginBottom: '8px', color: '#ffffff', lineClamp: 1, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>
          {property.title}
        </h3>

        <p style={{ fontSize: '0.9rem', marginBottom: '20px', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {property.description}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <img 
              src={property.owner?.avatar || defaultOwnerAvatar} 
              alt={property.owner?.username || 'Owner'} 
              style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', border: '1px solid rgba(255,255,255,0.2)' }}
              onError={(e) => { e.target.src = defaultOwnerAvatar; }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{property.owner?.username || 'Anonymous'}</span>
          </div>

          {isOwner && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                onClick={(e) => { e.stopPropagation(); onEdit(property); }} 
                className="btn btn-secondary" 
                style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}
                title="Edit Property"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
                </svg>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(property._id); }} 
                className="btn btn-danger" 
                style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '8px' }}
                title="Delete Property"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
