import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';

const LandingPage = () => {
    const { t } = useLanguage();
    const navigate = useNavigate();

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'radial-gradient(circle at top right, #e0f2fe, #f8fafc)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <LanguageToggle />

            {/* Background Decorative Elements */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                left: '-5%',
                width: '400px',
                height: '400px',
                background: 'linear-gradient(135deg, #38bdf8 0%, #2563eb 100%)',
                filter: 'blur(80px)',
                opacity: 0.1,
                borderRadius: '50%',
                zIndex: 0
            }} />

            <div className="container animate-fade-in" style={{
                zIndex: 1,
                textAlign: 'center',
                maxWidth: '800px'
            }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    fontWeight: '800',
                    letterSpacing: '-0.02em',
                    marginBottom: '1.5rem',
                    background: 'linear-gradient(to right, #0f172a, #2563eb)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    {t('landing.title')}
                </h1>

                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-muted)',
                    marginBottom: '3rem',
                    lineHeight: '1.6'
                }}>
                    {t('landing.subtitle')}
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <button
                        onClick={() => navigate('/chat')}
                        className="btn btn-primary"
                        style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}
                    >
                        {t('landing.cta')} →
                    </button>

                    <button
                        onClick={() => navigate('/agent')}
                        className="btn btn-ghost"
                        style={{ fontSize: '1rem' }}
                    >
                        {t('landing.agentAccess')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
