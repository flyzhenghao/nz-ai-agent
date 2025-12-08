import React from 'react';

const PropertyCard = ({ property, onClick }) => {
    return (
        <div
            onClick={onClick}
            className="animate-fade-in"
            style={{
                background: 'white',
                borderRadius: '1rem',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
                border: '1px solid #e2e8f0',
                marginBottom: '1rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
            <div style={{ position: 'relative', height: '200px', background: '#cbd5e1' }}>
                <img
                    src={property.image}
                    alt={property.address}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    background: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '1rem',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                }}>
                    {property.price}
                </div>
                {property.status === 'Off-Market' && (
                    <div style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: '#f59e0b',
                        color: 'white',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '1rem',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                    }}>
                        Off-Market
                    </div>
                )}
            </div>

            <div style={{ padding: '1rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    {property.address}
                </h3>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <span>🛏 {property.bedrooms}</span>
                    <span>🚿 {property.bathrooms}</span>
                    <span>🚗 {property.carparks}</span>
                    <span>qm {property.landArea}m²</span>
                </div>
            </div>
        </div>
    );
};

export default PropertyCard;
