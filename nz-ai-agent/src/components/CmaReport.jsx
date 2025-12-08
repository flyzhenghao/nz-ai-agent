import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const CmaReport = ({ report, onDownload }) => {
    const { t } = useLanguage();

    if (!report) return null;

    return (
        <div className="animate-fade-in" style={{
            background: 'white',
            borderRadius: '1rem',
            padding: '1.5rem',
            boxShadow: 'var(--shadow-lg)',
            marginBottom: '1rem',
            border: '1px solid #e2e8f0'
        }}>
            {/* Header */}
            <div style={{ borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                    {t('cma.title')}
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>{report.address}</p>
            </div>

            {/* 1. Overview & Valuations */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>{t('cma.valuation_overview')}</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
                    <ValuationCard source="Capital Value (CV)" value={report.valuations.cv} color="#3b82f6" />
                    <ValuationCard source="Homes.co.nz" value={report.valuations.homes} color="#f59e0b" />
                    <ValuationCard source="OneRoof" value={report.valuations.oneroof} color="#10b981" />
                    <ValuationCard source="AI Estimate" value={report.valuations.ai} color="#8b5cf6" isPrimary />
                </div>
            </div>

            {/* 2. Sold Nearby */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>{t('cma.sold_nearby')}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {report.soldNearby.map((prop, idx) => (
                        <ComparableCard key={idx} property={prop} type="sold" />
                    ))}
                </div>
            </div>

            {/* 3. Active Listings */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>{t('cma.active_listings')}</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {report.activeListings.map((prop, idx) => (
                        <ComparableCard key={idx} property={prop} type="active" />
                    ))}
                </div>
            </div>

            {/* 4. Market Stats */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>{t('cma.market_stats')}</h4>
                <div style={{ background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem' }}>
                    <p><strong>{t('cma.avg_days')}:</strong> {report.stats.avgDays}</p>
                    <p><strong>{t('cma.clearance_rate')}:</strong> {report.stats.clearanceRate}</p>
                    <p><strong>{t('cma.price_trend')}:</strong> {report.stats.trend}</p>
                </div>
            </div>

            {/* 5. Insights */}
            <div style={{ marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>{t('cma.insights')}</h4>
                <div style={{ background: '#f0f9ff', padding: '1rem', borderRadius: '0.5rem', borderLeft: '4px solid #0ea5e9' }}>
                    <p>{report.insights}</p>
                </div>
            </div>

            {/* Download Button */}
            <button
                onClick={onDownload}
                className="btn btn-primary"
                style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
            >
                <span>📥</span> {t('cma.download_pdf')}
            </button>
        </div>
    );
};

const ValuationCard = ({ source, value, color, isPrimary }) => (
    <div style={{
        padding: '1rem',
        borderRadius: '0.5rem',
        background: isPrimary ? `${color}10` : '#f8fafc',
        border: `1px solid ${isPrimary ? color : '#e2e8f0'}`,
        textAlign: 'center'
    }}>
        <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.25rem' }}>{source}</div>
        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: color }}>{value}</div>
    </div>
);

const ComparableCard = ({ property, type }) => (
    <div style={{
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        border: '1px solid #e2e8f0',
        borderRadius: '0.5rem',
        background: '#fff'
    }}>
        <img
            src={property.image}
            alt={property.address}
            style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '0.25rem' }}
        />
        <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <h5 style={{ fontWeight: '600', fontSize: '1rem' }}>{property.address}</h5>
                <span style={{ fontWeight: '700', color: type === 'sold' ? '#ef4444' : '#10b981' }}>
                    {property.price}
                </span>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                {property.specs}
            </div>
            <div style={{ fontSize: '0.875rem', background: '#f1f5f9', padding: '0.5rem', borderRadius: '0.25rem' }}>
                <strong>Analysis:</strong> {property.analysis}
            </div>
        </div>
    </div>
);

export default CmaReport;
